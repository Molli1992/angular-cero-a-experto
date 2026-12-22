import { DashLinkConfig } from '@admin-dashboard/interfaces/admin-dashboard-interfaces';
import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'dash-link',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './dash-link.html',
})
export class DashLink {
  dashLinkConfig = input.required<DashLinkConfig>();
}
