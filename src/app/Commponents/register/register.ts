import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor, RouterLink],
  templateUrl: './register.html',
})
export class Register implements OnInit {

  registerForm!: FormGroup;
  isSubmitted = false;
  isSubmitting = false;
  userErrorMsgs: string[] = [];
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      bio: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    phonenumber: ['', [
  Validators.required,
  Validators.pattern(/^\+[1-9]\d{1,14}$/)
]]

    });
  }

  // ================== GETTERS ==================
  get name() { return this.registerForm.get('name'); }
  get bio() { return this.registerForm.get('bio'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }
  get phonenumber() { return this.registerForm.get('phonenumber'); }

  // ================== FILE SELECTION ==================
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) this.selectedFile = file;
  }

  // ================== FORM SUBMIT ==================
  onSubmit(): void {
    console.log(this.registerForm.value);
    this.isSubmitted = true;
    this.userErrorMsgs = [];

    // Validation check
    if (this.registerForm.invalid || !this.selectedFile) {
      if (!this.selectedFile) this.userErrorMsgs.push("Profile image is required.");
      return;
    }

    this.isSubmitting = true;

   const formData = new FormData();

Object.entries(this.registerForm.value).forEach(([key, value]) => {
  formData.append(key, value as string);
});

formData.append('ImageUrl', this.selectedFile!, this.selectedFile!.name);

    this.auth.Register(formData).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => {
        this.isSubmitting = false;

        if (Array.isArray(err.error)) {
          this.userErrorMsgs = err.error;
        } else if (err.error?.errors) {
          this.userErrorMsgs = Object.values(err.error.errors).flat() as string[];
        } else {
          this.userErrorMsgs = [err.error?.message || 'Registration failed.'];
        }
      }
    });
  }
}
