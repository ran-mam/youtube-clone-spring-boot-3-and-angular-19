import { Component } from '@angular/core';
import { HeaderChip } from "../header-chip/header-chip";
import { Post } from "../../../shared/post/post";
import { PaginationShowMore } from "../../../shared/pagination-show-more/pagination-show-more";

@Component({
  selector: 'app-home',
  imports: [HeaderChip, Post, PaginationShowMore],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  posts = [
    { id: 1, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg',title : 'tuto', userName: 'Derin ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 400, date: '2 jours', isSelfView: true },
    { id: 2, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', title : 'tuto',userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 100, date: '12 jours', isSelfView: false },
    { id: 3, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', title : 'tuto',userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 210, date: '2 heures', isSelfView: false },
    { id: 4, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg',title : 'tuto', userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 2, date: '4 minutes', isSelfView: true },
    { id: 5, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg',title : 'tuto', userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 114, date: '1 an', isSelfView: false },
  ];
}


