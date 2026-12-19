import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { OrderComponent } from './order.component';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { provideTestTranslations } from '../../../testing/translate-testing';

describe('OrderComponent', () => {
  let component: OrderComponent;
  let fixture: ComponentFixture<OrderComponent>;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrderComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [FontAwesomeModule, TranslatePipe],
      providers: [TranslateService, provideTestTranslations(), provideHttpClient(withFetch())],
    }).compileComponents();

    const library = TestBed.inject(FaIconLibrary);
    library.addIcons(faExternalLinkAlt);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links to the current ArPI Board product on Tindie', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      'a[href="https://www.tindie.com/products/gkovacs81/arpi-board-v30/"]',
    );

    expect(link).toBeTruthy();
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
  });
});
