import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { faGithub, faSlack } from '@fortawesome/free-brands-svg-icons';
import { ConsentDialogComponent } from '../../consent.dialog/consent.dialog.component';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FooterComponent implements OnInit {
  year = new Date().getFullYear();
  github = faGithub;
  slack = faSlack;

  constructor(private dialog: MatDialog) {}

  ngOnInit() {}

  openConsentDialog(): void {
    this.dialog.open(ConsentDialogComponent, {
      width: '400px',
      disableClose: true,
    });
  }
}
