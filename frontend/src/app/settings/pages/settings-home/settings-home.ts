import { Component } from '@angular/core';
import { SettingsSidebar } from '../components/settings-sidebar/settings-sidebar/settings-sidebar';

@Component({
  selector: 'app-settings-home',
  imports: [SettingsSidebar],
  templateUrl: './settings-home.html',
  styleUrl: './settings-home.css',
})
export class SettingsHome {}
