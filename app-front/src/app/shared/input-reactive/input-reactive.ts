import { NgClass, NgStyle } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ControlContainer, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 's-input-reactive',
  imports: [
    NgClass,
    NgStyle,
    ReactiveFormsModule
  ],
  viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }],
  templateUrl: './input-reactive.html',
  styleUrl: './input-reactive.scss'
})
export class InputReactive {
  @Input() label: any;
  @Input() type: any;
  @Input() fcn: any;
  @Input() name: any;

  labelFocused!: boolean;
  focused !: boolean;

  onBlur(event: any) {
    const value = event.target.value;
    this.labelFocused = false;
    if (!value) this.focused = false;
  }
}
