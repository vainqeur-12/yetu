import { Component,ViewChild,ViewContainerRef,AfterViewInit,OnInit,inject,signal, computed,effect } from '@angular/core';
import {ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BasicInfo } from '../../steps/basic-info/basic-info';
import { DomainInfo } from '../../steps/domain-info/domain-info';
import { Plan } from '../../steps/plan/plan';
import { TenantInfo } from '../../steps/tenant-info/tenant-info';
import { StoreInfo } from '../../steps/store-info/store-info';
import { TenantG } from '../../../../../core/models/tenant';
import { StepperDisplay } from '../../stepper-display/stepper-display';
import { TenantformService } from '../../../../../core/service/tenantform';

@Component({
  selector: 'app-tenant-stepper',
  standalone: true,
  imports: [BasicInfo, DomainInfo,
            Plan,
            TenantInfo,
            StoreInfo,
            ReactiveFormsModule,
            StepperDisplay,
            CommonModule,
            
    ],
  templateUrl: './tenant-stepper.html',
  styleUrl: './tenant-stepper.css',
})

export class TenantStepper implements AfterViewInit   {
  currentStep  = signal(0);
  tenantFormService = inject(TenantformService)
  current  = computed(() => this.steps[this.currentStep ()]);
  tenantForm = this.tenantFormService.tenantform;

  steps: TenantG[] = [
             {
              titre:'Plan ',
              component: Plan,
              formGroup:'Plan'
              },
              {
              titre:'Basic Information',
              component: BasicInfo,
              formGroup:'BasicInfo'
              },
              {
              titre:'Domain name ',
              component: DomainInfo,
              formGroup:'DomainInfo'
              },
              {
                titre:'store info',
                component: StoreInfo,
                formGroup:'StoreInfo'
              },
              {
              titre:'tenant info',
              component: TenantInfo,
              formGroup:'TenantInfo'
              },

              

];

next(){
  if(this.currentStep ()<this.steps.length-1){
    this.currentStep .update(v=>v+1);
}
}

previous(){
  if(this.currentStep ()>0){
    this.currentStep .update(v=>v-1);
    }
  }

@ViewChild('container',{read:ViewContainerRef})
 container!:ViewContainerRef;

ngAfterViewInit() {

    effect(() => {
        this.container.clear();
        const step = this.current();
        const ref = this.container.createComponent(step.component);
        ref.setInput('form',this.tenantForm.get(step.formGroup));

    });

}
}

