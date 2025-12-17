import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { IconHome } from '../../../shared/icon/icon-home';
import { iconShort } from '../../../shared/icon/icon-short';
import { IconAbonnements } from '../../../shared/icon/icon-abonnements';
import { IconChevronRight } from '../../../shared/icon/icon-chevron-right';
import { iconHistory } from '../../../shared/icon/icon-history';
import { IconPlaylist } from '../../../shared/icon/icon-playllst';
import { IconVideoSquare } from '../../../shared/icon/icon-video-square';
import { IconSchedule } from '../../../shared/icon/icon-schedule';
import { IconThumbUpO } from '../../../shared/icon/icon-thumb-up-o';
import { Abonnement } from './abonnement/abonnement';
import { IconChevronBottom } from '../../../shared/icon/icon-chevron-bottom';
import { iconFire } from '../../../shared/icon/icon-fire';
import { IconMusic } from '../../../shared/icon/icon-music';
import { iconLive } from '../../../shared/icon/icon-live';
import { iconGameVideo } from '../../../shared/icon/icon-game-video';
import { NameComponent } from '../../../shared/icon/icon-actuality';
import { IconCup } from '../../../shared/icon/icon-cup';
import { iconKnowledgeAndCulture } from '../../../shared/icon/icon-knowledge-and-culture';
import { IconModeAndBeauty } from '../../../shared/icon/icon-mode-and-beauty';
import { IconYoutubeD } from '../../../shared/icon/icon-youtube-3d';
import { IconYoutubeStudio } from '../../../shared/icon/icon-youtube-studio';
import { IconSetting } from '../../../shared/icon/icon-setting';
import { IconFalgO } from '../../../shared/icon/icon-flag-o';
import { iconHelpCircle } from '../../../shared/icon/icon-help-circle';
import { iconCommentAlert } from '../../../shared/icon/icon-comment-alert';
import { IconChevronTop } from "../../../shared/icon/icon-chevron-top";
import { IconList } from "../../../shared/icon/icon.list";

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, IconHome, iconShort, IconAbonnements, IconChevronRight, iconHistory, IconPlaylist, IconVideoSquare, IconSchedule, IconThumbUpO, Abonnement, IconChevronBottom, iconFire, IconMusic, iconLive, iconGameVideo, NameComponent, IconCup, iconKnowledgeAndCulture, IconModeAndBeauty, IconYoutubeD, IconYoutubeStudio, IconSetting, IconFalgO, iconHelpCircle, iconCommentAlert, RouterLinkActive, IconChevronTop, IconList],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar implements AfterViewInit {
  @ViewChild('main') main !: ElementRef;
  ishowMoreAbonnement = false;

  ngAfterViewInit(): void {
    if (window.innerWidth < 700)
      this.main.nativeElement.classList.add('y-dark');
    else
      this.main.nativeElement.classList.remove('y-dark');
  }
  
  showMore() {
    this.ishowMoreAbonnement = !this.ishowMoreAbonnement;
  }

  @HostListener('window:resize')
  windowResize() {
    if (window.innerWidth < 700)
      this.main.nativeElement.classList.add('y-dark');
    else
      this.main.nativeElement.classList.remove('y-dark');
  }
}
