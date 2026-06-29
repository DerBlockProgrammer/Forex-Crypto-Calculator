export interface ForexResult {
  positionSize: number;
  pipValue: number;
  potentialLoss: number;
  potentialProfit: number;
  riskRewardRatio: number;
  spreadCost: number;
  netProfit: number;
}

export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  image: string;
}

export interface CryptoConvertResult {
  fromAmount: number;
  fromCurrency: string;
  toAmount: number;
  toCurrency: string;
  rate: number;
}

export interface PortfolioEntry {
  coin: string;
  symbol: string;
  amount: number;
  buyPrice: number;
  currentPrice: number;
}

export interface PortfolioResult extends PortfolioEntry {
  investedValue: number;
  currentValue: number;
  pnl: number;
  pnlPercent: number;
}

export interface CurrencyRate {
  [key: string]: number;
}
