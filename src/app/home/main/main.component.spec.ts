import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { GalleryModule } from '@ks89/angular-modal-gallery';
import { ShareButtons } from 'ngx-sharebuttons/buttons';
import { MatDialogModule } from '@angular/material/dialog';

import { MainComponent } from './main.component';
import { HeaderComponent } from '../header/header.component';
import { AboutComponent } from '../about/about.component';
import { FooterComponent } from '../footer/footer.component';
import { ContactComponent } from '../contact/contact.component';
import { VersionsComponent } from '../versions/versions.component';
import { ShareComponent } from '../../share/share.component';
import { OrderComponent } from '../order/order.component';

// Import all the icons used in the components
import {
  faBell,
  faBolt,
  faClock,
  faCog,
  faGlobe,
  faHome,
  faLock,
  faMapMarked,
  faUsers,
  faCookie,
  faFileSignature,
  faShieldHalved,
  faExternalLinkAlt,
  faChevronDown,
  faDownload,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('MainComponent', () => {
  let component: MainComponent;
  let fixture: ComponentFixture<MainComponent>;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        HeaderComponent,
        AboutComponent,
        ContactComponent,
        FooterComponent,
        MainComponent,
        ShareComponent,
        VersionsComponent,
        OrderComponent,
      ],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        FontAwesomeModule,
        ReactiveFormsModule,
        TranslatePipe,
        LazyLoadImageModule,
        GalleryModule,
        ShareButtons,
        MatDialogModule,
      ],
      providers: [TranslateService, provideTestTranslations(), provideHttpClient(withFetch())],
    }).compileComponents();

    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(
      faBell,
      faBolt,
      faClock,
      faCog,
      faGlobe,
      faHome,
      faLock,
      faMapMarked,
      faUsers,
      faCookie,
      faFileSignature,
      faShieldHalved,
      faGithub,
      faExternalLinkAlt,
      faChevronDown,
      faDownload,
    );
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('presents the board before the user interface and technologies', () => {
    const features: HTMLElement = fixture.nativeElement.querySelector('.features');
    const sections = Array.from(features.children).map(element => element.tagName.toLowerCase());
    const boardIndex = sections.indexOf('app-board');
    const userInterfaceIndex = sections.indexOf('app-user-interface');
    const technologiesIndex = sections.indexOf('app-technologies');

    expect(sections[0]).toBe('app-featurelist');
    expect(boardIndex).toBeGreaterThan(sections.indexOf('app-featurelist'));
    expect(boardIndex).toBeLessThan(userInterfaceIndex);
    expect(boardIndex).toBeLessThan(technologiesIndex);
  });

  it('places fragment ids on the target sections', () => {
    expect(fixture.nativeElement.querySelector('#features')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('#board')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('#documentation')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('#contact')).toBeTruthy();
    expect(fixture.nativeElement.querySelectorAll('a[id]').length).toBe(0);
  });
});
