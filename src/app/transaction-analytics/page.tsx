"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronDown, Menu } from "lucide-react";
import StatusIcon from "@/components/status-icon";
import FiltersBar from "@/components/filters/filters-bar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';


const mockTransactions = [
  { id: "T0001", date: "2025-09-17 02:41 PM", user: "Nimal Perera", merchant: "Sampath Stores", type: "Inbound", amount: 100, currency: "Kasi", status: "Completed", wallet: "Mobile" },
  { id: "T0002", date: "2025-09-17 02:59 PM", user: "Sunil Fernando", merchant: "Lanka Traders", type: "Outbound", amount: 80, currency: "Kasi", status: "Failed", wallet: "Wallet" },
  { id: "T0003", date: "2025-09-18 10:59 AM", user: "Kumari Silva", merchant: "Thilak Enterprices", type: "Inbound", amount: 320, currency: "Kasi", status: "Pending", wallet: "Mobile" },
  { id: "T0004", date: "2025-09-19 02:41 PM", user: "Nimal Perera", merchant: "Sampath Stores", type: "Outbound", amount: 20, currency: "Kasi", status: "Flagged", wallet: "Wallet" },
  { id: "T0005", date: "2025-09-20 02:59 PM", user: "Sunil Fernando", merchant: "Lanka Traders", type: "Inbound", amount: 210, currency: "Kasi", status: "Pending", wallet: "Mobile" },
  { id: "T0006", date: "2025-09-21 11:30 AM", user: "Anjali Dissanayake", merchant: "City Mart", type: "Outbound", amount: 150, currency: "Kasi", status: "Completed", wallet: "Wallet" },
  { id: "T0007", date: "2025-09-21 03:15 PM", user: "Rohan Jayawardena", merchant: "Tech Hub", type: "Inbound", amount: 450, currency: "Kasi", status: "Completed", wallet: "Mobile" },
  { id: "T0008", date: "2025-09-22 09:20 AM", user: "Sanjaya Perera", merchant: "Food Palace", type: "Outbound", amount: 75, currency: "Kasi", status: "Completed", wallet: "Mobile" },
  { id: "T0009", date: "2025-09-22 01:45 PM", user: "Lakshmi Fernando", merchant: "Fashion Zone", type: "Inbound", amount: 280, currency: "Kasi", status: "Pending", wallet: "Wallet" },
  { id: "T0010", date: "2025-09-23 10:10 AM", user: "Dinesh Kumar", merchant: "Electronics Plus", type: "Outbound", amount: 520, currency: "Kasi", status: "Failed", wallet: "Mobile" },
];

type FilterDropdownProps = {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
};

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  label,
  options,
  value,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const displayLabel = value || label;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {displayLabel}
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-20">
            <div className="py-1">
              <button
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                  !value ? "bg-gray-100" : ""
                }`}
              >
                All
              </button>
              {options.map((option: string) => (
                <button
                  key={option}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    value === option ? "bg-gray-100" : ""
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default function TransactionAnalytics() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [walletFilter, setWalletFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [dateFilterSelected, setDateFilterSelected] = useState("");
  const [dateFilterType, setDateFilterType] = useState("");
  const [dateFilterLabel, setDateFilterLabel] = useState("");
  const [lastRange, setLastRange] = useState("Last 30 days");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const filteredTransactions = useMemo(() => {
    
    const parseTransactionDate = (d: string) => {
      
      const datePart = d.split(" ")[0];
      return new Date(datePart + "T00:00:00");
    };

    
    let rangeStart: Date | null = null;
    let rangeEnd: Date | null = null;
    const today = new Date();
    const startOfDay = (dt: Date) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());

    if (dateFilterType === "Today") {
      rangeStart = startOfDay(today);
      rangeEnd = startOfDay(today);
    } else if (dateFilterType === "Last 7 days") {
      rangeEnd = startOfDay(today);
      rangeStart = new Date(rangeEnd);
      rangeStart.setDate(rangeEnd.getDate() - 6);
    } else if (dateFilterType === "Last 30 days") {
      rangeEnd = startOfDay(today);
      rangeStart = new Date(rangeEnd);
      rangeStart.setDate(rangeEnd.getDate() - 29);
    } else if (dateFilterType === "Custom") {
      if (customStart) rangeStart = startOfDay(new Date(customStart));
      if (customEnd) rangeEnd = startOfDay(new Date(customEnd));
    }

    return mockTransactions.filter((transaction) => {
      const matchesSearch =
        transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.merchant
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesWallet =
        !walletFilter || transaction.wallet === walletFilter;
      const matchesStatus =
        !statusFilter || transaction.status === statusFilter;
      const matchesType = !typeFilter || transaction.type === typeFilter;

      // Date matching
      let matchesDate = true;
      if (rangeStart || rangeEnd) {
        const txDate = parseTransactionDate(transaction.date);
        if (rangeStart && txDate < rangeStart) matchesDate = false;
        if (rangeEnd && txDate > rangeEnd) matchesDate = false;
      }

      return matchesSearch && matchesWallet && matchesStatus && matchesType && matchesDate;
    });
  }, [searchQuery, walletFilter, statusFilter, typeFilter, dateFilterType, customStart, customEnd]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Export helpers
  const exportToCSV = (rows: typeof mockTransactions) => {
    const headers = ["Transaction ID", "Date", "User", "Merchant", "Type", "Amount", "Currency", "Status", "Wallet"];
    const csv = [headers.join(",")].concat(
      rows.map(r => [r.id, r.date, r.user, r.merchant, r.type, r.amount, r.currency, r.status, r.wallet].map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(","))
    ).join("\n");

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToPDF = (rows: typeof mockTransactions) => {
   
    const html = `
      <html>
        <head>
          <title>Transactions</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif }
            th, td { border: 1px solid #ddd; padding: 8px; }
            th { background: #484848; color: white; }
          </style>
        </head>
        <body>
          <h2>Transactions</h2>
          <table>
            <thead>
              <tr>${["Transaction ID","Date","User","Merchant","Type","Amount","Currency","Status","Wallet"].map(h=>`<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map(r=>`<tr>${[r.id,r.date,r.user,r.merchant,r.type,r.amount + ' ' + r.currency,r.status,r.wallet].map(c=>`<td>${String(c)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `;

    const w = window.open('', '_blank');
    if (w) {
      w.document.write(html);
      w.document.close();
      
      setTimeout(() => w.print(), 300);
    } else {
      alert('Unable to open print window.');
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "Completed":
        return "text-green-600";
      case "Failed":
        return "text-red-600";
      case "Pending":
      case "Flagged":
        return "text-orange-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string): string => {
    switch (status) {
      case "Completed":
      case "Failed":
        return "●";
      case "Pending":
      case "Flagged":
        return "▲";
      default:
        return "●";
    }
  };

// Data for the area chart
const trendData = [
  { date: '2025-08-01', transactions: 4000 },
  { date: '2025-08-02', transactions: 4200 },
  { date: '2025-08-03', transactions: 5100 },
  { date: '2025-08-04', transactions: 4400 },
  { date: '2025-08-05', transactions: 5200 },
  { date: '2025-08-06', transactions: 4000 },
  { date: '2025-08-07', transactions: 3300 },
];

// Data for the pie chart
const typeData = [
  { name: 'Inbound', value: 43, color: '#FDB441' },
  { name: 'Outbound', value: 57, color: '#1E1B4B' },
];

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' });
};

  return (
    <SidebarProvider>
  <div className="flex h-screen w-full overflow-x-hidden" style={{ background: "#FCF9EF" }}>
        {/* Mobile overlay to close sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <AppSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

  {/* Main Content */}
  <div className="flex-1 overflow-auto min-w-0">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-800">
                    Transaction Analytics
                  </h1>
                  <p className="text-sm text-gray-500">
                    Monitor merchant accounts, user activity, and transaction
                    performance
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium">AW</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">
                    Anne Watson
                  </p>
                </div>
              </div>
            </div>
          </div>

              <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Transaction Trends Chart */}
          <div className="lg:col-span-2 bg-white rounded-2x1 shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-6">Transaction Trends</h2>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FDB441" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#FDB441" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={formatDate}
                  stroke="#9ca3af"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#9ca3af"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => value.toLocaleString()}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  labelFormatter={formatDate}
                />
                <Area 
                  type="monotone" 
                  dataKey="transactions" 
                  stroke="#FDB441" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorTransactions)" 
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#1E1B4B]"></div>
                <span className="text-sm text-gray-600">Transactions/Day</span>
              </div>
            </div>
          </div>

          {/* Transaction Types Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-6">Transaction Types</h2>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={0}
                  outerRadius={120}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                  formatter={(value) => `${value}%`}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 mt-4">
              {typeData.map((entry, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: entry.color }}
                    ></div>
                    <span className="text-sm text-gray-700 font-medium">{entry.name}</span>
                  </div>
                  <span className="text-sm text-gray-600">({entry.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

          {/* Search + Filters */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Transactions
              </h2>
              <div className="flex items-center gap-2">
                <FilterDropdown
                    label={lastRange}
                    options={["Today", "Last 7 days", "Last 30 days", "Custom"]}
                    value={lastRange}
                    onChange={(v) => {
                      const val = v; // allow empty/All to pass through
                      setLastRange(val || "");
                      setDateFilterType(val || "");
                      setDateFilterLabel(val || "");
                      if (val !== 'Custom') {
                        setCustomStart('');
                        setCustomEnd('');
                      }
                    }}
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <FiltersBar
                search={{ value: searchQuery, onChange: setSearchQuery, placeholder: 'Search by Transaction ID, User or Merchant' }}
                topDate={{ value: lastRange, options: ["Today", "Last 7 days", "Last 30 days", "Custom"], onChange: (v) => { const val = v; setLastRange(val); setDateFilterType(val); setDateFilterLabel(val); if (val !== 'Custom') { setCustomStart(''); setCustomEnd(''); } } }}
                dateRange={{ value: customStart && customEnd ? `${customStart}|${customEnd}` : '', onChange: (v) => { const [s, e] = v.split('|'); setCustomStart(s || ''); setCustomEnd(e || ''); }, onClear: () => { setCustomStart(''); setCustomEnd(''); } }}
                dropdowns={[
                  { key: 'wallet', label: 'Wallet / Mobile', options: ['Wallet','Mobile'], value: walletFilter, onChange: setWalletFilter },
                  { key: 'type', label: 'Type', options: ['Inbound','Outbound'], value: typeFilter, onChange: setTypeFilter },
                  { key: 'status', label: 'Status', options: ['Completed','Failed','Pending','Flagged'], value: statusFilter, onChange: setStatusFilter }
                ]}
              />
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-visible min-h-[520px]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ background: "#484848" }}>
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Transaction ID
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Date
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        User
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Merchant
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Type
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Amount
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Status
                      </th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedTransactions.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="px-6 py-8 text-center text-sm text-gray-500">No results found</td>
                      </tr>
                    ) : (
                      paginatedTransactions.map((transaction, index) => (
                        <tr
                          key={transaction.id}
                          className={
                            index % 2 === 0 ? "bg-white" : "bg-gray-50"
                          }
                        >
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {transaction.id}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {transaction.date}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {transaction.user}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {transaction.merchant}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {transaction.type}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-700">
                            {transaction.amount} {transaction.currency}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`flex items-center gap-2 text-sm font-medium ${getStatusColor(transaction.status)}`}>
                              <StatusIcon status={transaction.status} />
                              {transaction.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-6 py-6 border-t border-gray-200">
                <div className="relative flex items-center gap-4">
                    <button onClick={() => setShowExportMenu(!showExportMenu)} className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800">
                      Export Data
                    </button>
                    {/* Add Merchant button moved to Merchant Management page */}
                    {showExportMenu && (
                      <div className="absolute left-full top-0 ml-2 flex items-center gap-2 bg-white border border-gray-200 rounded shadow z-30 p-1">
                        <button
                          onClick={() => {
                            setShowExportMenu(false);
                            exportToCSV(filteredTransactions);
                          }}
                          className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                        >
                          Export CSV
                        </button>
                        <button
                          onClick={() => {
                            setShowExportMenu(false);
                            exportToPDF(filteredTransactions);
                          }}
                          className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                        >
                          Export PDF
                        </button>
                      </div>
                    )}
                  
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                      className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      «
                    </button>
                    <button
                      onClick={() =>
                        setCurrentPage(Math.max(1, currentPage - 1))
                      }
                      disabled={currentPage === 1}
                      className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ‹
                    </button>
                    <button
                      onClick={() =>
                        setCurrentPage(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ›
                    </button>
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      »
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
