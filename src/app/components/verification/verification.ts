import { Component, Input, OnInit, signal } from '@angular/core';
import { Form_Input } from '../form_input/form_input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { interval, take } from 'rxjs';
import { UserService } from '../../services/account/user-service';
import { ErrorTemplate } from '../error/error-template';

@Component({
  selector: 'app-verification',
  imports: [Form_Input, ReactiveFormsModule, CommonModule, ErrorTemplate],
  templateUrl: './verification.html',
})
export class Verification implements OnInit {
  error = signal<string>('');
  remainingTime = signal(60);
  isLoading = signal<boolean>(false);
  @Input('email') email: string = '';
  @Input('token') token: string = '';
  @Input('id') id: number = 0;

  verifyForm = new FormGroup({
    code: new FormControl('', [
      Validators.required,
      Validators.pattern(/[0-9]/),
      Validators.minLength(6),
      Validators.maxLength(7),
    ]),
  });

  constructor(private server: UserService) {}

  ngOnInit(): void {
    this.startTimer();
  }

  startTimer() {
    interval(1000)
      .pipe(take(61))
      .subscribe((val) => {
        this.remainingTime.set(60 - val);
      });
  }
  resendCode() {
    if (this.remainingTime() == 0) {
      this.server.ResendCode(this.id).subscribe({
        next: () => {},
        error: (error) => {
          this.error.set(error.originalError.message);
        },
      });
      this.startTimer();
    } else {
      console.log('Ok genius just wait for the countdown🤣');
    }
  }

  submitCode() {
    this.isLoading.set(true);
    if (this.verifyForm.valid) {
      console.log(this.verifyForm.value);
      const code = this.verifyForm.get('code')?.value ?? 0;
      this.server.VerifyCode(this.id, code as number).subscribe({
        next: (response) => {
          console.log(response);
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
    return this.verifyForm.valid;
  }

  codeState() {
    return this.verifyForm.get('code') as FormControl;
  }
}
