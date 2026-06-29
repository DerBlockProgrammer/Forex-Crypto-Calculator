import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent, Tab } from './components/navbar/navbar.component';
import { ForexCalculatorComponent } from './components/forex-calculator/forex-calculator.component';
import { CryptoCalculatorComponent } from './components/crypto-calculator/crypto-calculator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    ForexCalculatorComponent,
    CryptoCalculatorComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  activeTab: Tab = 'forex';

  onTabChange(tab: Tab): void {
    this.activeTab = tab;
  }
}
