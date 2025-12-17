import { Routes } from "@angular/router";
import { AuthComponent } from "./auth.component";
import { Login } from "./login/login";
import { Register } from "./register/register";

export const AuthRoute: Routes = [
    {
        path: '',
        component: AuthComponent,
        children: [
            { path: 'login', component: Login },
            { path: 'register', component: Register },
        ]
    }
]