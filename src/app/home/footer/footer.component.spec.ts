import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { provideRouter, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatToolbarModule } from '@angular/material/toolbar';
import { of } from 'rxjs';

import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { FooterComponent } from './footer.component';
import { ConsentDialogComponent } from '../../consent.dialog/consent.dialog.component';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  const openDialog = vi.fn().mockReturnValue({ afterClosed: () => of(undefined) });

  beforeEach(async () => {
    openDialog.mockClear();
    await TestBed.configureTestingModule({
      imports: [
        FontAwesomeModule,
        MatButtonModule,
        MatCardModule,
        MatDividerModule,
        MatToolbarModule,
        RouterLink,
        TranslatePipe,
      ],
      providers: [
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
        provideRouter([]),
        { provide: MatDialog, useValue: { open: openDialog } },
      ],
      declarations: [FooterComponent],
    }).compileComponents();

    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faGithub);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links to home sections from any route', () => {
    const links = Array.from(fixture.nativeElement.querySelectorAll('a')) as HTMLAnchorElement[];
    expect(links.map(link => link.getAttribute('href'))).toContain('/#features');
    expect(links.map(link => link.getAttribute('href'))).toContain('/#documentation');
  });

  it('opens the consent dialog from the footer button', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('#consent-link');
    button.click();

    expect(openDialog).toHaveBeenCalledWith(ConsentDialogComponent, {
      width: '400px',
      disableClose: true,
    });

    it('keeps Slack available in the footer', () => {
      const slack: HTMLAnchorElement = fixture.nativeElement.querySelector(
        'a[href="https://arpi-security.slack.com/"]',
      );
      expect(slack.target).toBe('_blank');
      expect(slack.rel).toBe('noopener noreferrer');
    });
  });
});
