import { Component, ElementRef, inject, OnInit } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterOutlet } from '@angular/router';
import { Header } from "./features/layout/header/header";
import { Sidebar } from './features/layout/sidebar/sidebar';
import { HeaderStudio } from "./features/layout/header-studio/header-studio";
import { SiderbarStudio } from "./features/layout/siderbar-studio/siderbar-studio";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, HeaderStudio, SiderbarStudio],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'whatsapp-clone-ui';
  isShowSidebar = true;
  isIconModeSidebar = false;

  isStudio = false;

  router = inject(Router);

  constructor(
    private el: ElementRef,
  ) { }

  ngOnInit(): void {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        
        const outlet = this.el.nativeElement.querySelector('.outlet');
        const url = event.url;
        if (url.includes('post/') || url.includes('setting')) { 
          this.isShowSidebar = false;
          if (!outlet.classList.contains('outlet-hide-sidebar'))
            outlet.classList.add('outlet-hide-sidebar');
        } else {
          this.isShowSidebar = true;
          outlet.classList.remove('outlet-hide-sidebar');
        }
        this.isStudio = url.includes('/studio/') ? true : false;
      }
    })
  }

  toggleSidebar() {
    this.isShowSidebar = !this.isShowSidebar;
    const outlet = this.el.nativeElement.querySelector('.outlet');
    outlet.classList.toggle('outlet-hide-sidebar');
  }

  toggleSidebarStudio() {
    this.isIconModeSidebar = !this.isIconModeSidebar;
    const outlet = this.el.nativeElement.querySelector('.outlet');
    outlet.classList.toggle('outlet-icon-mode-sidebar');
  }

  toggleOffcanvas() {
    const outlet = this.el.nativeElement.querySelector('.outlet');
    this.isShowSidebar = false;
    outlet.classList.add('outlet-hide-sidebar');
  }
}
