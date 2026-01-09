
import { QRConfig } from '../types';

/**
 * Generates the VietQR image URL using img.vietqr.io
 * Format: https://img.vietqr.io/image/<BANK_ID>-<ACCOUNT_NO>-<TEMPLATE>.png?amount=<AMOUNT>&addInfo=<DESCRIPTION>&accountName=<ACCOUNT_NAME>
 */
export const getVietQRUrl = (config: QRConfig): string => {
  const { bankId, accountNo, template = 'compact2', amount, description } = config;
  
  const baseUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png`;
  const params = new URLSearchParams();
  
  if (amount && amount > 0) {
    params.append('amount', amount.toString());
  }
  
  if (description) {
    params.append('addInfo', description);
  }
  
  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(value);
};
