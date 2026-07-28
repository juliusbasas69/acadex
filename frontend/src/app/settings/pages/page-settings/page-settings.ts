import { Component } from '@angular/core';
import { SettingsSidebar } from '../components/settings-sidebar/settings-sidebar/settings-sidebar';

@Component({
  selector: 'app-page-settings',
  imports: [SettingsSidebar],
  templateUrl: './page-settings.html',
  styleUrl: './page-settings.css',
})
export class PageSettings {}
