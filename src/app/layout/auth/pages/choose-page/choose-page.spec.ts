import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoosePage } from './choose-page';

describe('ChoosePage', () => {
  let component: ChoosePage;
  let fixture: ComponentFixture<ChoosePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChoosePage],
    }).compileComponents();

    fixture = TestBed.createComponent(ChoosePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
