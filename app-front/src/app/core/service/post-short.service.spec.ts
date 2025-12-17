import { TestBed } from '@angular/core/testing';

import { PostShortService } from './post-short.service';

describe('PostShortService', () => {
  let service: PostShortService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PostShortService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
