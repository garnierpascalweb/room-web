import { Component } from '@angular/core';
import packageJson from '../../../../package.json';
@Component({
  standalone: true,
  selector: 'app-footer',
  templateUrl: './footer.html',
})
export class Footer {
  readonly version = packageJson.version;
}
