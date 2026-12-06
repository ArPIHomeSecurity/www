import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { GalleryModule } from '@ks89/angular-modal-gallery';

import { VersionsComponent } from './versions.component';
import { faChevronDown, faDownload } from '@fortawesome/free-solid-svg-icons';
import { MatCardModule } from '@angular/material/card';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('VersionsComponent', () => {
  let component: VersionsComponent;
  let fixture: ComponentFixture<VersionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VersionsComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        TranslatePipe,
        GalleryModule,
        FontAwesomeModule,
        MatCardModule,
      ],
      providers: [
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
      ],
    }).compileComponents();

    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faChevronDown, faDownload);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VersionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
