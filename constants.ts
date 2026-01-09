
import { Account, Bank } from './types';

export const MB_BANK: Bank = {
  id: 'MB',
  name: 'MB Bank',
  logo: 'https://api.vietqr.io/img/MB.png'
};

export const DEFAULT_ACCOUNTS: Account[] = [
  {
    id: 'priority-1',
    accountNo: '970422920021987803',
    bankId: 'MB',
    accountName: 'MBBANK ACCOUNT 1',
    label: 'Ưu tiên 1'
  },
  {
    id: 'priority-2',
    accountNo: '0865458770',
    bankId: 'MB',
    accountName: 'MBBANK ACCOUNT 2',
    label: 'Ưu tiên 2'
  }
];

export const QR_TEMPLATES = [
  { id: 'qr_only', name: 'Chỉ mã QR' },
  { id: 'compact', name: 'Gọn nhẹ' },
  { id: 'compact2', name: 'Gọn nhẹ 2' },
  { id: 'print', name: 'Bản in' }
];
