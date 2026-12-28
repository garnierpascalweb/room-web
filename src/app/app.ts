import { Component } from '@angular/core';
import { Header } from './layout/header/header';
import { Hero } from './features/hero/hero';
import { QuickFacts } from './features/quick-facts/quick-facts';
import { About } from './features/about/about';
import { Gallery } from './features/gallery/gallery';
import { Location } from './features/location/location';
import { Reservation } from './features/reservation/reservation';
import { Contact } from './features/contact/contact';
import { Footer } from './layout/footer/footer';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [Header, Hero, QuickFacts, About, Gallery, Location, Reservation, Contact, Footer],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-quick-facts />
      <app-about />
      <app-gallery />
      <app-location />
      <app-reservation />
      <!-- <app-contact /> -->
    </main>
    <app-footer />
  `,
})
export class App {}
