import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Steppertenant } from './steppertenant';

describe('Steppertenant', () => {
  let component: Steppertenant;
  let fixture: ComponentFixture<Steppertenant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Steppertenant],
    }).compileComponents();

    fixture = TestBed.createComponent(Steppertenant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
