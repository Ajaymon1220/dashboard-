import React, { useState } from 'react';
import { X, Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { BankAccount } from '../data/mockData';

interface UploadStatementModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAccount?: BankAccount;
  accounts: BankAccount[];
  onUpload: (accountId: string, file: File) => void;
}

export const UploadStatementModal: React.FC<UploadStatementModalProps> = ({
  isOpen,
  onClose,
  selectedAccount,
  accounts,
  onUpload,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(
    selectedAccount?.id || ''
  );
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileSelect = (selectedFile: File) => {
    const validTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/pdf'];
    
    if (!validTypes.includes(selectedFile.type) && !selectedFile.name.match(/\.(csv|xlsx|xls|pdf)$/i)) {
      setError('Invalid file format. Please upload CSV, XLSX, XLS, or PDF files.');
      return;
    }
    
    setError(null);
    setFile(selectedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleUpload = () => {
    if (!selectedAccountId || !file) return;
    
    setIsProcessing(true);
    setStep(3);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      onUpload(selectedAccountId, file);
    }, 2000);
  };

  const resetModal = () => {
    setStep(1);
    setFile(null);
    setError(null);
    setIsProcessing(false);
    setSelectedAccountId(selectedAccount?.id || '');
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const selectedAccountData = accounts.find(a => a.id === selectedAccountId);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Upload Bank Statement</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="text-sm font-medium">Confirm Account</span>
          </div>
          <div className="w-12 h-px bg-gray-300"></div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="text-sm font-medium">Upload File</span>
          </div>
          <div className="w-12 h-px bg-gray-300"></div>
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
              3
            </div>
            <span className="text-sm font-medium">Processing</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Select Bank Account
              </label>
              <select
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose an account...</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.ledgerName} ({account.type})
                  </option>
                ))}
              </select>
              {selectedAccountData && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Mapped Bank:</span>
                      <p className="font-medium text-gray-900">{selectedAccountData.mappedBank}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Current Balance:</span>
                      <p className="font-medium text-gray-900">₹{selectedAccountData.balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
                    </div>
                  </div>
                </div>
              )}
              <button
                onClick={() => setStep(2)}
                disabled={!selectedAccountId}
                className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Continue to Upload
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                  dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-700 mb-2">
                  Drag & drop your bank statement here
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Supports CSV, XLSX, XLS, and PDF formats
                </p>
                <label className="inline-block">
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls,.pdf"
                    onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    className="hidden"
                  />
                  <span className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 cursor-pointer transition-colors">
                    Browse Files
                  </span>
                </label>
              </div>

              {file && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                  <FileText className="w-6 h-6 text-green-600" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-600">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                  <button onClick={() => setFile(null)} className="text-red-500 hover:text-red-700">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <p className="text-red-700">{error}</p>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900 flex items-center gap-2">
                      ✓ Deduplicated
                      <span className="group relative cursor-help">
                        <span className="text-xs text-gray-500 underline decoration-dotted">?</span>
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          Overlapping transactions are automatically detected and skipped during import
                        </span>
                      </span>
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Our system automatically identifies and skips duplicate entries to prevent double-counting.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleUpload}
                  disabled={!file || !!error}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Upload & Process
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-12">
              {isProcessing ? (
                <>
                  <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-lg font-medium text-gray-900">Processing your statement...</p>
                  <p className="text-gray-600 mt-2">Analyzing transactions and detecting duplicates</p>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-lg font-medium text-gray-900">Upload Successful!</p>
                  <p className="text-gray-600 mt-2">Transactions have been imported and are ready for review</p>
                  <button
                    onClick={handleClose}
                    className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Transactions
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
