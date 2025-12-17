import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostInComponent } from './post-in.component';

describe('PostInComponent', () => {
  let component: PostInComponent;
  let fixture: ComponentFixture<PostInComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostInComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostInComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
