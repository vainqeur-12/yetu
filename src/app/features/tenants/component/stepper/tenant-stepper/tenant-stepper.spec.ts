import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenantStepper } from './tenant-stepper';

describe('TenantStepper', () => {
  let component: TenantStepper;
  let fixture: ComponentFixture<TenantStepper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenantStepper],
    }).compileComponents();

    fixture = TestBed.createComponent(TenantStepper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
