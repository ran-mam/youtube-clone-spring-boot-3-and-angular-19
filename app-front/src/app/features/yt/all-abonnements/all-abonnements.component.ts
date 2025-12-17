import { Component } from '@angular/core';
import { Abonnement } from "../../../shared/abonnement/abonnement";
import { IconChevronBottomSmall } from "../../../shared/icon/icon-chevron-bottom-small";

@Component({
  selector: 'app-all-abonnements',
  imports: [Abonnement, IconChevronBottomSmall],
  templateUrl: './all-abonnements.component.html',
  styleUrl: './all-abonnements.component.scss'
})
export class AllAbonnementsComponent {
  abonnements = [1,2,3,4];
}
