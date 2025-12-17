import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/auth-service';
import { IconBell } from '../../../shared/icon/icon-bell';
import { IconMenu } from '../../../shared/icon/icon-menu';
import { IconMicrophone } from '../../../shared/icon/icon-microphone';
import { IconPlus } from '../../../shared/icon/icon-plus';
import { IconSearch } from '../../../shared/icon/icon-search';
import { IconYoutube } from '../../../shared/icon/icon-youtube';


@Component({
  selector: 'app-header',
  imports: [RouterLink, IconYoutube, IconSearch, IconMicrophone, IconPlus, IconBell ,IconMenu],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {

  @Output() onToggleSidebar = new EventEmitter<void>();
  @Output() onToggelOffcanvas = new EventEmitter<void>();

  private router = inject(Router);
  private authService = inject(AuthService);

  isLogged = this.authService.isLogged;

  ngOnInit(): void {
    
  }

  toggleOffcanvas() {
    this.onToggelOffcanvas.emit();
  }

  toggleSidebar() {
    this.onToggleSidebar.emit();
  }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('main/acceuil');
  }
}
