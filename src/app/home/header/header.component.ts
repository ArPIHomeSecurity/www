import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, NgZone, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class HeaderComponent implements OnDestroy {
  slides = ['build', 'upgrade', 'zigbee', 'mcp', 'cloudless', 'opensource'];
  selectedIndex = 0;
  isPlaying = true;
  private autoSlideStarted = false;
  private slideTimer?: Subscription;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private ngZone: NgZone,
  ) {}

  startAutoSlide() {
    if (this.autoSlideStarted) {
      return;
    }

    this.autoSlideStarted = true;
    if (this.document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.isPlaying = false;
      return;
    }

    this.startTimer();
  }

  selectSlide(index: number) {
    this.selectedIndex = index;
    if (this.slideTimer) {
      this.startTimer();
    }
  }

  private startTimer() {
    this.slideTimer?.unsubscribe();
    this.ngZone.runOutsideAngular(() => {
      this.slideTimer = interval(5000).subscribe(() => {
        this.ngZone.run(() => {
          this.selectedIndex = (this.selectedIndex + 1) % this.slides.length;
        });
      });
    });
  }

  ngOnDestroy() {
    this.slideTimer?.unsubscribe();
  }
}
