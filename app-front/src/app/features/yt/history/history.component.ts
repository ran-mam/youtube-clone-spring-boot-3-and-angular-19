import { Component, OnInit } from '@angular/core';
import { IconMoreVertical } from "../../../shared/icon/icon-more-vertical";
import { IconClose } from "../../../shared/icon/icon-close";
import { iconTrash } from "../../../shared/icon/icon-trash";
import { IconSetting } from "../../../shared/icon/icon-setting";

@Component({
  selector: 'app-history',
  imports: [IconMoreVertical, IconClose, iconTrash, IconSetting],
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss'
})
export class HistoryComponent implements OnInit{

ngOnInit(): void {
  
}

posts = [
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
    { video: 'marcusT.mp4', title: 'NIU Raza (Prod.by teints)', userName: 'Niu raza officiel', views: '684K', date: '1 an' },
  ]
}
