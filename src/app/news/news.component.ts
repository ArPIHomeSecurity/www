import { Component, ChangeDetectionStrategy } from '@angular/core';

interface NewsItem {
  title: string; // translation id
  image: string;
  date: string;
  content: string; // translation id
  link?: string;
}

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class NewsComponent {
  newsList: NewsItem[] = [
    {
      title: 'arpi.news.01.title',
      image: 'assets/news/2025-10-08.webp',
      date: '2025-10-08',
      content: 'arpi.news.01.content',
    },
    {
      title: 'arpi.news.02.title',
      image: 'assets/news/2025-12-14.webp',
      date: '2025-12-14',
      content: 'arpi.news.02.content',
      link: 'https://www.tindie.com/products/gkovacs81/arpi-board-v30/',
    },
    {
      title: 'arpi.news.03.title',
      image: 'assets/news/2026-01-11.webp',
      date: '2026-01-11',
      content: 'arpi.news.03.content',
      link: 'https://github.com/ArPIHomeSecurity/arpi_server/releases/tag/2.1.0',
    },
    {
      title: 'arpi.news.04.title',
      image: 'assets/news/2026-03-29.webp',
      date: '2026-03-29',
      content: 'arpi.news.04.content',
      link: 'https://github.com/ArPIHomeSecurity/arpi_server/releases/tag/2.2.0',
    },
    {
      title: 'arpi.news.05.title',
      image: 'assets/news/2026-08-29.webp',
      date: '2026-08-29',
      content: 'arpi.news.05.content',
      link: 'https://github.com/ArPIHomeSecurity/arpi_server/releases/tag/2.7.0',
    },
    {
      title: 'arpi.news.06.title',
      image: 'assets/news/2026-09-12.webp',
      date: '2026-09-12',
      content: 'arpi.news.06.content',
    },
    {
      title: 'arpi.news.07.title',
      image: 'assets/news/arpi-server-3.0.0-zigbee.svg',
      date: '2026-12-07',
      content: 'arpi.news.07.content',
      link: 'https://github.com/ArPIHomeSecurity/arpi_server/releases/tag/3.0.0',
    },
    // Add more news items as needed
  ];

  expanded: boolean[] = this.newsList.map(() => false);

  expand(i: number, event: Event) {
    event.preventDefault();
    this.expanded[i] = true;
  }

  collapse(i: number, event: Event) {
    event.preventDefault();
    this.expanded[i] = false;
  }

  getShortText(text: string, length: number): string {
    if (!text) {
      return '';
    }
    return text.length > length ? text.slice(0, length) + '…' : text;
  }
}
