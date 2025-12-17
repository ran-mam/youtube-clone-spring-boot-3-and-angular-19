import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostService } from '../../../core/service/post.service';
import { IconPlus } from "../../../shared/icon/icon-plus";
import { Post } from "../../../shared/post/post";

@Component({
  selector: 'app-self-post',
  imports: [RouterLink, Post, IconPlus],
  templateUrl: './self-post.component.html',
  styleUrl: './self-post.component.scss'
})
export class SelfPostComponent implements OnInit {

  page = 0;
  posts : any;

  private postService = inject(PostService);

  ngOnInit(): void {
    this.getAllPostBySelf(this.page)
  }

  getAllPostBySelf(page : number) {
    this.postService.getAllPostBySelf(page, 10).subscribe({
      next: (res) => {
        this.posts = res.content;
      }
    })
  }
}
