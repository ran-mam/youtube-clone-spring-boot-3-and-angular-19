import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { IconChevronLeft } from "../../../shared/icon/icon-chevron-left";
import { IconChevronRight } from "../../../shared/icon/icon-chevron-right";

@Component({
  selector: 'app-header-chip',
  imports: [CommonModule, IconChevronLeft, IconChevronRight],
  templateUrl: './header-chip.html',
  styleUrl: './header-chip.scss'
})
export class HeaderChip implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('menu') menu !: ElementRef;
  @ViewChild('scrollLeft') scrollLeft !: ElementRef;
  @ViewChild('scrollRight') scrollRight !: ElementRef;

  scrollInterval: any;

  constructor(

  ) { }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this.checkDeviceMediaScreen();
  }

  ngOnDestroy(): void {
    this.stopScrollLeft();
    this.stopScrollRight();
  }

  // @HostListener('wheel', ['$event.target'])
  // onWheel(target: HTMLElement, event : WheelEvent) {
  //   if (target.classList.contains('menu')) {
  //     this.onScrollMenuWheel(event?.deltaX > 0 ? 'right' : 'left', event?.deltaX); 
  //   }
  // }

  onWheelMenu(event : WheelEvent) {
    console.log('wheel')
    this.onScrollMenuWheel(event.deltaX > 0 ? 'right' : 'left', event.deltaX);
  }

  onScrollMenu(direction: string) {
    const scrollAmount = direction === 'left' ? -2 : 2 as number;
    this.menu.nativeElement.scrollBy({
      top: 0,
      left: scrollAmount,
      // behavior: 'smooth'
    });
    this.checkScrollButtons();
  }

  checkScrollButtons() {
    const scrollMenu = this.menu.nativeElement;
    const scrollLeftButton = this.scrollLeft.nativeElement;
    const scrollRightButton = this.scrollRight.nativeElement;
    if (window.innerWidth >= 992) {
      scrollLeftButton.style.display = scrollMenu.scrollLeft > 0 ? 'block' : 'none';
      scrollRightButton.style.display = parseInt(scrollMenu.scrollLeft + scrollMenu.clientWidth + 1) < scrollMenu.scrollWidth ? 'block' : 'none';
    }
  }

  onScrollMenuWheel(direction: string, speedScroll: number) {
    const scrollAmount = direction === 'left' ? speedScroll : speedScroll;
    this.menu.nativeElement.scrollBy({
      top: 0,
      left: scrollAmount,
      behavior: 'smooth'
    });
    this.checkScrollButtons();
  }

  startScrollLeft(direction: string) {
    this.scrollInterval = setInterval(() => this.onScrollMenu(direction), 0);
  }

  stopScrollLeft() {
    clearInterval(this.scrollInterval);
  }

  startScrollRight(direction: string) {
    this.scrollInterval = setInterval(() => this.onScrollMenu(direction), 0);
  }

  stopScrollRight() {
    clearInterval(this.scrollInterval);
  }

  checkDeviceMediaScreen() {
    const scrollLeftButton = this.scrollLeft.nativeElement;
    const scrollRightButton = this.scrollRight.nativeElement;

    window.onresize = function () {
      if (window.innerWidth < 992) {
        scrollLeftButton.style.display = 'none';
        scrollRightButton.style.display = 'none';
      } else {
        scrollLeftButton.style.display = '';
        scrollRightButton.style.display = '';
      }
    }
  }
}
