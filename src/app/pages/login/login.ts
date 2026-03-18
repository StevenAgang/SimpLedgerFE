import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginValidation } from '../../validation/login/login-validation';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/account/user-service';
import { Router, RouterLink } from '@angular/router';
import { Form_Input } from '../../components/form_input/form_input';
import { ApiResponse } from '../../interfaces/apiResponse/api-response';
import { ErrorResponse } from '../../interfaces/apiResponse/error-reponse';
import { ErrorTemplate } from '../../components/error/error-template';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Form_Input, ErrorTemplate],
  templateUrl: './login.html',
})
export class Login implements OnInit {
  error = signal<string>('');
  isLoading = signal<boolean>(false);

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  constructor(
    private auth: UserService,
    private router: Router,
  ) {}

  ngOnInit() {}

  submitLogin() {
    this.isLoading.set(true);
    if (this.form.valid) {
      const payload = this.form.value as { email: string; password: string };
      this.auth.login(payload).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.error.set(error.originalError.message);
          this.isLoading.set(false);
        },
        complete: () => {
          this.isLoading.set(false);
        },
      });
    } else {
      this.isLoading.set(false);
    }
  }

  formState() {
    return this.form.valid;
  }

  emailState() {
    return this.form.get('email') as FormControl;
  }
  passwordState() {
    return this.form.get('password') as FormControl;
  }
}
