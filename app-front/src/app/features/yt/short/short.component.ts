import { AfterViewInit, Component, ElementRef, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { IconArrowDownBig } from "../../../shared/icon/icon-arrow-down-big";
import { IconArrowUpBig } from "../../../shared/icon/icon-arrow-up-big";
import { ShortPostComponent } from "../../../shared/short-post/short-post.component";

@Component({
  selector: 'app-short',
  imports: [IconArrowUpBig, IconArrowDownBig, ShortPostComponent],
  templateUrl: './short.component.html',
  styleUrl: './short.component.scss'
})
export class ShortComponent implements OnInit {

  @ViewChild('containerElement') containerElement !: ElementRef;

  index !: number;

  postShorts = [
    { videoUrl: 'eee.mp4', countLike: '223K', countComment: '3K' },
    { videoUrl: 'eee.mp4', countLike: '32M', countComment: '10M' },
    { videoUrl: 'eee.mp4', countLike: '1K', countComment: '876' },
    { videoUrl: 'eee.mp4', countLike: '2M', countComment: '3K' },
  ]

  videoLoaded: boolean[] = [];


  constructor(
    private render: Renderer2
  ) { }

  ngOnInit(): void {
    console.log(this.videoLoaded)
    this.videoLoaded = this.postShorts.map(() => false);
  }

  onVideoLoad(index: number) {
    this.videoLoaded[index] = true;
  }

  @HostListener('window:scroll', ['$event'])
  scrollToElement() {
    const elements = this.containerElement.nativeElement.querySelectorAll('.targetElement');

    console.log(elements[0].style.height)

    // for (let i = 0; i < elements.length; i++) {
    //   // elements[i].scrollIntoView({ behavior: 'smooth' });
    //   console.log(elements[i])
    // }
  }

  onScroll(event: any) {
    console.log(event)
  }
}
