// Mock data for the Bank Account & Transactions prototype

export interface BankAccount {
  id: string;
  ledgerName: string;
  type: 'Bank' | 'Cash' | 'Credit Card';
  mappedBank: string;
  balance: number;
  unreconciled: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  amount: number;
  crDr: 'Cr' | 'Dr';
  predictedType: string;
  predictedParty: string;
  status: 'Raw Import' | 'Predicted' | 'Allocated' | 'Ready';
  voucherType?: 'Payment' | 'Receipt' | 'Contra/Transfer' | 'Custom';
  allocatedBills?: BillAllocation[];
  isAdvance?: boolean;
  isOnAccount?: boolean;
  tdsAmount?: number;
  destinationAccount?: string;
  notes?: string;
}

export interface BillAllocation {
  id: string;
  billNumber: string;
  billDate: string;
  originalAmount: number;
  remainingAmount: number;
  allocatedAmount: number;
  isSelected: boolean;
}

export const mockBankAccounts: BankAccount[] = [
  {
    id: '1',
    ledgerName: 'HDFC Bank - Current Account',
    type: 'Bank',
    mappedBank: 'HDFC Bank',
    balance: 2450000.50,
    unreconciled: 125000.00,
  },
  {
    id: '2',
    ledgerName: 'ICICI Bank - Savings Account',
    type: 'Bank',
    mappedBank: 'ICICI Bank',
    balance: 875000.25,
    unreconciled: 45000.00,
  },
  {
    id: '3',
    ledgerName: 'Cash in Hand',
    type: 'Cash',
    mappedBank: 'N/A',
    balance: 50000.00,
    unreconciled: 5000.00,
  },
  {
    id: '4',
    ledgerName: 'American Express Corporate Card',
    type: 'Credit Card',
    mappedBank: 'American Express',
    balance: -125000.00,
    unreconciled: 35000.00,
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    accountId: '1',
    date: '2024-01-15',
    description: 'NEFT Payment to ABC Suppliers Pvt Ltd',
    amount: 45000.00,
    crDr: 'Dr',
    predictedType: 'Payment',
    predictedParty: 'ABC Suppliers Pvt Ltd',
    status: 'Ready',
    voucherType: 'Payment',
    allocatedBills: [
      {
        id: 'b1',
        billNumber: 'INV-2024-001',
        billDate: '2024-01-10',
        originalAmount: 45000.00,
        remainingAmount: 0,
        allocatedAmount: 45000.00,
        isSelected: true,
      },
    ],
  },
  {
    id: 't2',
    accountId: '1',
    date: '2024-01-16',
    description: 'IMPS Credit from XYZ Customer',
    amount: 78500.00,
    crDr: 'Cr',
    predictedType: 'Receipt',
    predictedParty: 'XYZ Customer',
    status: 'Allocated',
    voucherType: 'Receipt',
  },
  {
    id: 't3',
    accountId: '1',
    date: '2024-01-17',
    description: 'UPI Payment to Office Supplies Store',
    amount: 3250.50,
    crDr: 'Dr',
    predictedType: 'Payment',
    predictedParty: 'Office Supplies Store',
    status: 'Predicted',
    voucherType: 'Payment',
  },
  {
    id: 't4',
    accountId: '1',
    date: '2024-01-18',
    description: 'Bank Charges - Monthly Maintenance',
    amount: 500.00,
    crDr: 'Dr',
    predictedType: 'Bank Charges',
    predictedParty: 'HDFC Bank',
    status: 'Ready',
    voucherType: 'Payment',
  },
  {
    id: 't5',
    accountId: '2',
    date: '2024-01-19',
    description: 'Interest Credit',
    amount: 1250.75,
    crDr: 'Cr',
    predictedType: 'Interest Income',
    predictedParty: 'ICICI Bank',
    status: 'Ready',
    voucherType: 'Receipt',
  },
  {
    id: 't6',
    accountId: '1',
    date: '2024-01-20',
    description: 'NEFT to Vendor - Advance for PO #4521',
    amount: 150000.00,
    crDr: 'Dr',
    predictedType: 'Advance Payment',
    predictedParty: 'Premium Vendor Ltd',
    status: 'Predicted',
    voucherType: 'Payment',
    isAdvance: true,
  },
  {
    id: 't7',
    accountId: '1',
    date: '2024-01-21',
    description: 'Customer Payment - On Account',
    amount: 25000.00,
    crDr: 'Cr',
    predictedType: 'Receipt',
    predictedParty: 'Regular Customer Inc',
    status: 'Allocated',
    voucherType: 'Receipt',
    isOnAccount: true,
  },
  {
    id: 't8',
    accountId: '1',
    date: '2024-01-22',
    description: 'Transfer to ICICI Savings',
    amount: 100000.00,
    crDr: 'Dr',
    predictedType: 'Contra/Transfer',
    predictedParty: 'ICICI Bank - Savings Account',
    status: 'Ready',
    voucherType: 'Contra/Transfer',
    destinationAccount: 'ICICI Bank - Savings Account',
    notes: 'Monthly fund transfer',
  },
  {
    id: 't9',
    accountId: '4',
    date: '2024-01-23',
    description: 'Amazon Web Services - Cloud Hosting',
    amount: 45000.00,
    crDr: 'Dr',
    predictedType: 'IT Expenses',
    predictedParty: 'Amazon Web Services',
    status: 'Predicted',
    voucherType: 'Payment',
    tdsAmount: 4500.00,
  },
  {
    id: 't10',
    accountId: '1',
    date: '2024-01-24',
    description: 'Cheque Deposit - Customer Payment',
    amount: 62000.00,
    crDr: 'Cr',
    predictedType: 'Receipt',
    predictedParty: 'Enterprise Client Ltd',
    status: 'Raw Import',
  },
  {
    id: 't11',
    accountId: '1',
    date: '2024-01-25',
    description: 'GST Payment via NEFT',
    amount: 85000.00,
    crDr: 'Dr',
    predictedType: 'Tax Payment',
    predictedParty: 'GST Department',
    status: 'Allocated',
    voucherType: 'Payment',
  },
  {
    id: 't12',
    accountId: '3',
    date: '2024-01-26',
    description: 'Cash Withdrawal for Petty Expenses',
    amount: 10000.00,
    crDr: 'Dr',
    predictedType: 'Contra/Transfer',
    predictedParty: 'Cash in Hand',
    status: 'Ready',
    voucherType: 'Contra/Transfer',
    destinationAccount: 'Cash in Hand',
  },
];

export const mockBills: BillAllocation[] = [
  {
    id: 'bill1',
    billNumber: 'INV-2024-101',
    billDate: '2024-01-05',
    originalAmount: 50000.00,
    remainingAmount: 50000.00,
    allocatedAmount: 0,
    isSelected: false,
  },
  {
    id: 'bill2',
    billNumber: 'INV-2024-102',
    billDate: '2024-01-08',
    originalAmount: 35000.00,
    remainingAmount: 35000.00,
    allocatedAmount: 0,
    isSelected: false,
  },
  {
    id: 'bill3',
    billNumber: 'INV-2024-103',
    billDate: '2024-01-12',
    originalAmount: 28000.00,
    remainingAmount: 28000.00,
    allocatedAmount: 0,
    isSelected: false,
  },
  {
    id: 'bill4',
    billNumber: 'INV-2024-104',
    billDate: '2024-01-14',
    originalAmount: 42000.00,
    remainingAmount: 42000.00,
    allocatedAmount: 0,
    isSelected: false,
  },
  {
    id: 'bill5',
    billNumber: 'INV-2024-105',
    billDate: '2024-01-15',
    originalAmount: 18500.00,
    remainingAmount: 18500.00,
    allocatedAmount: 0,
    isSelected: false,
  },
];
