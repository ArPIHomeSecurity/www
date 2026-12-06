import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { FooterComponent } from './footer.component';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faCookie, faFileSignature, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        FontAwesomeModule,
        TranslatePipe,
      ],
      providers: [
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
      ],
      declarations: [FooterComponent],
    }).compileComponents();

    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faGithub, faCookie, faFileSignature, faShieldHalved);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
