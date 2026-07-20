import { TestBed } from '@angular/core/testing';

import { TenantformService } from './tenantform';

describe('TenantformService', () => {
  let service: TenantformService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TenantformService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
