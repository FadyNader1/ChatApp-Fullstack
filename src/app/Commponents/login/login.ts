import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../Services/auth-service';
import { NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [NgIf,RouterLink,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  loginForm!: FormGroup;
  isSubmitted = false;
  userErrorMsg: string | null = null;

  constructor(private fb: FormBuilder,private auth:AuthService,private router:Router) {}

  
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onSubmit() {
    this.isSubmitted = true;

    if (this.loginForm.invalid) return;

    this.auth.Login(this.loginForm.value).subscribe(
      (res)=>{
        if(res){
          localStorage.setItem('token',res.jwtToken);
                  this.router.navigate(['/chat']);
                  this.auth.UserIsLogin.next(true);

        }
      },
      (err)=>{
        this.userErrorMsg = err.error.message;
        console.log(this.userErrorMsg);
      }
    )
  }
}