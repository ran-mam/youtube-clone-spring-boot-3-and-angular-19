import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconBell } from "../../../shared/icon/icon-bell";
import { IconCameraVideo } from "../../../shared/icon/icon-camera-video";
import { iconHelpCircle } from "../../../shared/icon/icon-help-circle";
import { IconMenu } from '../../../shared/icon/icon-menu';
import { IconSearch } from "../../../shared/icon/icon-search";

@Component({
  selector: 'app-header-studio',
  imports: [RouterLink, IconMenu, IconSearch, IconBell, iconHelpCircle, IconCameraVideo],
  templateUrl: './header-studio.html',
  styleUrl: './header-studio.scss'
})
export class HeaderStudio {

  @Output() onToggleSidebar = new EventEmitter<void>();
  @Output() onToggelOffcanvas = new EventEmitter<void>();


  toggleOffcanvas() {
    this.onToggelOffcanvas.emit();
  }

  toggleSidebar() {
    this.onToggleSidebar.emit();
  }

}
