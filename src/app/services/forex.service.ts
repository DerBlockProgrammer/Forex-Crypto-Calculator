import { Injectable } from '@angular/core';
import { ForexResult } from '../models/calculator.model';

@Injectable({ providedIn: 'root' })
export class ForexService {

  // Pip-Wert pro Standard-Lot (100.000 Einheiten) in Zielwährung
  private readonly PIP_SIZE: { [pair: string]: number } = {
    'EUR/USD': 0.0001, 'GBP/USD': 0.0001, 'AUD/USD': 0.0001,
    'NZD/USD': 0.0001, 'USD/CAD': 0.0001, 'USD/CHF': 0.0001,
    'EUR/GBP': 0.0001, 'EUR/CHF': 0.0001, 'EUR/AUD': 0.0001,
    'EUR/CAD': 0.0001, 'EUR/NZD': 0.0001, 'GBP/JPY': 0.01,
    'EUR/JPY': 0.01,   'USD/JPY': 0.01,   'AUD/JPY': 0.01,
  };

  readonly PAIRS = Object.keys(this.PIP_SIZE);

  calculate(params: {
    pair: string;
    accountBalance: number;
    riskPercent: number;
    stopLossPips: number;
    takeProfitPips: number;
    spread: number;
    exchangeRate: number;
    currency: string;
  }): ForexResult {
    const { pair, accountBalance, riskPercent, stopLossPips, takeProfitPips, spread, exchangeRate } = params;
    const pipSize = this.PIP_SIZE[pair] ?? 0.0001;

    // Max. Risiko in Kontowährung
    const maxRisk = (accountBalance * riskPercent) / 100;

    // Pip-Wert für 1 Standard-Lot
    const pipValuePerLot = pipSize * 100_000;

    // Pip-Wert in Kontowährung (vereinfacht: direkt falls USD-Basis)
    const pipValueInAccount = pipValuePerLot / exchangeRate;

    // Positionsgröße in Lots
    const positionSize = maxRisk / (stopLossPips * pipValueInAccount);

    // Spread-Kosten
    const spreadCost = spread * pipValueInAccount * positionSize;

    // Potenzielle Verlust/Gewinn
    const potentialLoss   = stopLossPips   * pipValueInAccount * positionSize;
    const potentialProfit = takeProfitPips * pipValueInAccount * positionSize;
    const netProfit       = potentialProfit - spreadCost;

    const riskRewardRatio = takeProfitPips / stopLossPips;

    return {
      positionSize:    Math.round(positionSize * 100) / 100,
      pipValue:        Math.round(pipValueInAccount * positionSize * 100) / 100,
      potentialLoss:   Math.round(potentialLoss * 100) / 100,
      potentialProfit: Math.round(potentialProfit * 100) / 100,
      riskRewardRatio: Math.round(riskRewardRatio * 100) / 100,
      spreadCost:      Math.round(spreadCost * 100) / 100,
      netProfit:       Math.round(netProfit * 100) / 100,
    };
  }
}
