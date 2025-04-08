import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
  })
  export class AuthService {
    // This could also check localStorage, cookies, or a BehaviorSubject
    isLoggedIn(): boolean {
      const token = sessionStorage.getItem('access_token');
      return !!token;
    }
  
    logout(): void {
      sessionStorage.removeItem('access_token');
      // Add redirection if needed
    }
  }