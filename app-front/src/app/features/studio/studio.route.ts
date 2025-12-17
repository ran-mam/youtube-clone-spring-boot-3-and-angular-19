import { Routes } from '@angular/router';
import { StudioComponent } from './studio.component';
import { RevenusComponent } from './revenus/revenus.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const studioRoute: Routes = [
    {
        path:'',
        component : StudioComponent,
        children : [
            { path: 'revenus', component: RevenusComponent },
            { path: 'dashboard', component: DashboardComponent },
        ]
    }
]