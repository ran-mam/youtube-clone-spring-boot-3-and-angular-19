import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconCheckCircleWhite } from "../icon/icon-check-circle-white";
import { IconMoreVertical } from "../icon/icon-more-vertical";

@Component({
  selector: 's-post',
  imports: [IconCheckCircleWhite, IconMoreVertical, RouterLink,NgClass],
  templateUrl: './post.html',
  styleUrl: './post.scss'
})
export class Post {
  
  @Input() post :any;
}
