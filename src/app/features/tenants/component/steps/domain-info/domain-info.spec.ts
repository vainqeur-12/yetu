import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainInfo } from './domain-info';

describe('DomainInfo', () => {
  let component: DomainInfo;
  let fixture: ComponentFixture<DomainInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DomainInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(DomainInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
