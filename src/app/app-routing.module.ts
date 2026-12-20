import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MainComponent } from './home/main/main.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { TermsComponent } from './terms/terms.component';
import { NewsComponent } from './news/news.component';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    data: {
      seo: {
        name: 'ArPI | Open-Source Raspberry Pi Home Security',
        description:
          'Upgrade an existing wired alarm or build a new one with ArPI, an open-source, ' +
          'self-hosted Raspberry Pi home security system with Zigbee and MCP support.',
        path: '/',
      },
    },
  },
  {
    path: 'news',
    component: NewsComponent,
    data: {
      seo: {
        name: 'ArPI News | Releases and Project Updates',
        description:
          'Read ArPI hardware and software release news, including Raspberry Pi board updates, ' +
          'security software changes, Zigbee support, and MCP integration.',
        path: '/news',
        type: 'CollectionPage',
      },
    },
  },
  {
    path: 'privacy',
    component: PrivacyComponent,
    data: {
      seo: {
        name: 'Privacy Policy | ArPI Home Security',
        description:
          'Learn how the ArPI website handles contact form information, analytics, cookies, and Android application privacy.',
        path: '/privacy',
      },
    },
  },
  {
    path: 'terms',
    component: TermsComponent,
    data: {
      seo: {
        name: 'Terms of Use | ArPI Home Security',
        description:
          'Read the terms, open-source software notices, disclaimers, and conditions for using ' +
          'the ArPI Home Security website and software.',
        path: '/terms',
      },
    },
  },
  {
    path: '**',
    redirectTo: '/',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      useHash: false,
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
