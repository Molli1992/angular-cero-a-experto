import { Component, input } from '@angular/core';
import { AlertConfig } from '@shared/interfaces/alertInterfaces';

@Component({
  selector: 'alert',
  imports: [],
  templateUrl: './alert.html',
})
export class Alert {
  alertConfig = input.required<AlertConfig>();
}
