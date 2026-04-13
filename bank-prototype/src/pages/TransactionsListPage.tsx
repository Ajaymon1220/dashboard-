import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit, Eye, Filter, Search, Calendar, ChevronDown } from 'lucide-react';
import { Transaction, BillAllocation } from '../data/mockData';

interface TransactionsListPageProps {
  transactions: Transaction[];
  onUpdateTransaction: (transaction: Transaction) => void;
}

export const TransactionsListPage: React.FC<TransactionsListPageProps> = ({
  transactions,
  onUpdateTransaction,
}) => {
  const { accountId } = useParams<{ accountId: string }>();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{ type: string; party: string }>({ type: '', party: '' });

  const accountTransactions = accountId
    ? transactions.filter((t) => t.accountId === accountId)
    : transactions;

  const filteredTransactions = accountTransactions.filter((t) => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.predictedParty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesType = typeFilter === 'all' || t.crDr === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return 'bg-green-100 text-green-700';
      case 'Allocated':
        return 'bg-blue-100 text-blue-700';
      case 'Predicted':
        return 'bg-yellow-100 text-yellow-700';
      case 'Raw Import':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleQuickEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setEditValues({
      type: transaction.predictedType,
      party: transaction.predictedParty,
    });
  };

  const handleSaveEdit = (transaction: Transaction) => {
    const updated: Transaction = {
      ...transaction,
      predictedType: editValues.type,
      predictedParty: editValues.party,
      status: 'Predicted' as const,
    };
    onUpdateTransaction(updated);
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-600 mt-1">
            {accountId ? `Viewing transactions for Account #${accountId}` : 'All transactions'}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by description or party..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 px-4 py-2.5 pr-10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium text-gray-700"
              >
                <option value="all">All Status</option>
                <option value="Raw Import">Raw Import</option>
                <option value="Predicted">Predicted</option>
                <option value="Allocated">Allocated</option>
                <option value="Ready">Ready</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 px-4 py-2.5 pr-10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium text-gray-700"
              >
                <option value="all">All Types</option>
                <option value="Cr">Credit</option>
                <option value="Dr">Debit</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
              <Calendar className="w-4 h-4" />
              Date Range
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Cr/Dr</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Predicted Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Predicted Party</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{transaction.date}</td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-900">{transaction.description}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`font-semibold ${transaction.crDr === 'Cr' ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{transaction.amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                    transaction.crDr === 'Cr' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {transaction.crDr}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {editingId === transaction.id ? (
                    <select
                      value={editValues.type}
                      onChange={(e) => setEditValues({ ...editValues, type: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Payment">Payment</option>
                      <option value="Receipt">Receipt</option>
                      <option value="Bank Charges">Bank Charges</option>
                      <option value="Interest Income">Interest Income</option>
                      <option value="Advance Payment">Advance Payment</option>
                      <option value="Contra/Transfer">Contra/Transfer</option>
                      <option value="IT Expenses">IT Expenses</option>
                      <option value="Tax Payment">Tax Payment</option>
                    </select>
                  ) : (
                    <span className="text-sm text-gray-900">{transaction.predictedType}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === transaction.id ? (
                    <input
                      type="text"
                      value={editValues.party}
                      onChange={(e) => setEditValues({ ...editValues, party: e.target.value })}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 w-48"
                    />
                  ) : (
                    <span className="text-sm text-gray-900">{transaction.predictedParty}</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                    {transaction.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {editingId === transaction.id ? (
                      <>
                        <button
                          onClick={() => handleSaveEdit(transaction)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Save"
                        >
                          ✓
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Cancel"
                        >
                          ✕
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleQuickEdit(transaction)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/transactions/${accountId}/detail/${transaction.id}`)}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No transactions found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};
