import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoLikeComponent } from './video-like.component';

describe('VideoLikeComponent', () => {
  let component: VideoLikeComponent;
  let fixture: ComponentFixture<VideoLikeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoLikeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoLikeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
