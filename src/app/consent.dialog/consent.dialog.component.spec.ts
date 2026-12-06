import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { ConsentDialogComponent } from './consent.dialog.component';
import { MatDialogRef } from '@angular/material/dialog';
import { provideTestTranslations } from '../../testing/translate-testing';
import { MatDialogModule } from '@angular/material/dialog';

describe('ConsentDialogComponent', () => {
  let component: ConsentDialogComponent;
  let fixture: ComponentFixture<ConsentDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatDialogModule, TranslatePipe],
      providers: [
        {
          provide: MatDialogRef,
          useValue: {
            close: vi.fn().mockName('close'), // or jest.fn() if using Jest
          },
        },
        TranslateService,
        provideTestTranslations(),
        provideHttpClient(withFetch()),
      ],
      declarations: [ConsentDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
