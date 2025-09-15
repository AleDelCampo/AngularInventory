import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <a routerLink="/home" routerLinkActive="active">Home</a>
      <a routerLink="/inventory" routerLinkActive="active">Inventory</a>
      <a routerLink="/settings" routerLinkActive="active">Settings</a>
    </nav>
  `,
  styles: [`
.navbar {
    background-color: white;
    padding: 10px 20px;
    display: flex;
    gap: 20px;
    border-bottom: 1px solid #ddd;
    }   

    .navbar a {
    text-decoration: none;
    color: black;
    font-weight: 500;
    padding: 5px 0;
    }

.navbar a.active {
  border-bottom: 2px solid blue;
}
  `]
})
export class NavbarComponent {}
