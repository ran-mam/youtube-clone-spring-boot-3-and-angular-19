import { Component } from '@angular/core';
import { IconGoogleWhiteSmall } from "../../../shared/icon/icon-google-white-small";
import { IconPicturePersonSmall } from "../../../shared/icon/icon-picture-person-small";
import { Post } from "../../../shared/post/post";
import { Playlist } from "../../../shared/playlist/playlist";
import { PaginationShowMore } from "../../../shared/pagination-show-more/pagination-show-more";

@Component({
  selector: 'app-self',
  imports: [IconGoogleWhiteSmall, IconPicturePersonSmall, Post, Playlist, PaginationShowMore],
  templateUrl: './self.component.html',
  styleUrl: './self.component.scss'
})
export class SelfComponent {
  histories = [1,2,3,4,5]

  videoslikes = [1,2]

  selfclips = []
}
