import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  status: object = [];
  username: string = '';
  password: string = '';
  // rememberMe : boolean  = true;
 
  http = inject(HttpClient)
  router = inject(Router)

  login() {
    const body = { username: this.username, password: this.password };
    this.router.navigate(['/dashbaord']);
    // this.http.post<LoginResponse>("http://127.0.0.1:8000/login/", body).subscribe(
    //   (response) => {
    //     console.log('Login successful:', response);
    //     alert('Login Successful');
    //     this.router.navigate(['/dashboard']);
    //     // Store username in localStorage
    //     sessionStorage.setItem('username', this.username);
   
    //     // Call getLocal and navigate only if status is 200
    //     // this.getLocal();
    //   },
    //   error => {
    //     alert('Failed to login.');
    //     console.error('Login error:', error);
    //   }
    // );
  }
}
