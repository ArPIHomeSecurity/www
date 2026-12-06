import {
  TranslateLoader,
  TranslationObject,
  provideTranslateLoader,
  provideTranslateService,
} from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

class TestTranslateLoader implements TranslateLoader {
  getTranslation(): Observable<TranslationObject> {
    return of({});
  }
}

export function provideTestTranslations() {
  return provideTranslateService({
    loader: provideTranslateLoader(TestTranslateLoader),
    fallbackLang: 'en',
    lang: 'en',
  });
}
