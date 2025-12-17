import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);
  private router = inject(Router);

  isLogged = signal<boolean>(!!AuthService.token());

  register(req: any) {
    return this.http.post(`${environment.api_url}/auth/register`, req);
  }

  login(req: any) {
    return this.http.post(`${environment.api_url}/auth/login`, req, { observe: 'response' })
      .pipe(
        map((res: HttpResponse<any>) => {
          const jwt = res.body.jwt;
          if (jwt) {
            this.isLogged.set(true);
            localStorage.setItem('jwt', jwt);
            localStorage.setItem('userId', res.body.userId);
            this.router.navigate(['main/acceuil']);
          }
        })
      );
  }

  static token() {
    const jwt = localStorage.getItem('jwt');
    return jwt ? jwt : null;
  }

  logout() {
    this.isLogged.set(false);

    localStorage.removeItem('jwt');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
  }
}
