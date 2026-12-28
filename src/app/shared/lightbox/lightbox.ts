import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-lightbox',
  host: { '(document:keydown.escape)': 'closed.emit()' },
  template: `
    <div class="lightbox open" role="dialog" aria-modal="true" aria-label="Photo agrandie"
         (click)="$event.target === $event.currentTarget && closed.emit()">
      <button #close class="lightbox-close" type="button" aria-label="Fermer" (click)="closed.emit()">&times;</button>
      <img [src]="src" [alt]="alt">
    </div>`,
})
export class Lightbox implements AfterViewInit {
  @Input({ required: true }) src!: string;
  @Input() alt = '';
  @Output() readonly closed = new EventEmitter<void>();
  @ViewChild('close') private closeButton!: ElementRef<HTMLButtonElement>;

  ngAfterViewInit(): void {
    this.closeButton.nativeElement.focus();
  }
}
