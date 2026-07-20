import { Injectable,signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TenantStore {
    currentStep = signal(0);
    loading = signal(false);
    completedSteps = signal<number[]>([]);
}
