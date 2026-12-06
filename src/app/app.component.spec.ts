import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { AppComponent } from './app.component';
import { ConsentDialogComponent } from './consent.dialog/consent.dialog.component';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { ShareComponent } from './share/share.component';
import { FooterComponent } from './home/footer/footer.component';
import { AppRoutingModule } from './app-routing.module';
import { ShareButtons } from 'ngx-sharebuttons/buttons';

// Import icons used in child components
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faCookie, faFileSignature, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { provideTestTranslations } from '../testing/translate-testing';

describe('AppComponent', () => {
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent, ConsentDialogComponent, ShareComponent, FooterComponent],
      imports: [
        AppRoutingModule,
        FontAwesomeModule,
        ShareButtons,
        TranslatePipe,
      ],
      providers: [
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
        provideRouter([]),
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
});
