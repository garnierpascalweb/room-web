import { NgIf } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';

const PRICING_URL = 'http://localhost/rooms/api/pricing.php';

interface Quote {
  checkin: string;
  checkout: string;
  duration: number;
  nightlyPrices: { date: string; price: number }[];
  totalBeforeDiscount: number;
  discountPercent: number;
  discountAmount: number;
  totalPrice: number;
}

type Pricing =
  { state: 'idle' } | { state: 'loading' } | { state: 'error' } | { state: 'ok'; quote: Quote };

// Date locale au format AAAA-MM-JJ (toISOString décalerait le jour)
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const euros = (n: number) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

@Component({
  standalone: true,
  selector: 'app-reservation',
  imports: [NgIf, ReactiveFormsModule],
  templateUrl: './reservation.html',
})
export class Reservation {
  private readonly http = inject(HttpClient);

  readonly form = inject(NonNullableFormBuilder).group({
    date_arrivee: ['', Validators.required],
    date_depart: ['', Validators.required],
    nom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telephone: [''],
    message: [''],
    website: [''], // champ piège anti-spam
  });

  private readonly now = new Date();
  readonly min = iso(this.now);
  readonly max = iso(new Date(this.now.getFullYear() + 1, this.now.getMonth(), this.now.getDate()));

  private readonly value = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });
  readonly arrival = computed(() => this.value().date_arrivee || this.min);
  readonly nights = computed(() => {
    const { date_arrivee: a, date_depart: d } = this.value();
    if (!a || !d) return null;
    const n = Math.round((Date.parse(d) - Date.parse(a)) / 86_400_000);
    return n >= 1 && a >= this.min && d <= this.max ? n : 0;
  });
  readonly label = computed(() => {
    const n = this.nights();
    if (n === null) return 'Sélectionnez vos dates';
    return n === 0 ? 'Dates non valides' : `${n} ${n > 1 ? 'nuits' : 'nuit'}`;
  });
  // Ne change que si les dates changent : saisir le nom ne relance pas l'appel
  private readonly stay = computed(
    () => {
      const { date_arrivee: checkin, date_depart: checkout } = this.value();
      return this.nights() ? { checkin: checkin!, checkout: checkout! } : null;
    },
    { equal: (x, y) => x?.checkin === y?.checkin && x?.checkout === y?.checkout },
  );

  // switchMap annule l'appel précédent quand les dates changent
  private readonly pricing = toSignal(
    toObservable(this.stay).pipe(
      switchMap((stay) => {
        if (!stay) return of<Pricing>({ state: 'idle' });
        return this.http.get<Quote>(PRICING_URL, { params: stay }).pipe(
          map((quote): Pricing => ({ state: 'ok', quote })),
          startWith<Pricing>({ state: 'loading' }),
          catchError(() => of<Pricing>({ state: 'error' })),
        );
      }),
    ),
    { initialValue: { state: 'idle' } as Pricing },
  );

  readonly total = computed(() => {
    const p = this.pricing();
    if (p.state === 'ok') return euros(p.quote.totalPrice);
    return p.state === 'loading' ? 'Calcul…' : '— €';
  });
  readonly detail = computed(() => {
    const p = this.pricing();
    if (p.state === 'loading') return 'Calcul du tarif en cours';
    if (p.state === 'error')
      return 'Tarif indisponible. Il vous sera confirmé par retour de message.';
    if (p.state === 'idle') return 'Le tarif dépend de vos dates';

    const { nightlyPrices, totalBeforeDiscount, discountPercent, discountAmount } = p.quote;
    const prices = nightlyPrices.map((n) => n.price);
    const low = Math.min(...prices);
    const high = Math.max(...prices);
    const perNight = low === high ? euros(low) : `de ${euros(low)} à ${euros(high)}`;
    const discount =
      discountAmount > 0
        ? ` · ${euros(totalBeforeDiscount)}, remise de ${discountPercent} % (− ${euros(discountAmount)})`
        : '';
    return `${perNight} / nuit${discount}`;
  });

  readonly sending = signal(false);
  readonly status = signal<{ ok: boolean; text: string } | null>(null);

  submit(): void {
    this.status.set(null);
    if (this.form.invalid || !this.nights()) {
      this.form.markAllAsTouched();
      this.status.set({
        ok: false,
        text: 'Merci de vérifier vos dates, votre nom et votre email.',
      });
      return;
    }
    if (environment.features.booking) {
      this.sending.set(true);
      this.http
        .post<{ message: string }>('api/reservation.php', this.form.getRawValue())
        .subscribe({
          next: ({ message }) => {
            this.status.set({ ok: true, text: message });
            this.form.reset();
            this.sending.set(false);
          },
          error: (e: HttpErrorResponse) => {
            const text = e.error?.message ?? "L'envoi a échoué";
            this.status.set({ ok: false, text });
            this.sending.set(false);
          },
        });
    } else {
       this.status.set({
        ok: false,
        text: 'Réservation en ligne désactivée.',
      });
      return;
    }
  }
}
