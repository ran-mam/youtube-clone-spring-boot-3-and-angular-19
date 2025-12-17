import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PodcatsComponent } from './podcats.component';

describe('PodcatsComponent', () => {
  let component: PodcatsComponent;
  let fixture: ComponentFixture<PodcatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PodcatsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PodcatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
