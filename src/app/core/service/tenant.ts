import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TenantPlan } from '../models/tenant';
import { environment } from '../../../environment/environment';
@Injectable({
  providedIn: 'root',
})
export class Tenant {
  httpclient = inject(HttpClient)
  planURL = environment.apiUrl

  getPlan(){
    return this.httpclient.get<TenantPlan>(this.planURL)
  }

}
