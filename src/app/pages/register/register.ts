import { Component, OnInit, signal } from '@angular/core';
import { Form, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginValidation } from '../../validation/login/login-validation';
import { CommonModule } from '@angular/common';
import { LoginServices } from '../../services/login/login-service';
import { RouterLink } from '@angular/router';
import { Form_Input } from '../../components/form_input/form_input';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Form_Input],
  templateUrl: './register.html',
})
export class Register {
  error = signal<string>('');

  form = new FormGroup({
    firstName: new FormControl('', Validators.required),
    middleName: new FormControl(''),
    lastName: new FormControl('', Validators.required),
    agreement: new FormControl('', Validators.requiredTrue),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, LoginValidation.strongPasswordValidator]),
  });

  constructor(private auth: LoginServices) {}

  ngOnInit() {}

  submitRegister() {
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

  firstNameState() {
    return this.form.get('firstName') as FormControl;
  }
  lastNameState() {
    return this.form.get('lastName') as FormControl;
  }
  agreementState() {
    return this.form.get('agreement');
  }

  emailState() {
    return this.form.get('email') as FormControl;
  }
  passwordState() {
    return this.form.get('password') as FormControl;
  }
}
