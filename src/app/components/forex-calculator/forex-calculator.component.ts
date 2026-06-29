import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ForexService } from '../../services/forex.service';
import { CryptoService } from '../../services/crypto.service';
import { ForexResult } from '../../models/calculator.model';

@Component({
  selector: 'app-forex-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './forex-calculator.component.html',
  styleUrls: ['./forex-calculator.component.css']
})
export class ForexCalculatorComponent implements OnInit {

  pairs: string[] = [];
  rates: { [pair: string]: number } = {};

  // Eingaben
  pair = 'EUR/USD';
  accountBalance = 10000;
  riskPercent = 1;
  stopLossPips = 30;
  takeProfitPips = 90;
  spread = 1.5;
  currency = 'EUR';

  result: ForexResult | null = null;
  loading = false;

  currencies = ['EUR', 'USD', 'GBP', 'CHF', 'JPY', 'AUD', 'CAD'];

  constructor(
    private forexService: ForexService,
    private cryptoService: CryptoService
  ) {}

  ngOnInit(): void {
    this.pairs = this.forexService.PAIRS;
    this.cryptoService.getForexRates().subscribe(r => {
      this.rates = r;
      this.calculate();
    });
  }

  get currentRate(): number {
    return this.rates[this.pair] ?? 1.08;
  }

  get rrColor(): string {
    if (!this.result) return '';
    return this.result.riskRewardRatio >= 2 ? 'pos' : this.result.riskRewardRatio >= 1 ? 'hi' : 'neg';
  }

  calculate(): void {
    this.result = this.forexService.calculate({
      pair: this.pair,
      accountBalance: this.accountBalance,
      riskPercent: this.riskPercent,
      stopLossPips: this.stopLossPips,
      takeProfitPips: this.takeProfitPips,
      spread: this.spread,
      exchangeRate: this.currentRate,
      currency: this.currency
    });
  }

  formatCurrency(val: number): string {
    return val.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
}
