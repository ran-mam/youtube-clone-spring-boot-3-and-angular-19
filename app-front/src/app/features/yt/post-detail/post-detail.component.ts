import { Component, inject, OnInit } from '@angular/core';
import { IconThumbUpO } from "../../../shared/icon/icon-thumb-up-o";
import { IconThumbDownO } from "../../../shared/icon/icon-thumb-down-o";
import { IconMoreVertical } from "../../../shared/icon/icon-more-vertical";
import { IconClose } from "../../../shared/icon/icon-close";
import { IconChevronRight } from "../../../shared/icon/icon-chevron-right";
import { PostInComponent } from "./post-in/post-in.component";
import { NgClass } from '@angular/common';
import { CommentComponent } from "../comment/comment.component";
import { ActivatedRoute } from '@angular/router';
import { IconDownload } from "../../../shared/icon/icon-download";
import { IconRedo } from "../../../shared/icon/icon-redo";
import { IconPlaylistShort } from "../../../shared/icon/icon-playlist-short";
import { IconSchedule } from "../../../shared/icon/icon-schedule";
import { IconFeedback } from "../../../shared/icon/icon-feedback";
import { IconNotDisturbe } from "../../../shared/icon/icon-not-disturbe";
import { IconNotDisturbeOn } from "../../../shared/icon/icon-not-disturbe-on";
import { IconFalgO } from "../../../shared/icon/icon-flag-o";

@Component({
  selector: 'app-post-detail',
  imports: [IconThumbUpO, IconThumbDownO, IconMoreVertical, IconClose, IconChevronRight, PostInComponent, NgClass, CommentComponent, IconDownload, IconRedo, IconPlaylistShort, IconSchedule, IconFeedback, IconNotDisturbe, IconNotDisturbeOn, IconFalgO],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.scss'
})
export class PostDetailComponent implements OnInit {

  postId : any;
  route = inject(ActivatedRoute)
  isShowCardPlaylist = true;

  ngOnInit(): void {
    this.postId = this.route.snapshot.paramMap.get('id');
    // this.getProductById(this.postId);
  }

  isShowMore = false;

  showMore() {
    this.isShowMore = !this.isShowMore;
  } 

  closePlaylist() {
    this.isShowCardPlaylist = false;
  }
}
