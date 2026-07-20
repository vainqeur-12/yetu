import { Injectable, signal} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly USER_KEY = 'user'

  isAuthenticated = signal(!!localStorage.getItem('access_token'));

  login(token: string, user: any): void {
    localStorage.setItem(this.USER_KEY,JSON.stringify(user))
    localStorage.setItem('access_token', token);
    this.isAuthenticated.set(true);
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem(this.USER_KEY)
    this.isAuthenticated.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  getUser(){
    const user = localStorage.getItem(this.USER_KEY);
    return user? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}