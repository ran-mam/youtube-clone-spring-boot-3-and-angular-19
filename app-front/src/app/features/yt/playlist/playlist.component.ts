import { Component } from '@angular/core';
import { Playlist } from "../../../shared/playlist/playlist";

@Component({
  selector: 'c-playlist',
  imports: [Playlist],
  templateUrl: './playlist.component.html',
  styleUrl: './playlist.component.scss'
})
export class PlaylistComponent {
  playlists = [1,2,3];
}
