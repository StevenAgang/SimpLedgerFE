import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form_input.html',
})
export class Form_Input {
  @Input('label') label?: string = '';
  @Input('inputId') inputId: string = '';
  @Input('inputType') inputType: string = '';
  @Input('InputFormControlName') inputFormControlName: string = '';
  @Input('forgotPasswordLink') forgotPasswordLink?: string = '';
  @Input('inputState') inputState?: FormControl;
  @Input('placeHolder') placeHolder?: string = '';
  @Input('errorCss') errorCss?: string = 'error-global';
  @Input('labelCss') labelCss?: string = 'labelGlobal';
  @Input('inputCss') inputCss?: string = 'inputGlobal';
  @Input('formGroups') formGroups!: FormGroup;

  errorKeys(errors: ValidationErrors | null): string[] {
    return errors ? Object.keys(errors) : [];
  }

  getErrorMessage(errorKey: string): string {
    switch (errorKey) {
      case 'required':
        return this.capitalizeFirstLetter(this.inputId) + ' is required';
      case 'email':
        return 'Email is invalid';
    }

    return '';
  }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  state() {
    return this.inputState;
  }
}
