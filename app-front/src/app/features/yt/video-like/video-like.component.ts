import { Component } from '@angular/core';
import { Post } from "../../../shared/post/post";

@Component({
  selector: 'app-video-like',
  imports: [Post],
  templateUrl: './video-like.component.html',
  styleUrl: './video-like.component.scss'
})
export class VideoLikeComponent {
  postLikes = [1,2,3,4]
}
