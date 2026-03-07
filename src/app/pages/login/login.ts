import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginValidation } from '../../validation/login/login-validation';
import { CommonModule } from '@angular/common';
import { LoginServices } from '../../services/login/login-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login implements OnInit {
  error = signal<string>('');

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, LoginValidation.strongPasswordValidator]),
  });

  constructor(private auth: LoginServices) {}

  ngOnInit() {}

  submitLogin() {
    if (this.form.valid) {
      this.error.set('Invalid Credentials');
      this.auth.login().subscribe({
        next: (response) => {},
        error: () => {},
      });
    }
  }

  formState() {
    return this.form.valid;
  }

  emailState() {
    return this.form.get('email');
  }
  passwordState() {
    return this.form.get('password');
  }
}
