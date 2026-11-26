import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private auth: AuthService, private router: Router) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.auth.getToken();
    const authorized = token
      ? request.clone({ setHeaders: { Authorization: 'Bearer ' + token } })
      : request;

    return next.handle(authorized).pipe(
      catchError(error => {
        if (error.status === 401 && !request.url.endsWith('/login')) {
          this.auth.logout();
          this.router.navigate(['/login']);
        }
        throw error;
      })
    );
  }
}
