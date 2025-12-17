import { Routes } from '@angular/router';
import { SettingAdvancedComponent } from './setting-advanced/setting-advanced.component';
import { SettingComponent } from './setting.component';
import { DownloadComponent } from './download/download.component';
import { AccountComponent } from './account/account.component';
import { NotificationComponent } from './notification/notification.component';

export const settingRoute: Routes = [
    {
        path: '',
        component: SettingComponent,
        children: [
            { path: 'download', component: DownloadComponent },
            { path: 'account', component: AccountComponent },
            { path: 'notification', component: NotificationComponent },
            { path: 'setting-advanced', component: SettingAdvancedComponent }, // guard
        ]
    }
]