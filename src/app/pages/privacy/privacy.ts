import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-privacy-page',
  templateUrl: './privacy.html',
  styleUrls: ['../imprint/imprint.css', './privacy.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPage {}
