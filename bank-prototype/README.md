# Bank Account & Transactions Module - Interactive Prototype

A fully interactive, desktop-first prototype for a Bank Account & Transactions module built with React, TypeScript, and Tailwind CSS.

## Features

### Core Screens
1. **Bank Page (Account Setup & List)**
   - Table of configured accounts with columns: Ledger Name, Type, Mapped Bank, Balance, Unreconciled, Actions
   - Primary CTA: "Upload Statement"
   - Click "View Transactions" to navigate to transaction list for specific ledger

2. **Upload Statement Modal/Flow**
   - Step 1: Confirm target ledger & account type
   - Step 2: File upload area (drag & drop, accepts PDF/CSV/XLSX)
   - Step 3: Simulated processing with success/error states
   - Includes "✓ Deduplicated" tooltip explaining auto-skip of overlapping rows

3. **Transactions List Page**
   - Table with Date, Description, Amount, Cr/Dr, Predicted Type, Predicted Party, Status, Actions
   - Inline quick-edit for categorization (type/party dropdowns)
   - Filter by status, date range, transaction type
   - Click "View Details" to open Transaction Details page

4. **Transaction Details Page**
   - Header with Date, Description, Merchant/Party hint, Amount
   - AI Prediction Panel with editable dropdowns (labeled "Suggested by AI")
   - Voucher Type Selector: Payment | Receipt | Contra/Transfer | Custom
   - Bill Allocation Panel with scrollable list, auto-matched checkboxes, editable amounts
   - Special Cases Section: Advance/On Account toggle, TDS input, Self-Transfer destination selector
   - Footer: Save | Cancel | View in Tally (mock disabled)

### Key Product Behaviors
- Ledger-first architecture: Every transaction ties back to the bank ledger
- AI suggestions are editable, not locked
- Deduplication runs on upload (badge + hover explanation)
- Self-transfer allows flexible linking without requiring opposite transaction
- Progressive state: Raw Import → Predicted → Allocated → Ready
- All changes update locally with toast notifications

## Tech Stack
- React 19
- TypeScript
- Vite
- Tailwind CSS
- lucide-react (icons)
- React Router

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd bank-prototype
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Project Structure

```
bank-prototype/
├── src/
│   ├── components/
│   │   ├── Toast.tsx              # Toast notification component
│   │   └── UploadStatementModal.tsx  # Multi-step upload modal
│   ├── data/
│   │   └── mockData.ts            # Mock bank accounts and transactions
│   ├── pages/
│   │   ├── BankPage.tsx           # Account list page
│   │   ├── TransactionsListPage.tsx  # Transactions table with filters
│   │   └── TransactionDetailsPage.tsx  # Detailed transaction view
│   ├── App.tsx                    # Main app with routing
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Tailwind styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── tsconfig.json
```

## Mock Data

The prototype includes:
- **4 Bank Accounts**: HDFC Current, ICICI Savings, Cash in Hand, Amex Corporate Card
- **12 Transactions**: Various states (Raw Import, Predicted, Allocated, Ready)
- Mixed scenarios: Advance payments, On Account receipts, Self-transfers, TDS deductions

## Interaction Notes

1. **Navigation Flow**:
   - Bank Page → Upload Statement → Transactions List → Transaction Details
   
2. **Inline Editing**:
   - Click Edit icon on any transaction to modify Type/Party inline
   - Click ✓ to save or ✕ to cancel

3. **Bill Allocation**:
   - Toggle checkboxes to select bills
   - Adjust allocation amounts per bill
   - Watch unallocated balance update in real-time

4. **Special Cases**:
   - Toggle Advance/On Account for conditional fields
   - Enable TDS checkbox to show amount input
   - Select Contra/Transfer voucher type to show destination selector

## Next Steps for Engineering

This is a frontend-only prototype. For production:

1. Replace mock data with API calls
2. Implement actual file parsing for statement uploads
3. Add backend integration for Tally synchronization
4. Add authentication and authorization
5. Implement server-side deduplication logic
6. Add pagination for large transaction lists
7. Implement real-time collaboration features

## License

ISC
