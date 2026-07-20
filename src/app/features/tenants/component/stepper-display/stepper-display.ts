import { Component, EventEmitter, input, output} from '@angular/core';
import { TenantG } from '../../../../core/models/tenant';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stepper-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stepper-display.html',
  styleUrl: './stepper-display.css',
})
export class StepperDisplay {
   // Inputs
  steps = input.required<TenantG[]>();
  currentStep = input.required<number>();

  // Outputs
  next = output<void>();
  previous = output<void>();

  onNext() {
    this.next.emit();
  }

  onPrevious() {
    this.previous.emit();
  }

  isLastStep(): boolean {
    return this.currentStep() === this.steps().length - 1;
  }

  isFirstStep(): boolean {
    return this.currentStep() === 0;
  }

 
}
