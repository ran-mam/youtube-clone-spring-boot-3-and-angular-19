import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ControlContainer, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 's-input-reactive-pswd',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
    viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }],
  templateUrl: './input-reactive-pswd.html',
  styleUrl: './input-reactive-pswd.scss'
})
export class InputReactivePswd {
  @Input() label: any;
  @Input() fcn: any;

  labelFocused!: boolean;
  focused !: boolean;
  isShowPswd !: boolean;

  constructor() {
    
  }

  togglePswd() {
    this.isShowPswd = !this.isShowPswd;
  }

  onBlur(event: any) {
    const value = event.target.value;
    this.labelFocused = false;
    if (!value) this.focused = false;
    console.log(value)
  }
}
