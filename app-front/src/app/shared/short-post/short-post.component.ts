import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { IconMoreVertical } from "../icon/icon-more-vertical";
import { IconRedo } from "../icon/icon-redo";
import { IconThumbDownO } from "../icon/icon-thumb-down-o";
import { IconThumbUpO } from "../icon/icon-thumb-up-o";

@Component({
  selector: 's-short-post',
  imports: [IconThumbUpO, IconThumbDownO, IconRedo, IconMoreVertical],
  templateUrl: './short-post.component.html',
  styleUrl: './short-post.component.scss'
})
export class ShortPostComponent implements AfterViewInit {

  @Input() postShort: any;

  @Input() index !: number;

  @Input() videoLoaded !: boolean[];

  @Output() OnVideoLoad = new EventEmitter<number>();

  constructor(
    private el: ElementRef
  ) { }


  ngAfterViewInit(): void {
    const videos = this.el.nativeElement.querySelectorAll('.video');
    const innerHeight = window.innerHeight;
    for (let video of videos) {
      video.style.height = (innerHeight - 100) + 'px';
    }
  }

  @HostListener('window:resize')
  onResize() {
    const videos = this.el.nativeElement.querySelectorAll('.video');
    const innerHeight = window.innerHeight;
    for (let video of videos) {
      video.style.height = (innerHeight - 100) + 'px';
    }
  }

  onVideoLoaded(index: number) {
    this.OnVideoLoad.emit(index);
  }

}
