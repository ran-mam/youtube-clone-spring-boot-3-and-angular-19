import { NgClass, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { iconCCircleO } from "../../../shared/icon/icon-c-circle-o";
import { iconCommentAlert } from "../../../shared/icon/icon-comment-alert";
import { IconContent } from "../../../shared/icon/icon-content";
import { IconDashboard } from "../../../shared/icon/icon-dashboard";
import { IconDataAnalytic } from "../../../shared/icon/icon-data-analytic";
import { IconDollar } from "../../../shared/icon/icon-dollar";
import { IconLibraryAudio } from "../../../shared/icon/icon-library-audio";
import { IconMagic } from "../../../shared/icon/icon-magic";
import { iconPersonGroup } from "../../../shared/icon/icon-person-group";
import { IconSetting } from "../../../shared/icon/icon-setting";
import { IconSubtitles } from "../../../shared/icon/icon-subtitles";

@Component({
  selector: 'app-siderbar-studio',
  imports: [RouterLink, IconDashboard, IconContent, IconDataAnalytic, iconPersonGroup, IconSubtitles, iconCCircleO, IconDollar, IconMagic, IconLibraryAudio, IconSetting, iconCommentAlert, NgIf, NgClass],
  templateUrl: './siderbar-studio.html',
  styleUrl: './siderbar-studio.scss'
})
export class SiderbarStudio {
  @Input() isIconMode !: boolean;
}
