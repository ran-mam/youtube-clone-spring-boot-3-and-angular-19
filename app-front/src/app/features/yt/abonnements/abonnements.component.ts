import { Component } from '@angular/core';
import { Post } from "../../../shared/post/post";

@Component({
  selector: 'app-abonnements',
  imports: [Post],
  templateUrl: './abonnements.component.html',
  styleUrl: './abonnements.component.scss'
})
export class AbonnementsComponent {
   abonnements = [
    { id: 1, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', userName: 'Derin ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 400, date: '2 jours', isSelfView: true },
    { id: 2, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 100, date: '12 jours', isSelfView: false },
    { id: 3, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 210, date: '2 heures', isSelfView: false },
    { id: 4, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 2, date: '4 minutes', isSelfView: true },
    { id: 5, videoUrl: '9d9807ef2b276c200774ef609f4ade46.jpg', userImg: '20180515192358.jpg', userName: 'lox ran', description: 'Quand l\'apparence devient votre responsabilité', countView: 114, date: '1 an', isSelfView: false },
  ];
}
