import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <app-navbar></app-navbar>
    <div class="content">
      <router-outlet></router-outlet>
    </div>
  `,
  imports: [RouterOutlet, NavbarComponent],
  styles: [`
    .content {
      padding: 1rem;
    }
  `]
})
export class AppComponent {}
