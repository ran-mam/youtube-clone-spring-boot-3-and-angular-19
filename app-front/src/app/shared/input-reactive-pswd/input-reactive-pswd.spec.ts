import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputReactivePswd } from './input-reactive-pswd';

describe('InputReactivePswd', () => {
  let component: InputReactivePswd;
  let fixture: ComponentFixture<InputReactivePswd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputReactivePswd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputReactivePswd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
