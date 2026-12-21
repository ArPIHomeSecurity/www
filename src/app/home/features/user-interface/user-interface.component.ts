import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, NgZone, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-user-interface',
  templateUrl: './user-interface.component.html',
  styleUrls: ['./user-interface.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class UserInterfaceComponent implements OnDestroy {
  slides = [
    {
      id: 'control',
      image: 'assets/screenshot-control.jpg',
      alt: 'ArPI home security system dashboard - real-time monitoring interface',
    },
    {
      id: 'sensors',
      image: 'assets/screenshot-sensors.jpg',
      alt: 'ArPI sensor management interface - configure and monitor security sensors',
    },
    {
      id: 'zones',
      image: 'assets/screenshot-zones.jpg',
      alt: 'ArPI zone configuration - security zones and area management',
    },
    {
      id: 'areas',
      image: 'assets/screenshot-areas.jpg',
      alt: 'ArPI area management - security area configuration and monitoring',
    },
  ];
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
