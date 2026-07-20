import { Component, input } from '@angular/core';
import { FormGroup,ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tenant-info',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './tenant-info.html',
  styleUrl: './tenant-info.css',
})
export class TenantInfo {
  form = input.required<FormGroup>();
}
