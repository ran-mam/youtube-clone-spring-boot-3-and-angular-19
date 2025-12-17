import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllAbonnementsComponent } from './all-abonnements.component';

describe('AllAbonnementsComponent', () => {
  let component: AllAbonnementsComponent;
  let fixture: ComponentFixture<AllAbonnementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllAbonnementsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllAbonnementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
