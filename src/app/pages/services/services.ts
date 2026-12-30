import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-services-page',
  templateUrl: './services.html',
  styleUrl: './services.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesPage {
  protected readonly therapyAreas = [
    'Sprachentwicklungsstörungen',
    'Sprachentwicklungsverzögerungen',
    'Fütterstörungen',
    'Facialisparesen',
    'Legasthenie',
    'Myofunktionelle Störungen',
    'Parkinson',
    'Aphasie',
    'Dysarthrie',
    'Dysphagie',
    'Stimmstörungen',
    'Stottern',
    'Poltern',
    'u. v. m.',
  ];
}
