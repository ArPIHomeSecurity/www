import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { HeaderComponent } from './header.component';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HeaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [TranslatePipe],
      providers: [TranslateService, provideTestTranslations(), provideHttpClient(withFetch())],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('selects a slide without stopping rotation', () => {
    const buttons: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('.slide-indicator'),
    );
    buttons[2].click();
    fixture.detectChanges();

    expect(component.selectedIndex).toBe(2);
    expect(component.isPlaying).toBe(true);
    expect(buttons[2].getAttribute('aria-pressed')).toBe('true');
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
  });

  it('gives a selected slide a full interval before advancing', fakeAsync(() => {
    component.startAutoSlide();
    tick(4000);
    component.selectSlide(2);
    tick(4999);
    expect(component.selectedIndex).toBe(2);

    tick(1);
    expect(component.selectedIndex).toBe(3);

    fixture.destroy();
  }));
});
