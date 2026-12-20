import {
  AfterViewInit,
  Component,
  OnDestroy,
  PLATFORM_ID,
  inject,
  ChangeDetectionStrategy,
  OnInit,
} from '@angular/core';
import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';

import { faGithub } from '@fortawesome/free-brands-svg-icons';
import {
  faCookie,
  faFileSignature,
  faShareAlt,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import { Subscription } from 'rxjs';

import { ConsentDialogComponent } from './consent.dialog/consent.dialog.component';
import { ShareComponent } from './share/share.component';
import { SeoService } from './shared/seo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  faPrivacy = faShieldHalved;
  faTerms = faFileSignature;
  github = faGithub;
  faShareAlt = faShareAlt;
  faCookie = faCookie;

  language = 'EN';
  title = 'www';

  isDesktop = true;
  private breakpointSubscription: Subscription;
  private platformId = inject(PLATFORM_ID);

  constructor(
    private translate: TranslateService,
    private dialog: MatDialog,
    private breakpointObserver: BreakpointObserver,
    private viewportScroller: ViewportScroller,
    private seo: SeoService,
  ) {
    // this language will be used as a fallback when a translation isn't found in the current language
    translate.setFallbackLang('en');
    // the lang to use, if the lang isn't available, it will use the current loader to get them
    translate.use('en');

    this.breakpointSubscription = this.breakpointObserver
      .observe(['(min-width: 1100px)'])
      .subscribe(result => {
        this.isDesktop = result.matches;
        this.viewportScroller.setOffset([0, result.matches ? 64 : 56]);
      });
  }

  ngOnInit(): void {
    this.seo.initialize();
  }

  ngOnDestroy() {
    this.seo.destroy();
    if (this.breakpointSubscription) {
      this.breakpointSubscription.unsubscribe();
    }
  }

  openConsentDialog(): void {
    this.dialog.open(ConsentDialogComponent, {
      width: '400px',
      disableClose: true,
    });
  }

  openShareDialog(): void {
    this.dialog.open(ShareComponent, {
      width: '400px',
      disableClose: true,
    });
  }

  ngAfterViewInit() {
    // Only run in browser, not during SSR
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (localStorage.getItem('google-analytics-consent') === null) {
      // trigger the consent dialog
      setTimeout(() => {
        this.openConsentDialog();
      }, 2000);
    }
  }

  useLanguage(language: string) {
    this.translate.use(language);
    this.language = language.toUpperCase();
  }
}
