import { Component, OnInit } from '@angular/core';
import { IconMoreVertical } from "../../../../shared/icon/icon-more-vertical";
import { RouterLink } from '@angular/router';
import { IconPlaylistShort } from "../../../../shared/icon/icon-playlist-short";
import { IconSchedule } from "../../../../shared/icon/icon-schedule";
import { IconFeedback } from "../../../../shared/icon/icon-feedback";
import { IconDownload } from "../../../../shared/icon/icon-download";
import { IconRedo } from "../../../../shared/icon/icon-redo";
import { IconNotDisturbe } from "../../../../shared/icon/icon-not-disturbe";
import { IconNotDisturbeOn } from "../../../../shared/icon/icon-not-disturbe-on";
import { IconFalgO } from "../../../../shared/icon/icon-flag-o";

@Component({
  selector: 'app-post-in',
  imports: [IconMoreVertical, RouterLink, IconPlaylistShort, IconSchedule, IconFeedback, IconDownload, IconRedo, IconNotDisturbe, IconNotDisturbeOn, IconFalgO],
  templateUrl: './post-in.component.html',
  styleUrl: './post-in.component.scss'
})
export class PostInComponent implements OnInit {

  posts = [
    { id: 12, video: 'How_to_use_utorrent.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 2, video: 'How_to_install_fontawesome.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 33, video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 4, video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 14, video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 51, video: 'How_to_install_fontawesome.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 1, video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 18, video: 'How_to_use_utorrent.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 43, video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
    { id: 21, video: 'How_to_install_fontawesome.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', countView: '684K', date: '1 an' },
  ]

  ngOnInit(): void {

  }

}
