import { TestBed } from '@angular/core/testing';

import { LabSearchService } from './lab-search.service';

describe('LabSearchService', () => {
  let service: LabSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LabSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
