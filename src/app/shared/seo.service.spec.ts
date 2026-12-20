import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let document: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });

    service = TestBed.inject(SeoService);
    document = TestBed.inject(DOCUMENT);
  });

  it('updates page metadata and structured data', () => {
    service.update({
      name: 'ArPI News | Releases and Project Updates',
      description: 'ArPI hardware and software release news.',
      path: '/news',
      type: 'CollectionPage',
    });

    expect(TestBed.inject(Title).getTitle()).toBe('ArPI News | Releases and Project Updates');
    expect(TestBed.inject(Meta).getTag('name="description"')?.content).toBe(
      'ArPI hardware and software release news.',
    );
    expect(document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      'https://www.arpi-security.info/news',
    );

    const structuredData = JSON.parse(
      document.getElementById('arpi-structured-data')?.textContent ?? '',
    );
    const page = structuredData['@graph'].find(
      (item: { '@type': string }) => item['@type'] === 'CollectionPage',
    );

    expect(page.url).toBe('https://www.arpi-security.info/news');
    expect(page.description).toBe('ArPI hardware and software release news.');
  });
});
