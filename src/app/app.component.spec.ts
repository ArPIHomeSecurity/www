import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogModule } from '@angular/material/dialog';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { AppComponent } from './app.component';
import { ConsentDialogComponent } from './consent.dialog/consent.dialog.component';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { ShareComponent } from './share/share.component';
import { FooterComponent } from './home/footer/footer.component';
import { AppRoutingModule } from './app-routing.module';
import { ShareButtons } from 'ngx-sharebuttons/buttons';
import { provideShareButtonsOptions } from 'ngx-sharebuttons';
import { shareIcons } from 'ngx-sharebuttons/icons';

// Import icons used in child components
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faCookie, faFileSignature, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { provideTestTranslations } from '../testing/translate-testing';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent, ConsentDialogComponent, ShareComponent, FooterComponent],
      imports: [
        AppRoutingModule,
        FontAwesomeModule,
        MatButtonModule,
        MatCardModule,
        MatDividerModule,
        MatIconModule,
        MatListModule,
        MatMenuModule,
        MatSidenavModule,
        MatToolbarModule,
        MatDialogModule,
        NoopAnimationsModule,
        ShareButtons,
        TranslatePipe,
      ],
      providers: [
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
        provideRouter([]),
        provideShareButtonsOptions(shareIcons()),
      ],
    }).compileComponents();

    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faGithub, faCookie, faFileSignature, faShieldHalved);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('links mobile navigation sections to the home page from any route', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.isDesktop = false;
    fixture.detectChanges();

    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('mat-sidenav a'),
    );
    const hrefs = links.map(link => link.getAttribute('href'));
    expect(hrefs).toContain('/#board');
    expect(hrefs).toContain('/#documentation');
    expect(hrefs).toContain('/#contact');
    expect(hrefs).toContain('/#order');
  });

  it('keeps sharing available in both toolbars', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const openShare = vi.spyOn(fixture.componentInstance, 'openShareDialog');

    for (const isDesktop of [true, false]) {
      fixture.componentInstance.isDesktop = isDesktop;
      fixture.detectChanges();
      const share: HTMLButtonElement = fixture.nativeElement.querySelector(
        'mat-toolbar button[aria-label="arpi.share.title"]',
      );
      expect(share).toBeTruthy();
      share.click();
    }

    expect(openShare).toHaveBeenCalledTimes(2);
  });
});
