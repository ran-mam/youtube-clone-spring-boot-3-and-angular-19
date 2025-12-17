import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SiderbarStudio } from './siderbar-studio';

describe('SiderbarStudio', () => {
  let component: SiderbarStudio;
  let fixture: ComponentFixture<SiderbarStudio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiderbarStudio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SiderbarStudio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
