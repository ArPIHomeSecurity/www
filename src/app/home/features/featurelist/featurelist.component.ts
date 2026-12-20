import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {
  faLock,
  faUsers,
  faMapMarked,
  faCog,
  faGlobe,
  faBell,
  faBolt,
  faClock,
  faHome,
} from '@fortawesome/free-solid-svg-icons';

interface GeneralFeature {
  icon: string;
  color: string;
  title: string;
  description: string;
  link: { kind: 'documentation'; url: string } | { kind: 'board'; fragment: string };
}

@Component({
  selector: 'app-featurelist',
  templateUrl: './featurelist.component.html',
  styleUrls: ['./featurelist.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FeatureListComponent implements OnInit {
  generalFeatures: GeneralFeature[] = [
    {
      icon: 'lock',
      color: 'primary',
      title: 'arpi.features.general.secureaccess.title',
      description: 'arpi.features.general.secureaccess.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/login/',
      },
    },
    {
      icon: 'group',
      color: 'accent',
      title: 'arpi.features.general.users.title',
      description: 'arpi.features.general.users.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/users/',
      },
    },
    {
      icon: 'public',
      color: 'accent',
      title: 'arpi.features.general.remoteaccess.title',
      description: 'arpi.features.general.remoteaccess.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/network/#remote-web-access',
      },
    },
    {
      icon: 'place',
      color: 'warn',
      title: 'arpi.features.general.locations.title',
      description: 'arpi.features.general.locations.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/areas/',
      },
    },
    {
      icon: 'schedule',
      color: 'accent',
      title: 'arpi.features.general.delayedalert.title',
      description: 'arpi.features.general.delayedalert.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/zones/#edit-zone',
      },
    },
    {
      icon: 'home',
      color: 'primary',
      title: 'arpi.features.general.homeautomation.title',
      description: 'arpi.features.general.homeautomation.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/zigbee/',
      },
    },
    {
      icon: 'settings',
      color: 'primary',
      title: 'arpi.features.general.programmable.title',
      description: 'arpi.features.general.programmable.description',
      link: { kind: 'board', fragment: 'board-outputs' },
    },
    {
      icon: 'notifications',
      color: 'warn',
      title: 'arpi.features.general.notifications.title',
      description: 'arpi.features.general.notifications.description',
      link: {
        kind: 'documentation',
        url: 'https://docs.arpi-security.info/en/latest/end_users/notifications/#subscriptions',
      },
    },
    {
      icon: 'bolt',
      color: 'primary',
      title: 'arpi.features.general.poweroutage.title',
      description: 'arpi.features.general.poweroutage.description',
      link: { kind: 'board', fragment: 'board-ups' },
    },
  ];
  ngOnInit() {}
}
