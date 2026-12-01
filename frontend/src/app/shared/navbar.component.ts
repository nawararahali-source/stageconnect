import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input() userName: string = '';
  @Input() userAvatar: string = '';
  @Input() userRole: string = 'student';
  @Input() currentSection: string = 'dashboard';
  
  @Output() logout = new EventEmitter<void>();
  @Output() navigate = new EventEmitter<string>();

  isMobileMenuOpen = false;
  isUserDropdownOpen = false;

  navItems = [
    { id: 'dashboard', label: 'Tableau de bord', fragment: '' },
    { id: 'profile', label: 'Mon profil', fragment: 'profile' },
    { id: 'messages', label: 'Messages', fragment: 'messages' },
    { id: 'skills', label: 'Compétences', fragment: 'skills' },
    { id: 'portfolio', label: 'Parcours & projets', fragment: 'portfolio' },
    { id: 'cv', label: 'Mon CV', fragment: 'cv' }
  ];

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }

  onNavigate(fragment: string) {
    this.navigate.emit(fragment);
    this.closeMobileMenu();
  }

  onLogout() {
    this.logout.emit();
    this.closeMobileMenu();
  }

  get initials(): string {
    if (!this.userName) return 'U';
    const names = this.userName.split(' ');
    return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
}
