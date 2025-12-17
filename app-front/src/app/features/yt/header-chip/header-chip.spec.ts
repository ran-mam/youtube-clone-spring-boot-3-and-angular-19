import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderChip } from './header-chip';

describe('HeaderChip', () => {
  let component: HeaderChip;
  let fixture: ComponentFixture<HeaderChip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderChip]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderChip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
