import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private tokenKey = 'lunchorder_jwt';
  private adminUsername = 'abd';

  private userSubject = new BehaviorSubject<string | null>(this.getUsername());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<void> {
    return this.http.post<{ token: string }>(environment.apiUrl + '/login', { username, password })
      .pipe(map(response => {
        localStorage.setItem(this.tokenKey, response.token);
        this.userSubject.next(this.getUsername());
      }));
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.userSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private decode(): any {
    const token = this.getToken();
    if (!token) { return null; }
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch {
      return null;
    }
  }

  getUsername(): string | null {
    const payload = this.decode();
    return payload ? payload.sub || null : null;
  }

  isAdmin(): boolean {
    return this.getUsername() === this.adminUsername;
  }

  isLoggedIn(): boolean {
    const payload = this.decode();
    return !!payload && payload.exp * 1000 > Date.now();
  }
}
