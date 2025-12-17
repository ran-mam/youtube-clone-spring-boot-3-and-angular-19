import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingAdvancedComponent } from './setting-advanced.component';

describe('SettingAdvancedComponent', () => {
  let component: SettingAdvancedComponent;
  let fixture: ComponentFixture<SettingAdvancedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingAdvancedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettingAdvancedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
