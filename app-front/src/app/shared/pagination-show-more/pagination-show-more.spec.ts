import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginationShowMore } from './pagination-show-more';

describe('PaginationShowMore', () => {
  let component: PaginationShowMore;
  let fixture: ComponentFixture<PaginationShowMore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationShowMore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginationShowMore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
