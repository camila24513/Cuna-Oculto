import { TestBed } from '@angular/core/testing';
import { SightengineService } from './sightengine';

describe('SightengineService', () => {
  let service: SightengineService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SightengineService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
