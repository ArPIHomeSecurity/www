import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AboutComponent implements OnInit {
  github = faGithub;
  linkedin = faLinkedin;

  constructor() {}

  ngOnInit() {}
}
