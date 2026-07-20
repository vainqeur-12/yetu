import { Component, input } from '@angular/core';
import { FormGroup,ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-basic-info',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './basic-info.html',
  styleUrl: './basic-info.css',
})
export class BasicInfo {
   form = input.required<FormGroup>();
}
