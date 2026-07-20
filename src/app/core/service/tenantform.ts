import { Injectable,inject } from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Validators} from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class TenantformService {
  fb =inject(FormBuilder);

  tenantform= this.fb.group({
    Plan:this.fb.group({
      name: ['',Validators.required],
      email: ['',Validators.required],
      phone: ['',Validators.required],
      address: ['',Validators.required],
    }),
    BasicInfo: this.fb.group({
      shop_name: ['',Validators.required],
      shop_slug: ['',Validators.required],
      shop_description:['',Validators.required],
      contact_email:['',Validators.required],
      contact_phone :['',Validators.required]
    }),
    DomainInfo:this.fb.group({
          street: ['',Validators.required],
          city: ['',Validators.required],
          state: ['',Validators.required],
          zip: ['',Validators.required],
          }),
    StoreInfo:this.fb.group({
          street: ['',Validators.required],
          city: ['',Validators.required],
          state: ['',Validators.required],
          zip: ['',Validators.required],
          }),
      TenantInfo: this.fb.group({
        raison_sociale: ['',Validators.required],
        slug: ['',Validators.required],
        email:['',Validators.required],
        telephone:['',Validators.required],
        configuration:this.fb.group({
                  street: ['',Validators.required],
                  city: ['',Validators.required],
                  state: ['',Validators.required],
                  zip: ['',Validators.required],
        }),

  })
}
)}



