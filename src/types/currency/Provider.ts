export interface Provider {
  key: string;
  name: string;
  country_code: string;
  rate_type: string;
  pivot_currency: string;
  data_url: string;
  terms_url: string | null;
  start_date: string;
  end_date: string;
  publish_cadence: string;
  frequency: string;
  publishes_missed: number;
  currencies: string[];
  unknown_currencies: string[];
}