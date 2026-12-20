import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { ContactComponent } from './contact.component';
import { LazyLoadImageModule } from 'ng-lazyload-image';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [ReactiveFormsModule, TranslatePipe, LazyLoadImageModule],
      providers: [TranslateService, provideTestTranslations(), provideHttpClient(withFetch())],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('offers the Slack invitation with a translated label', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      'a[href^="https://join.slack.com/"]',
    );

    expect(link.textContent?.trim()).toBe('arpi.contact.social');
    expect(link.target).toBe('_blank');
  });
});
