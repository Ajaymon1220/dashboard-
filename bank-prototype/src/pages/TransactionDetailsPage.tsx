import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Sparkles, AlertCircle } from 'lucide-react';
import { Transaction, BillAllocation, mockBills } from '../data/mockData';

interface TransactionDetailsPageProps {
  transaction?: Transaction;
  onUpdateTransaction: (transaction: Transaction) => void;
}

export const TransactionDetailsPage: React.FC<TransactionDetailsPageProps> = ({
  transaction,
  onUpdateTransaction,
}) => {
  const { transactionId } = useParams<{ transactionId: string }>();
  const navigate = useNavigate();
  
  const [voucherType, setVoucherType] = useState<'Payment' | 'Receipt' | 'Contra/Transfer' | 'Custom'>(
    transaction?.voucherType || 'Payment'
  );
  const [predictedParty, setPredictedParty] = useState(transaction?.predictedParty || '');
  const [predictedType, setPredictedType] = useState(transaction?.predictedType || '');
  const [isAdvance, setIsAdvance] = useState(transaction?.isAdvance || false);
  const [isOnAccount, setIsOnAccount] = useState(transaction?.isOnAccount || false);
  const [tdsAmount, setTdsAmount] = useState(transaction?.tdsAmount || 0);
  const [showTds, setShowTds] = useState(!!transaction?.tdsAmount);
  const [destinationAccount, setDestinationAccount] = useState(transaction?.destinationAccount || '');
  const [bills, setBills] = useState<BillAllocation[]>(
    transaction?.allocatedBills || [...mockBills]
  );
  const [unallocatedAmount, setUnallocatedAmount] = useState(transaction?.amount || 0);

  if (!transaction) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">Transaction not found</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleBillToggle = (billId: string) => {
    setBills(bills.map(bill => {
      if (bill.id === billId) {
        const newSelected = !bill.isSelected;
        const newAllocated = newSelected ? Math.min(bill.remainingAmount, unallocatedAmount) : 0;
        
        // Recalculate unallocated amount
        const currentTotalAllocated = bills.reduce((sum, b) => sum + b.allocatedAmount, 0);
        const newTotalAllocated = currentTotalAllocated + (newSelected ? newAllocated : -bill.allocatedAmount);
        setUnallocatedAmount(transaction.amount - newTotalAllocated);
        
        return {
          ...bill,
          isSelected: newSelected,
          allocatedAmount: newAllocated,
          remainingAmount: bill.remainingAmount - (newSelected ? newAllocated : -bill.allocatedAmount),
        };
      }
      return bill;
    }));
  };

  const handleAllocationChange = (billId: string, amount: number) => {
    setBills(bills.map(bill => {
      if (bill.id === billId) {
        const diff = amount - bill.allocatedAmount;
        return {
          ...bill,
          allocatedAmount: Math.min(amount, bill.originalAmount),
          remainingAmount: Math.max(0, bill.remainingAmount + diff),
        };
      }
      return bill;
    }));
    
    const currentTotalAllocated = bills.reduce((sum, b) => 
      b.id === billId ? sum + amount : sum + b.allocatedAmount, 0
    );
    setUnallocatedAmount(transaction.amount - currentTotalAllocated);
  };

  const handleSave = () => {
    const updated: Transaction = {
      ...transaction,
      voucherType,
      predictedParty,
      predictedType,
      isAdvance,
      isOnAccount,
      tdsAmount: showTds ? tdsAmount : undefined,
      destinationAccount: voucherType === 'Contra/Transfer' ? destinationAccount : undefined,
      allocatedBills: bills.filter(b => b.isSelected),
      status: unallocatedAmount <= 0 && bills.some(b => b.isSelected) ? 'Ready' : 'Allocated',
    };
    onUpdateTransaction(updated);
    navigate(`/transactions/${transaction.accountId}`);
  };

  const totalAllocated = bills.reduce((sum, bill) => sum + bill.allocatedAmount, 0);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(`/transactions/${transaction.accountId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transaction Details</h1>
          <p className="text-gray-600 mt-1">{transaction.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Transaction Info Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Date</label>
                <p className="text-lg font-semibold text-gray-900">{transaction.date}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Amount</label>
                <p className={`text-lg font-semibold ${transaction.crDr === 'Cr' ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{transaction.amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })} {transaction.crDr}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
              <p className="text-gray-900">{transaction.description}</p>
            </div>

            {/* AI Prediction Panel */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-900">Suggested by AI</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-purple-700 mb-1">Party / Vendor</label>
                  <select
                    value={predictedParty}
                    onChange={(e) => setPredictedParty(e.target.value)}
                    className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                  >
                    <option value={predictedParty}>{predictedParty}</option>
                    <option value="New Party...">+ Add New Party</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-purple-700 mb-1">Transaction Type</label>
                  <select
                    value={predictedType}
                    onChange={(e) => setPredictedType(e.target.value)}
                    className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
                  >
                    <option value={predictedType}>{predictedType}</option>
                    <option value="Payment">Payment</option>
                    <option value="Receipt">Receipt</option>
                    <option value="Bank Charges">Bank Charges</option>
                    <option value="Interest Income">Interest Income</option>
                    <option value="IT Expenses">IT Expenses</option>
                    <option value="Tax Payment">Tax Payment</option>
                  </select>
                </div>
              </div>
              
              <p className="text-xs text-purple-600 mt-3 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                AI predictions are editable - you can change them above
              </p>
            </div>

            {/* Voucher Type Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Voucher Type</label>
              <div className="flex gap-3">
                {(['Payment', 'Receipt', 'Contra/Transfer', 'Custom'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setVoucherType(type)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      voucherType === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Cases Section */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Special Cases</h3>
              
              <div className="space-y-4">
                {/* Advance / On Account Toggle */}
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAdvance}
                      onChange={(e) => {
                        setIsAdvance(e.target.checked);
                        if (e.target.checked) setIsOnAccount(false);
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Advance Payment</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isOnAccount}
                      onChange={(e) => {
                        setIsOnAccount(e.target.checked);
                        if (e.target.checked) setIsAdvance(false);
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">On Account</span>
                  </label>
                </div>

                {(isAdvance || isOnAccount) && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      {isAdvance 
                        ? 'This payment is made in advance before receiving goods/services. Reference PO or agreement details.'
                        : 'This receipt is not linked to a specific invoice and will be adjusted later.'}
                    </p>
                    {isAdvance && (
                      <input
                        type="text"
                        placeholder="Reference PO Number..."
                        className="mt-3 w-full px-3 py-2 border border-yellow-300 rounded-lg text-sm focus:ring-2 focus:ring-yellow-500"
                      />
                    )}
                  </div>
                )}

                {/* TDS Input */}
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showTds}
                      onChange={(e) => setShowTds(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Apply TDS</span>
                  </label>
                  
                  {showTds && (
                    <input
                      type="number"
                      value={tdsAmount}
                      onChange={(e) => setTdsAmount(Number(e.target.value))}
                      placeholder="TDS Amount"
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 w-40"
                    />
                  )}
                </div>

                {/* Contra/Transfer Destination */}
                {voucherType === 'Contra/Transfer' && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <label className="block text-sm font-medium text-blue-900 mb-2">
                      Destination Account
                    </label>
                    <select
                      value={destinationAccount}
                      onChange={(e) => setDestinationAccount(e.target.value)}
                      className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="">Select destination account...</option>
                      <option value="ICICI Bank - Savings Account">ICICI Bank - Savings Account</option>
                      <option value="Cash in Hand">Cash in Hand</option>
                      <option value="HDFC Bank - Current Account">HDFC Bank - Current Account</option>
                    </select>
                    <p className="text-xs text-blue-600 mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Matching can be completed later - no requirement for opposite transaction to exist first
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Bill Allocation */}
        <div className="col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              Bill Allocation
              <span className="text-xs font-normal text-gray-500">(Scrollable)</span>
            </h3>

            <div className="space-y-3 max-h-96 overflow-y-auto mb-4 pr-2">
              {bills.map((bill) => (
                <div
                  key={bill.id}
                  className={`border rounded-lg p-3 transition-colors ${
                    bill.isSelected ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="checkbox"
                      checked={bill.isSelected}
                      onChange={() => handleBillToggle(bill.id)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{bill.billNumber}</p>
                      <p className="text-xs text-gray-500">{bill.billDate}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      ₹{bill.originalAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  
                  {bill.isSelected && (
                    <div className="ml-6 mt-2">
                      <label className="block text-xs text-gray-600 mb-1">Allocate Amount</label>
                      <input
                        type="number"
                        value={bill.allocatedAmount}
                        onChange={(e) => handleAllocationChange(bill.id, Number(e.target.value))}
                        max={bill.remainingAmount}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Remaining: ₹{Math.max(0, bill.remainingAmount - bill.allocatedAmount).toLocaleString('en-IN')}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Allocated:</span>
                <span className="font-medium text-gray-900">₹{totalAllocated.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Unallocated:</span>
                <span className={`font-medium ${unallocatedAmount > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                  ₹{unallocatedAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-200 pt-4 mt-4 space-y-3">
              <button
                onClick={handleSave}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Save Transaction
              </button>
              <button
                onClick={() => navigate(`/transactions/${transaction.accountId}`)}
                className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled
                className="w-full bg-gray-50 text-gray-400 py-3 rounded-lg font-medium cursor-not-allowed border border-gray-200"
                title="Integration with Tally requires backend setup"
              >
                View in Tally
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
