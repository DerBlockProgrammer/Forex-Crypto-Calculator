import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import { CryptoPrice } from '../models/calculator.model';

@Injectable({ providedIn: 'root' })
export class CryptoService {

  // CoinGecko free API — kein API-Key nötig
  private readonly BASE = 'https://api.coingecko.com/api/v3';
  private readonly API_KEY = 'CG-fnSBLqD8bdTL5mCoUqEJU7ya';

  // Fallback-Daten falls API nicht erreichbar
  private readonly FALLBACK: CryptoPrice[] = [
    { id: 'bitcoin',  symbol: 'BTC', name: 'Bitcoin',  current_price: 67420, price_change_percentage_24h: 2.34,  market_cap: 1320000000000, image: '' },
    { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', current_price: 3540,  price_change_percentage_24h: 1.87,  market_cap: 425000000000,  image: '' },
    { id: 'solana',   symbol: 'SOL', name: 'Solana',   current_price: 182,   price_change_percentage_24h: -0.95, market_cap: 82000000000,   image: '' },
    { id: 'cardano',  symbol: 'ADA', name: 'Cardano',  current_price: 0.48,  price_change_percentage_24h: 0.62,  market_cap: 17000000000,   image: '' },
    { id: 'ripple',   symbol: 'XRP', name: 'XRP',      current_price: 0.53,  price_change_percentage_24h: -1.20, market_cap: 29000000000,   image: '' },
    { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin', current_price: 0.16, price_change_percentage_24h: 3.10,  market_cap: 23000000000,   image: '' },
  ];

  constructor(private http: HttpClient) {}

  getTopCoins(currency = 'eur', count = 20): Observable<CryptoPrice[]> {
    const url = `${this.BASE}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${count}&page=1&sparkline=false&price_change_percentage=24h`;
return this.http.get<CryptoPrice[]>(url, {
  headers: { 'x-cg-demo-api-key': this.API_KEY }
}).pipe(
      catchError(() => of(this.FALLBACK))
    );
  }

  convertCrypto(fromId: string, toCurrency: string, amount: number, prices: CryptoPrice[]): number {
    const coin = prices.find(p => p.id === fromId || p.symbol.toLowerCase() === fromId.toLowerCase());
    if (!coin) return 0;
    return coin.current_price * amount;
  }

  // Simulierter Forex-Kurs via Open Exchange (keine Auth nötig für EUR-Basis)
  getForexRates(): Observable<{ [key: string]: number }> {
    // Verwendet statische Referenz-Kurse als Fallback (werden in der App aktualisiert)
    return of({
      'EUR/USD': 1.0842, 'EUR/GBP': 0.8562, 'EUR/JPY': 163.45,
      'EUR/CHF': 0.9612, 'EUR/AUD': 1.6234, 'EUR/CAD': 1.4821,
      'GBP/USD': 1.2667, 'USD/JPY': 150.78, 'USD/CHF': 0.8866,
      'AUD/USD': 0.6679, 'USD/CAD': 1.3671, 'NZD/USD': 0.6089,
      'GBP/JPY': 191.12, 'EUR/NZD': 1.7804
    });
  }
}
