import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Form_Input } from '../../components/form_input/form_input';
import { UserService } from '../../services/account/user-service';
import { Router } from '@angular/router';
import { ErrorTemplate } from '../../components/error/error-template';

@Component({
  selector: 'app-activate',
  imports: [CommonModule, ReactiveFormsModule, Form_Input, ErrorTemplate],
  templateUrl: './activate.html',
})
export class Activate {
  error = signal<string>('');
  isLoading = signal<boolean>(false);

  activateForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  constructor(
    private server: UserService,
    private router: Router,
  ) {}

  submitForm() {
    this.isLoading.set(true);
    if (this.activateForm.valid) {
      let email = this.activateForm.get('email')?.value ?? '';
      this.server.ActivateAccount(email).subscribe({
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
    } else {
      this.isLoading.set(false);
    }
  }

  formState() {
    return this.activateForm.valid;
  }

  emailState() {
    return this.activateForm.get('email') as FormControl;
  }
}
