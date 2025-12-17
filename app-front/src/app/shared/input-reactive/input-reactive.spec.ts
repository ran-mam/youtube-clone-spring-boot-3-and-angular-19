import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputReactive } from './input-reactive';

describe('InputReactive', () => {
  let component: InputReactive;
  let fixture: ComponentFixture<InputReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputReactive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputReactive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
