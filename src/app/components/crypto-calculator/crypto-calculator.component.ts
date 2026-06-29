import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CryptoService } from '../../services/crypto.service';
import { CryptoPrice, PortfolioEntry, PortfolioResult } from '../../models/calculator.model';

@Component({
  selector: 'app-crypto-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crypto-calculator.component.html',
  styleUrls: ['./crypto-calculator.component.css']
})
export class CryptoCalculatorComponent implements OnInit {

  prices: CryptoPrice[] = [];
  loading = true;
  error = '';
  lastUpdated = '';

  convertFrom = 'bitcoin';
  convertAmount = 1;
  fiatCurrencies = ['EUR', 'USD', 'GBP', 'CHF'];
  selectedFiat = 'EUR';

  portfolio: PortfolioEntry[] = [
    { coin: 'bitcoin',  symbol: 'BTC', amount: 0.1, buyPrice: 55000, currentPrice: 0 },
    { coin: 'ethereum', symbol: 'ETH', amount: 1.5, buyPrice: 2800,  currentPrice: 0 },
    { coin: 'solana',   symbol: 'SOL', amount: 10,  buyPrice: 150,   currentPrice: 0 },
  ];
  newEntry: PortfolioEntry = { coin: 'bitcoin', symbol: 'BTC', amount: 0, buyPrice: 0, currentPrice: 0 };

  simCoin = 'bitcoin';
  simAmount = 1;
  simChange = 10;

  constructor(private cryptoService: CryptoService) {}

  ngOnInit(): void {
    this.loadPrices();
  }

  loadPrices(): void {
    this.loading = true;
    this.error = '';
    this.cryptoService.getTopCoins(this.selectedFiat).subscribe({
      next: (data) => {
        this.prices = data;
        this.updatePortfolioPrices();
        this.loading = false;
        this.lastUpdated = new Date().toLocaleTimeString('de-DE');
      },
      error: () => {
        this.error = 'API nicht erreichbar — Fallback-Kurse werden angezeigt.';
        this.loading = false;
      }
    });
  }

  updatePortfolioPrices(): void {
    this.portfolio = this.portfolio.map(entry => ({
      ...entry,
      currentPrice: this.getPriceById(entry.coin)
    }));
  }

  getPriceById(id: string): number {
    const found = this.prices.find(p => p.id === id);
    return found ? found.current_price : 0;
  }

  // ── Getters used in template (no arrow functions allowed in Angular templates) ──

  get convertFromSymbol(): string {
    const found = this.prices.find(p => p.id === this.convertFrom);
    return found ? found.symbol.toUpperCase() : '';
  }

  get convertRate(): number {
    return this.getPriceById(this.convertFrom);
  }

  get convertResult(): number {
    return Math.round(this.convertRate * this.convertAmount * 100) / 100;
  }

  get portfolioResults(): PortfolioResult[] {
    return this.portfolio.map(e => {
      const currentPrice = this.getPriceById(e.coin);
      const investedValue = e.amount * e.buyPrice;
      const currentValue  = e.amount * currentPrice;
      const pnl = currentValue - investedValue;
      const pnlPercent = investedValue > 0 ? (pnl / investedValue) * 100 : 0;
      return { ...e, currentPrice, investedValue, currentValue, pnl, pnlPercent };
    });
  }

  get totalInvested(): number {
    return this.portfolioResults.reduce((s, r) => s + r.investedValue, 0);
  }

  get totalCurrent(): number {
    return this.portfolioResults.reduce((s, r) => s + r.currentValue, 0);
  }

  get totalPnl(): number {
    return this.totalCurrent - this.totalInvested;
  }

  get totalPnlPercent(): number {
    return this.totalInvested > 0 ? (this.totalPnl / this.totalInvested) * 100 : 0;
  }

  get totalPnlFormatted(): string {
    const sign = this.totalPnl >= 0 ? '+' : '';
    return `${sign}${this.formatCurrency(this.totalPnl)} (${this.formatPct(this.totalPnlPercent)})`;
  }

  get simCurrentValue(): number {
    return this.getPriceById(this.simCoin) * this.simAmount;
  }

  get simNewValue(): number {
    return this.simCurrentValue * (1 + this.simChange / 100);
  }

  get simDiff(): number {
    return this.simNewValue - this.simCurrentValue;
  }

  get simChangeFormatted(): string {
    return (this.simChange > 0 ? '+' : '') + this.simChange + '%';
  }

  get simDiffFormatted(): string {
    return (this.simDiff >= 0 ? '+' : '') + this.formatCurrency(this.simDiff);
  }

  // ── Actions ──

  addPortfolioEntry(): void {
    if (!this.newEntry.coin || this.newEntry.amount <= 0 || this.newEntry.buyPrice <= 0) return;
    const coin = this.prices.find(p => p.id === this.newEntry.coin);
    if (coin) {
      this.portfolio.push({
        ...this.newEntry,
        symbol: coin.symbol.toUpperCase(),
        currentPrice: coin.current_price
      });
      this.newEntry = { coin: 'bitcoin', symbol: 'BTC', amount: 0, buyPrice: 0, currentPrice: 0 };
    }
  }

  removeEntry(index: number): void {
    this.portfolio.splice(index, 1);
  }

  // ── Formatters ──

  formatCurrency(val: number): string {
    return val.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  formatPct(val: number): string {
    return (val >= 0 ? '+' : '') + val.toFixed(2) + '%';
  }

  formatPnl(pnl: number, pct: number): string {
    const sign = pnl >= 0 ? '+' : '';
    return `${sign}${this.formatCurrency(pnl)} (${this.formatPct(pct)})`;
  }
}
