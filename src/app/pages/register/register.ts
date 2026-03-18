import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginValidation } from '../../validation/login/login-validation';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Form_Input } from '../../components/form_input/form_input';
import { MatStepperModule } from '@angular/material/stepper';
import { UserService } from '../../services/account/user-service';
import { ErrorTemplate } from '../../components/error/error-template';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    Form_Input,
    MatStepperModule,
    ErrorTemplate,
  ],
  templateUrl: './register.html',
})
export class Register {
  error = signal<string>('');
  userTypeSignal = signal<string>('');
  isLoading = signal<boolean>(false);

  firstForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    middleName: new FormControl(''),
    lastName: new FormControl('', Validators.required),
    agreement: new FormControl('', Validators.requiredTrue),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, LoginValidation.strongPasswordValidator]),
  });
  secondForm = new FormGroup({
    userType: new FormControl(''),
  });
  thirdForm = new FormGroup({
    businessName: new FormControl('', Validators.required),
    businessAddress: new FormControl('', Validators.required),
    businessEmail: new FormControl('', [Validators.required, Validators.email]),
  });

  constructor(
    private server: UserService,
    private router: Router,
  ) {}

  ngOnInit() {}

  submitRegister() {
    this.isLoading.set(true);
    let combine = {};
    if (this.userTypeSignal() == 'employee') {
      if (this.firstForm.valid && this.secondForm.valid) {
        combine = {
          ...this.firstForm.value,
          ...this.secondForm.value,
        };
      }
    } else {
      if (this.firstForm.valid && this.secondForm.valid && this.thirdForm.valid) {
        combine = {
          ...this.firstForm.value,
          ...this.secondForm.value,
          ...this.thirdForm.value,
        };
      }
    }
    // Todo: Make registration work - DONE
    this.server.register(combine).subscribe({
      next: (response) => {
        this.router.navigate([`/verify/${response.content}`]);
      },
      error: (error) => {
        this.error.set(error.originalError.message);
      },
      complete: () => {
        this.isLoading.set(false);
      },
    });
  }

  firstFormState() {
    return this.firstForm.valid;
  }
  secondFormState() {
    const isFirstFormValid = this.firstForm.valid;
    const isSecondFormValid = this.secondForm.valid;

    if (isFirstFormValid && isSecondFormValid) return true;
    return false;
  }
  thirdFormState() {
    const isFirstAndSecondFormValid = this.secondFormState();
    const isThirdFormValid = this.thirdForm.valid;
    if (isFirstAndSecondFormValid && isThirdFormValid) return true;
    return false;
  }

  firstNameState() {
    return this.firstForm.get('firstName') as FormControl;
  }
  lastNameState() {
    return this.firstForm.get('lastName') as FormControl;
  }
  agreementState() {
    return this.firstForm.get('agreement');
  }

  emailState() {
    return this.firstForm.get('email') as FormControl;
  }
  passwordState() {
    return this.firstForm.get('password') as FormControl;
  }
  userTypeState() {
    return this.secondForm.get('userType')?.value;
  }
  businessNameState() {
    return this.thirdForm.get('businessName') as FormControl;
  }
  businessAddressState() {
    return this.thirdForm.get('businessAddress') as FormControl;
  }
  businessEmailState() {
    return this.thirdForm.get('businessEmail') as FormControl;
  }

  setEmployee() {
    this.userTypeSignal.set('employee');
  }
  setCeo() {
    this.userTypeSignal.set('ceo');
  }
}
