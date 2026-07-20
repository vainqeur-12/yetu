import { Component,inject,input } from '@angular/core';
import { Tenant } from '../../../../../core/service/tenant';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormGroup,ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-plan',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './plan.html',
  styleUrl: './plan.css',
})
export class Plan {
  form = input.required<FormGroup>();
  TenantService = inject(Tenant)
  plan = toSignal(this.TenantService.getPlan())
}
