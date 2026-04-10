import React, { useState } from 'react';
import { 
  LayoutDashboard, Building2, ArrowUpRight, 
  Users, UserCheck, Building, ChevronDown, 
  Upload, Download, RefreshCw, MoreHorizontal, 
  Eye, Search
} from 'lucide-react';

// --- Mock Data ---
const statsData = [
  { label: "Net balance", value: "₹ 25,00,111.25" },
  { label: "Cash balance", value: "₹ 1,33,950.00" },
  { label: "Bank balance", value: "₹ 27,97,711.25" },
  { label: "Credit card balance", value: "₹ 27,97,711.25" },
];

const ledgerData = [
  { id: 1, ledger: "HDFC Bank Current A/c", sub: "Capital Account", type: "Bank", bank: "HDFC Bank A/c XXXX5610", unreconciled: "—", bal: "28,47,500.75", cr: true, action: "fetch", progress: "1/2" },
  { id: 2, ledger: "ICICI Bank Current A/c", sub: "Sales Account", type: "Bank", bank: "ICICI Bank A/c XXXX2987", unreconciled: "5 transactions", alert: true, bal: "15,20,000.00", cr: true, action: "fetch", progress: "1/2" },
  { id: 3, ledger: "SBI Savings A/c", sub: "Bank OD A/c", type: "Bank", bank: "State Bank of India A/c XXXX8965", unreconciled: "7 transactions", alert: true, bal: "32,10,000.50", cr: false, action: "fetch", progress: "1/2", disabled: true },
  { id: 4, ledger: "HDFC OD Facility", sub: "Purchase Accounts", type: "Bank", bank: "HDFC Bank", unreconciled: "10 transactions", alert: true, bal: "10,00,000.00", cr: false, action: "upload" },
  { id: 5, ledger: "SBI Cash Credit A/c", sub: "Capital Account", type: "Bank", bank: "State Bank of India A/c XXXX3489", unreconciled: "12 transactions", alert: true, bal: "21,75,000.25", cr: true, action: "fetch", progress: "1/2" },
  { id: 6, ledger: "Cash 1", sub: "Cash-in-Hand", type: "—", bank: "—", unreconciled: "—", bal: "1,25,450.00", cr: true, action: "fetch", progress: "1/2" },
  { id: 7, ledger: "Petty Cash", sub: "Cash-in-Hand", type: "—", bank: "—", unreconciled: "—", bal: "40,00,000.00", cr: true, action: "fetch", progress: "1/2" },
  { id: 8, ledger: "HDFC Credit Card", sub: "Credit Card", type: "Card", bank: "Not Mapped", bankAlert: true, unreconciled: "—", bal: "18,30,000.90", cr: false, action: "upload" },
];

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active }) => (
  <div className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer text-sm transition-colors ${active ? 'bg-indigo-50 text-primary font-semibold' : 'text-text-muted hover:bg-slate-50'}`}>
    <Icon size={20} />
    <span>{label}</span>
  </div>
);

const StatCard = ({ label, value }) => (
  <div className="bg-surface border border-border rounded-lg p-4 flex flex-col justify-between h-24">
    <span className="text-text-muted text-sm">{label}</span>
    <span className="text-text-main text-2xl font-semibold">{value}</span>
  </div>
);

const ActionButton = ({ type, progress, disabled }) => {
  if (type === 'fetch') {
    return (
      <div className="flex items-center gap-2">
        <button className={`flex items-center gap-2 px-3 py-1.5 rounded border border-indigo-200 text-primary text-xs font-medium hover:bg-indigo-50 ${disabled ? 'opacity-50 cursor-not-allowed bg-slate-50 border-slate-200' : ''}`}>
          <RefreshCw size={14} /> Fetch <span className="bg-indigo-100 px-1.5 rounded text-[10px]">{progress}</span>
        </button>
        <button className="p-1 hover:bg-slate-100 rounded"><MoreHorizontal size={16} className="text-text-muted" /></button>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded border border-indigo-200 text-primary text-xs font-medium hover:bg-indigo-50">
        <Upload size={14} /> Upload
      </button>
      <button className="p-1 hover:bg-slate-100 rounded"><MoreHorizontal size={16} className="text-text-muted" /></button>
    </div>
  );
};

// --- Main Layout ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Banking');

  return (
    <div className="flex h-screen bg-background font-sans text-sm">
      
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border flex flex-col">
        <div className="p-6 flex items-center gap-2 font-bold text-xl text-text-main">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white">A</span>
          </div>
          AI Accountant
        </div>

        <nav className="flex-1 mt-4 space-y-1">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem icon={Building2} label="Banking" active />
          <SidebarItem icon={ArrowUpRight} label="Accounts Payable" />
          <SidebarItem icon={Users} label="Vendors" />
          <SidebarItem icon={UserCheck} label="Customers" />
          <SidebarItem icon={ArrowUpRight} label="Accounts Receivable" />
          <SidebarItem icon={Building} label="Company Management" />
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs">SB</div>
            <div className="flex-1">
              <p className="text-text-main font-medium truncate">sandeep.balaji...</p>
              <ChevronDown size={14} className="text-text-muted" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-semibold text-text-main">Banking</h1>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-md text-text-muted hover:bg-slate-50 bg-white">
              <Eye size={16} /> Statement Logs
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-md text-text-muted hover:bg-slate-50 bg-white">
              <Upload size={16} /> Upload Statement
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md shadow-sm hover:bg-indigo-700">
              <Download size={16} /> Smart fetch
            </button>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat, i) => (
            <StatCard key={i} label={stat.label} value={stat.value} />
          ))}
        </div>

        {/* Table */}
        <div className="bg-surface rounded-lg border border-border shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-slate-50 text-text-muted uppercase text-xs">
                <th className="p-4 font-medium">Sr. No.</th>
                <th className="p-4 font-medium">Ledger</th>
                <th className="p-4 font-medium">Account Type</th>
                <th className="p-4 font-medium">Bank</th>
                <th className="p-4 font-medium">Unreconciled</th>
                <th className="p-4 font-medium">Ledger Balance</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ledgerData.map((row) => (
                <tr key={row.id} className="border-b border-border hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-text-muted">{row.id}</td>
                  <td className="p-4">
                    <div className="font-medium text-text-main">{row.ledger}</div>
                    <div className="text-xs text-text-muted">{row.sub}</div>
                  </td>
                  <td className="p-4 text-text-muted">{row.type}</td>
                  <td className="p-4 text-text-muted">
                    <span className={row.bankAlert ? "text-danger font-medium" : ""}>
                      {row.bank}
                    </span>
                  </td>
                  <td className="p-4">
                    {row.unreconciled === "—" ? (
                      <span className="text-text-muted">—</span>
                    ) : (
                      <span className={row.alert ? "text-danger font-medium" : "text-text-muted"}>
                        {row.unreconciled}
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="text-text-main">₹ {row.bal}</div>
                    <div className={`text-xs ${row.cr ? 'text-text-muted' : 'text-text-muted'}`}>
                      {row.cr ? 'Credit' : 'Debit'}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <ActionButton type={row.action} progress={row.progress} disabled={row.disabled} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Footer Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-border text-text-muted text-xs">
            <div className="flex items-center gap-2">
              <span>Rows per page:</span>
              <select className="border border-border rounded px-2 py-1 bg-white"><option>10</option></select>
            </div>
            <div className="flex items-center gap-4">
              <span>1 - 10 of 100</span>
              <div className="flex gap-1">
                <button className="p-1 border rounded hover:bg-slate-100 disabled:opacity-50" disabled>&lt;</button>
                <button className="p-1 border rounded hover:bg-slate-100">&gt;</button>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
