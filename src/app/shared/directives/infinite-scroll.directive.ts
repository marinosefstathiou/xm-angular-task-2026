import {
  Directive,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]',
})
export class InfiniteScrollDirective {
  @Input() scrollThreshold = 200;
  @Input() scrollDisabled = false;

  @Output() scrolled = new EventEmitter<void>();

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (this.scrollDisabled || !this.isNearBottom()) {
      return;
    }
    this.scrolled.emit();
  }

  private isNearBottom(): boolean {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const viewportHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    return scrollTop + viewportHeight + this.scrollThreshold >= fullHeight;
  }
}
