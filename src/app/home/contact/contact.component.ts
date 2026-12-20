import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { faSlack } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ContactComponent implements OnInit {
  public contactForm: UntypedFormGroup = new UntypedFormGroup({});
  slack = faSlack;
  email = 'Z2tvdmFjczgxQGdtYWlsLmNvbQ==';

  constructor() {
    this.email = atob(this.email);
  }

  ngOnInit() {}
}
