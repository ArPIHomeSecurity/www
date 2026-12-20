import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LazyLoadImageModule } from 'ng-lazyload-image';

import { AboutComponent } from './about.component';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AboutComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [TranslatePipe, LazyLoadImageModule],
      providers: [TranslateService, provideTestTranslations(), provideHttpClient(withFetch())],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('distinguishes backend and frontend issue links', () => {
    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('a[href$="/issues"]'),
    );

    expect(links.map(link => [link.textContent?.trim(), link.href])).toEqual([
      [
        'arpi.about.contributors.backendIssues',
        'https://github.com/ArPIHomeSecurity/arpi_server/issues',
      ],
      [
        'arpi.about.contributors.frontendIssues',
        'https://github.com/ArPIHomeSecurity/arpi_webapplication/issues',
      ],
    ]);
  });

  it('links each contributor to their profile', () => {
    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('.contributor-links a'),
    );

    expect(links.map(link => [link.textContent?.trim(), link.href])).toEqual([
      ['Gábor Kovács', 'https://hu.linkedin.com/in/kovg'],
      ['Norbert Tóth', 'https://hu.linkedin.com/in/norbert-toth-a6b49a65'],
      ['Tibor Wappler', 'https://hu.linkedin.com/in/tibor-wappler-33063798'],
      ['Valerio Tagliabue', 'https://it.linkedin.com/in/valerio-tagliabue-4184aa9'],
      ['Oliver Straka', 'https://github.com/olistraka97'],
    ]);
  });
});
