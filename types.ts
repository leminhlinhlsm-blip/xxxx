
export interface Account {
  id: string;
  accountNo: string;
  bankId: string;
  accountName: string;
  label: string;
}

export interface QRConfig {
  accountNo: string;
  bankId: string;
  amount?: number;
  description?: string;
  template?: string;
}

export interface Bank {
  id: string;
  name: string;
  logo: string;
}
