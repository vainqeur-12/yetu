import { TestBed } from '@angular/core/testing';

import { TenantStore } from './tenant-store';

describe('TenantStore', () => {
  let service: TenantStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TenantStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
