import { Component,input } from '@angular/core';
import { FormGroup,ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-domain-info',
  imports: [ReactiveFormsModule],
  templateUrl: './domain-info.html',
  styleUrl: './domain-info.css',
})
export class DomainInfo {
   form = input.required<FormGroup>();
}
