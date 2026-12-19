import { Component, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-technologies',
  templateUrl: './technologies.component.html',
  styleUrls: ['./technologies.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class TechnologiesComponent implements OnDestroy {
  isLarge = true;
  breakpointSubscription: any;
  technologies = [
    {
      name: 'arpi.features.stack.hardware',
      items: [
        {
          image: 'assets/logo/raspberry_pi.svg#pi',
          url: 'https://www.raspberrypi.org',
          text: 'Raspberry Pi',
        },
        {
          image: 'assets/logo/raspberry_pi.svg#os',
          url: 'https://www.raspberrypi.com/software/',
          text: 'Raspberry Pi OS',
        },
      ],
    },
    {
      name: 'Backend',
      items: [
        {
          image: 'assets/logo/python.svg',
          url: 'https://www.python.org',
          text: 'Python',
        },
        {
          image: 'assets/logo/postgresql.svg',
          url: 'https://www.postgresql.org/',
          text: 'PostgreSQL',
        },
        {
          image: 'assets/logo/nginx.svg',
          url: 'https://nginx.org/',
          text: 'Nginx',
        },
        {
          image: 'assets/logo/mqtt.svg',
          url: 'https://mqtt.org/',
          text: 'MQTT',
        },
        {
          image: 'assets/logo/zigbee.svg',
          url: 'https://zigbeealliance.org/',
          text: 'Zigbee',
        }
      ],
    },
    {
      name: 'arpi.features.stack.connection',
      items: [
        {
          image: 'assets/logo/letsencrypt.svg',
          url: 'https://letsencrypt.org/',
          text: 'Let\'s Encrypt',
        },
        {
          image: 'assets/logo/socketio.svg',
          url: 'https://socket.io/',
          text: 'Socket.IO',
        },
      ],
    },
    {
      name: 'Frontend',
      items: [
        {
          image: 'assets/logo/angular.svg',
          url: 'https://angular.io/',
          text: 'Angular',
        },
        {
          image: 'assets/logo/angular_material.svg',
          url: 'https://material.angular.io/',
          text: 'Angular Material',
        },
        {
          image: 'assets/logo/capacitor.svg',
          url: 'https://capacitorjs.com/',
          text: 'Capacitor',
        },
        {
          image: 'assets/logo/android.svg',
          url: 'https://developer.android.com',
          text: 'Android',
        },
      ],
    },
    {
      name: 'arpi.features.stack.integration',
      items: [
        {
          image: 'assets/logo/homeassistant.svg',
          url: 'https://www.home-assistant.io/',
          text: 'Home Assistant',
        },
        {
          image: 'assets/logo/domoticz.svg',
          url: 'https://www.domoticz.com/',
          text: 'Domoticz',
        },
        {
          image: 'assets/logo/mcp.svg',
          url: 'https://modelcontextprotocol.io/',
          text: 'Model Context Protocol',
        },
      ],
    },
  ];

  constructor(private breakpointObserver: BreakpointObserver) {
    this.breakpointSubscription = this.breakpointObserver
      .observe(['(min-width: 1101px)'])
      .subscribe(result => (this.isLarge = result.matches));
  }

  ngOnDestroy() {
    if (this.breakpointSubscription) {
      this.breakpointSubscription.unsubscribe();
    }
  }
}
