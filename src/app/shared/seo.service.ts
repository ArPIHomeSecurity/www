import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';

import { StructuredDataService, WebPageMetadata } from './structured-data.service';

const SITE_URL = 'https://www.arpi-security.info';
const DEFAULT_IMAGE = `${SITE_URL}/assets/icon-256.webp`;

export type SeoRouteMetadata = Omit<WebPageMetadata, 'url'> & {
  path: string;
  image?: string;
};

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private initialized = false;
  private navigationSubscription?: Subscription;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private meta: Meta,
    private title: Title,
    private router: Router,
    private structuredData: StructuredDataService,
  ) {}

  initialize(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
    this.navigationSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.updateFromRoute());
    this.updateFromRoute();
  }

  destroy(): void {
    this.navigationSubscription?.unsubscribe();
  }

  update(metadata: SeoRouteMetadata): void {
    const url = metadata.path ? `${SITE_URL}${metadata.path}` : `${SITE_URL}/`;
    const image = metadata.image ?? DEFAULT_IMAGE;

    this.title.setTitle(metadata.name);
    this.updateMeta('name', 'description', metadata.description);
    this.updateMeta('name', 'robots', 'index, follow, max-image-preview:large');
    this.updateMeta('property', 'og:type', 'website');
    this.updateMeta('property', 'og:url', url);
    this.updateMeta('property', 'og:title', metadata.name);
    this.updateMeta('property', 'og:description', metadata.description);
    this.updateMeta('property', 'og:image', image);
    this.updateMeta('property', 'og:site_name', 'ArPI Home Security');
    this.updateMeta('property', 'og:locale', 'en_US');
    this.updateMeta('name', 'twitter:card', 'summary');
    this.updateMeta('name', 'twitter:url', url);
    this.updateMeta('name', 'twitter:title', metadata.name);
    this.updateMeta('name', 'twitter:description', metadata.description);
    this.updateMeta('name', 'twitter:image', image);
    this.updateCanonical(url);
    this.structuredData.setPageStructuredData({ ...metadata, url });
  }

  private updateFromRoute(): void {
    let snapshot: ActivatedRouteSnapshot | undefined = this.router.routerState.snapshot.root;

    while (snapshot?.firstChild) {
      snapshot = snapshot.firstChild;
    }

    const metadata = snapshot?.data['seo'] as SeoRouteMetadata | undefined;
    if (metadata) {
      this.update(metadata);
    }
  }

  private updateMeta(attribute: 'name' | 'property', selector: string, content: string): void {
    this.meta.updateTag({ [attribute]: selector, content });
  }

  private updateCanonical(url: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = url;
  }
}
