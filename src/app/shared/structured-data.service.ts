import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';

const SITE_URL = 'https://www.arpi-security.info';

export interface WebPageMetadata {
  name: string;
  description: string;
  url: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage';
}

type JsonLd = Record<string, unknown>;

@Injectable({
  providedIn: 'root',
})
export class StructuredDataService {
  constructor(@Inject(DOCUMENT) private document: Document) {}

  setPageStructuredData(page: WebPageMetadata): void {
    const scriptId = 'arpi-structured-data';
    const existingScript = this.document.getElementById(scriptId);
    const script = existingScript ?? this.document.createElement('script');

    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': this.createGraph(page),
    });

    if (!existingScript) {
      this.document.head.appendChild(script);
    }
  }

  private createGraph(page: WebPageMetadata): JsonLd[] {
    const organization: JsonLd = {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'ArPI Home Security',
      alternateName: 'ArPIHomeSecurity',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/icon-256.webp`,
        width: 256,
        height: 256,
      },
      description:
        'Open-source home security software and Raspberry Pi adapter hardware for reusing wired ' +
        'alarm components and adding compatible Zigbee devices.',
      sameAs: ['https://github.com/ArPIHomeSecurity'],
    };
    const webPage: JsonLd = {
      '@type': page.type ?? 'WebPage',
      '@id': `${page.url}#webpage`,
      url: page.url,
      name: page.name,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      ...(page.url === `${SITE_URL}/` ? { about: { '@id': `${SITE_URL}/#software` } } : {}),
    };
    const graph = [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'ArPI Home Security',
        description: 'Official website for the ArPI open-source home security system.',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'hu'],
      },
      webPage,
    ];

    if (page.url === `${SITE_URL}/`) {
      graph.push({
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#software`,
        name: 'ArPI Home Security System',
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Raspberry Pi OS',
        description:
          'Self-hosted, open-source home security software for Raspberry Pi with wired sensor, ' +
          'keypad, siren, Zigbee, web, mobile, and MCP support.',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/assets/icon-256.webp`,
        author: { '@id': `${SITE_URL}/#organization` },
        offers: {
          '@type': 'Offer',
          price: 0,
          priceCurrency: 'USD',
          url: 'https://github.com/ArPIHomeSecurity',
        },
        codeRepository: [
          'https://github.com/ArPIHomeSecurity/arpi_server',
          'https://github.com/ArPIHomeSecurity/arpi_webapplication',
          'https://github.com/ArPIHomeSecurity/arpi_management',
        ],
        downloadUrl: 'https://github.com/ArPIHomeSecurity/arpi_management/releases',
        featureList: [
          'Reuse existing wired security sensors, keypads, and sirens',
          'Manage users, security areas, notifications, and programmable outputs',
          'Add compatible Zigbee devices',
          'Use web and Android interfaces',
          'Integrate with Home Assistant, Domoticz, MQTT, and MCP',
        ],
      });
    }

    return graph;
  }
}
