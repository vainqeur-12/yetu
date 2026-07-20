import { Component,input } from '@angular/core';
import { FormGroup,ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-info',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './store-info.html',
  styleUrl: './store-info.css',
})
export class StoreInfo {
  form = input.required<FormGroup>();
}
