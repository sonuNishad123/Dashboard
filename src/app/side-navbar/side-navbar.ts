import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-navbar',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './side-navbar.html',
  styleUrls: ['./side-navbar.scss'],
})
export class SideNavbar {
  activeMenu: string = 'dashboard';
  darkMode: boolean = false;

  setActive(menu: string) {
    this.activeMenu = menu;
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark-theme', this.darkMode);
  }

  logout() {
    console.log('Logout clicked');
    // TODO: implement logout logic
  }
}
