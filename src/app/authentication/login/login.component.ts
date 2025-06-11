import { HttpClient } from "@angular/common/http";
import { Component, inject, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { environment } from "../../../environment/environment";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.css",
})
export class LoginComponent implements OnInit {
  status: object = [];
  username: string = "";
  password: string = "";
  // rememberMe : boolean  = true;

  http = inject(HttpClient);
  router = inject(Router);
  constructor() {}

  ngOnInit(): void {
    // window.location.href = environment.EntraUserUrlDirect;
  }

  login() {
    const body = { username: this.username, password: this.password };
    this.router.navigate(["/dashboard"]);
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
    // sessionStorage.setItem("userTokenID", "1234");
  }
}
