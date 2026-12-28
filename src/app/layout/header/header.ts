import { Component, signal } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  readonly open = signal(false);
}
