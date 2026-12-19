import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  ButtonsStrategy,
  DescriptionStrategy,
  Image,
  LineLayout,
  ModalGalleryService,
  ModalLibConfig,
  PlainGalleryStrategy,
  PlainLibConfig,
} from '@ks89/angular-modal-gallery';
import { TranslateService } from '@ngx-translate/core';

interface BoardFeature {
  id: number;
  title: string;
  text: string;
  properties: string[];
}

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardComponent {
  constructor(
    private modalGalleryService: ModalGalleryService,
    private translate: TranslateService,
  ) {}

  readonly features: BoardFeature[] = [
    {
      id: 11,
      title: 'channels',
      text: 'input channels for sensors',
      properties: ['silent', 'sensitivity'],
    },
    {
      id: 12,
      title: 'outputs',
      text: 'output channels for actuators',
      properties: ['state', 'button'],
    },
    {
      id: 13,
      title: 'keypad',
      text: 'keypad for physical access',
      properties: ['disarm'],
    },
    {
      id: 14,
      title: 'gsm',
      text: 'gsm module for sms notifications and calls',
      properties: ['notifications', 'sms'],
    },
    {
      id: 15,
      title: 'ups',
      text: 'uninterruptible power supply',
      properties: [],
    },
    { id: 16, title: 'rtc', text: 'real-time clock', properties: [] },
  ];

  galleryConfig: PlainLibConfig = {
    plainGalleryConfig: {
      strategy: PlainGalleryStrategy.ROW,
      layout: new LineLayout({ width: '100%', height: 'auto' }, { length: 1, wrap: true }, ''),
    },
  };

  private imagesCache: { [key: string]: Image[] } = {};

  getImages(title: string) {
    const language = this.translate.currentLang || this.translate.getFallbackLang() || 'en';
    const cacheKey = `${language}:${title}`;

    if (!this.imagesCache[cacheKey]) {
      const featureTitle = this.translate.instant(`arpi.features.${title}.title`);
      const alt = this.translate.instant('arpi.features.board.imageAlt', {
        feature: featureTitle,
      });
      const image = 'assets/ArPI_V3.0/arpi_board_' + title + '.png';

      this.imagesCache[cacheKey] = [new Image(0, { img: image, alt }, { img: image, alt })];
    }
    return this.imagesCache[cacheKey];
  }

  trackByFeatureId(_index: number, feature: BoardFeature) {
    return feature.id;
  }

  onShow(id: number, index: number, title: string): void {
    const images: Image[] = this.getImages(title);

    this.modalGalleryService.open({
      id,
      images,
      currentImage: images[index],
      libConfig: {
        currentImageConfig: {
          description: {
            strategy: DescriptionStrategy.ALWAYS_HIDDEN,
          },
        },
        previewConfig: {
          visible: false,
        },
        dotsConfig: {
          visible: false,
        },
        slideConfig: {
          infinite: false,
          sidePreviews: {
            show: false,
          },
        },
        buttonsConfig: {
          visible: false,
          strategy: ButtonsStrategy.DEFAULT,
        },
      } as ModalLibConfig,
    });
  }
}
