import { Routes } from '@angular/router';
import { noAuthGuard } from './core/guard/no-auth.guard';


export const routes: Routes = [
    {
        path: 'auth', loadChildren:
            () => import('./auth/auth.route').then(m => m.AuthRoute), canActivate: [noAuthGuard]
    },
    {
        path: '', loadChildren:
            () => import('./features/yt/main.route').then(m => m.mainRoute)
    },
    {
        path: 'studio', loadChildren:
            () => import('./features/studio/studio.route').then(m => m.studioRoute)
    },
    {
        path: 'setting', loadChildren:
            () => import('./features/setting/setting.route').then(m => m.settingRoute)
    },

];
