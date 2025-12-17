import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderStudio } from './header-studio';

describe('HeaderStudio', () => {
  let component: HeaderStudio;
  let fixture: ComponentFixture<HeaderStudio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderStudio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderStudio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
