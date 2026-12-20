import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsComponent } from './news.component';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { provideTestTranslations } from '../../testing/translate-testing';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

describe('NewsComponent', () => {
  let component: NewsComponent;
  let fixture: ComponentFixture<NewsComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewsComponent],
      imports: [MatButtonModule, MatCardModule, MatDividerModule, TranslatePipe],
      providers: [TranslateService, provideTestTranslations(), provideHttpClient(withFetch())],
    }).compileComponents();

    translateService = TestBed.inject(TranslateService);
    translateService.setTranslation('en', {
      arpi: {
        news: {
          '06': { title: 'ArPI for Zigbee' },
          '07': { title: 'ArPI Software version v3.0.0' },
          openExternal: 'View {{title}} (opens in a new tab)',
        },
      },
    });
    translateService.use('en');

    fixture = TestBed.createComponent(NewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the newest item as the featured announcement', () => {
    const featuredTitle = fixture.nativeElement.querySelector('.featured-card h2');

    expect(featuredTitle.textContent.trim()).toBe('ArPI Software version v3.0.0');
  });

  it('renders the remaining announcements in the archive', () => {
    const cards = fixture.nativeElement.querySelectorAll('.news-card');

    expect(cards.length).toBe(component.newsList.length - 1);
    expect(cards[0].querySelector('h3').textContent.trim()).toBe('ArPI for Zigbee');
  });

  it('labels external announcement links as opening in a new tab', () => {
    const externalLink = fixture.nativeElement.querySelector('.featured-card a');

    expect(externalLink.getAttribute('aria-label')).toContain('opens in a new tab');
  });
});
