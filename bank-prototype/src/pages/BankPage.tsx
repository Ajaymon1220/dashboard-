import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, CreditCard, Wallet, Upload, Eye, Trash2, Plus } from 'lucide-react';
import { BankAccount } from '../data/mockData';

interface BankPageProps {
  accounts: BankAccount[];
  onUploadClick: (account?: BankAccount) => void;
  onDeleteAccount: (id: string) => void;
}

export const BankPage: React.FC<BankPageProps> = ({
  accounts,
  onUploadClick,
  onDeleteAccount,
}) => {
  const navigate = useNavigate();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Bank':
        return <Building className="w-5 h-5" />;
      case 'Credit Card':
        return <CreditCard className="w-5 h-5" />;
      case 'Cash':
        return <Wallet className="w-5 h-5" />;
      default:
        return <Building className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Bank':
        return 'bg-blue-100 text-blue-700';
      case 'Credit Card':
        return 'bg-purple-100 text-purple-700';
      case 'Cash':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bank Accounts</h1>
          <p className="text-gray-600 mt-1">Manage your bank accounts and upload statements</p>
        </div>
        <button
          onClick={() => onUploadClick()}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Upload className="w-5 h-5" />
          Upload Statement
        </button>
      </div>

      {/* Accounts Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Ledger Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Mapped Bank
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Balance
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Unreconciled
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {accounts.map((account) => (
              <tr
                key={account.id}
                className="hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => navigate(`/transactions/${account.id}`)}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {getTypeIcon(account.type)}
                    </div>
                    <span className="font-medium text-gray-900">{account.ledgerName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(account.type)}`}>
                    {account.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {account.mappedBank}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`font-semibold ${account.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{Math.abs(account.balance).toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-orange-600 font-medium">
                    ₹{account.unreconciled.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onUploadClick(account)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Upload Statement"
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate(`/transactions/${account.id}`)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Transactions"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteAccount(account.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Account Button */}
      <button className="mt-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
        <Plus className="w-5 h-5" />
        Add New Bank Account
      </button>
    </div>
  );
};
