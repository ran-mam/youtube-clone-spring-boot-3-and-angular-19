import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MENU } from './setting';

@Component({
  selector: 'app-setting',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.scss'
})
export class SettingComponent {
  menus = MENU;
}
