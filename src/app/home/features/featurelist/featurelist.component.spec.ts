import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { provideRouter, RouterLink } from '@angular/router';

import { provideTestTranslations } from '../../../../testing/translate-testing';
import { FeatureListComponent } from './featurelist.component';

describe('FeatureListComponent', () => {
  let fixture: ComponentFixture<FeatureListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FeatureListComponent],
      imports: [TranslatePipe, RouterLink],
      providers: [
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
        provideRouter([]),
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureListComponent);
    fixture.detectChanges();
  });

  it('links each feature to the relevant documentation or board detail', () => {
    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('mat-card-actions a'),
    );

    expect(links.map(link => link.getAttribute('href'))).toEqual([
      'https://docs.arpi-security.info/en/latest/end_users/login/',
      'https://docs.arpi-security.info/en/latest/end_users/users/',
      'https://docs.arpi-security.info/en/latest/end_users/network/#remote-web-access',
      'https://docs.arpi-security.info/en/latest/end_users/areas/',
      'https://docs.arpi-security.info/en/latest/end_users/zones/#edit-zone',
      'https://docs.arpi-security.info/en/latest/end_users/zigbee/',
      '/#board-outputs',
      'https://docs.arpi-security.info/en/latest/end_users/notifications/#subscriptions',
      '/#board-ups',
    ]);
  });

  it('opens documentation in a new tab but keeps board links in the current tab', () => {
    const links: HTMLAnchorElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('mat-card-actions a'),
    );

    for (const link of links) {
      if (link.getAttribute('href')?.startsWith('/#')) {
        expect(link.target).toBe('');
      } else {
        expect(link.target).toBe('_blank');
        expect(link.rel).toBe('noopener noreferrer');
      }
    }
  });
});
