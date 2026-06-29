import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type Tab = 'forex' | 'crypto';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  @Input() activeTab: Tab = 'forex';
  @Output() tabChange = new EventEmitter<Tab>();

  select(tab: Tab): void {
    this.tabChange.emit(tab);
  }
}
