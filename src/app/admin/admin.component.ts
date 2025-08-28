import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  standalone: true
})
export class AdminComponent {
  adminName: string = 'bel haj mounira';
  role: string = 'Admin';

  constructor() {}
}