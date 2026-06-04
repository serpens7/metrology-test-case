export interface Meter {
  id: string;
  number: number;
  type: string;
  meterType: string;
  installationDate: string | null;
  automatic: string;
  value: number | string;
  address: string;
  description: string | null;
}
