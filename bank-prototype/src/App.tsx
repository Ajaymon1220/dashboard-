import { useState } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { BankPage } from './pages/BankPage';
import { TransactionsListPage } from './pages/TransactionsListPage';
import { TransactionDetailsPage } from './pages/TransactionDetailsPage';
import { UploadStatementModal } from './components/UploadStatementModal';
import { Toast } from './components/Toast';
import {
  mockBankAccounts,
  mockTransactions,
  BankAccount,
  Transaction,
} from './data/mockData';

function App() {
  const [accounts, setAccounts] = useState<BankAccount[]>(mockBankAccounts);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedAccountForUpload, setSelectedAccountForUpload] = useState<BankAccount | undefined>();
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const navigate = useNavigate();

  const handleUploadClick = (account?: BankAccount) => {
    setSelectedAccountForUpload(account);
    setIsUploadModalOpen(true);
  };

  const handleUploadComplete = (accountId: string, file: File) => {
    console.log('Uploaded file:', file.name, 'to account:', accountId);
    setIsUploadModalOpen(false);
    setToast({ message: 'Statement uploaded successfully! Processing transactions...', type: 'success' });
    
    // Navigate to transactions page for the selected account
    navigate(`/transactions/${accountId}`);
  };

  const handleDeleteAccount = (id: string) => {
    if (window.confirm('Are you sure you want to delete this account?')) {
      setAccounts(accounts.filter((a) => a.id !== id));
      setToast({ message: 'Account deleted successfully', type: 'success' });
    }
  };

  const handleUpdateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(transactions.map((t) => 
      t.id === updatedTransaction.id ? updatedTransaction : t
    ));
    setToast({ message: 'Transaction saved successfully!', type: 'success' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-xl font-bold text-blue-600">FinSync</h1>
              <nav className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => navigate('/')}
                  className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors"
                >
                  Bank Accounts
                </button>
                <button
                  onClick={() => navigate('/transactions')}
                  className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                >
                  All Transactions
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm text-gray-600 hover:text-gray-900">Help</button>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">JD</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <BankPage
                accounts={accounts}
                onUploadClick={handleUploadClick}
                onDeleteAccount={handleDeleteAccount}
              />
            }
          />
          <Route
            path="/transactions/:accountId?"
            element={
              <TransactionsListPage
                transactions={transactions}
                onUpdateTransaction={handleUpdateTransaction}
              />
            }
          />
          <Route
            path="/transactions/:accountId/detail/:transactionId"
            element={
              <TransactionDetailsWrapper
                transactions={transactions}
                onUpdateTransaction={handleUpdateTransaction}
              />
            }
          />
        </Routes>
      </main>

      {/* Upload Modal */}
      <UploadStatementModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        selectedAccount={selectedAccountForUpload}
        accounts={accounts}
        onUpload={handleUploadComplete}
      />

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

// Wrapper component to properly get transaction by ID from route params
function TransactionDetailsWrapper({ 
  transactions, 
  onUpdateTransaction 
}: { 
  transactions: Transaction[]; 
  onUpdateTransaction: (t: Transaction) => void;
}) {
  const { transactionId } = useParams<{ transactionId: string }>();
  const transaction = transactions.find(t => t.id === transactionId);
  
  return (
    <TransactionDetailsPage
      transaction={transaction}
      onUpdateTransaction={onUpdateTransaction}
    />
  );
}

export default App;
