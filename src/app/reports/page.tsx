"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronDown, Menu } from "lucide-react";
import StatusIcon from "@/components/status-icon";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const mockReports = [
  { id: "T0001", date: "2025-09-17 01:30 PM", user: "Sunil Fernando", merchant: "Lanka Traders", type: "Outbound", amount: 80, currency: "Kasi", status: "Completed", reason: "-" },
  { id: "T0002", date: "2025-09-18 11:00 AM", user: "Amal Wijesinghe", merchant: "Kumari Retail", type: "Outbound", amount: 110, currency: "Kasi", status: "Failed", reason: "Network error" },
  { id: "T0003", date: "2025-09-18 01:30 PM", user: "Priya Ranasinghe", merchant: "Perera Stores", type: "Inbound", amount: 55, currency: "Kasi", status: "Flagged", reason: "Multiple attempts" },
  { id: "T0004", date: "2025-09-19 07:30 PM", user: "Kusai Mendis", merchant: "Silva Mart", type: "Inbound", amount: 140, currency: "Kasi", status: "Pending", reason: "Awaiting merchant confirm" },
  { id: "T0005", date: "2025-09-20 01:30 PM", user: "Anusha Perera", merchant: "Jayasinghe Stores", type: "Outbound", amount: 120, currency: "Kasi", status: "Flagged", reason: "Unusual IP address" },
  { id: "T0006", date: "2025-09-20 03:15 PM", user: "Chaminda Silva", merchant: "Tech Solutions", type: "Outbound", amount: 200, currency: "Kasi", status: "Completed", reason: "-" },
  { id: "T0007", date: "2025-09-21 09:45 AM", user: "Dilani Fernando", merchant: "Fashion Hub", type: "Inbound", amount: 95, currency: "Kasi", status: "Failed", reason: "Payment declined" },
  { id: "T0008", date: "2025-09-21 02:20 PM", user: "Rajitha Kumar", merchant: "Food Court", type: "Outbound", amount: 175, currency: "Kasi", status: "Completed", reason: "-" },
  { id: "T0009", date: "2025-09-22 10:30 AM", user: "Nethmi Dias", merchant: "Book Store", type: "Inbound", amount: 65, currency: "Kasi", status: "Pending", reason: "Verification pending" },
  { id: "T0010", date: "2025-09-22 04:50 PM", user: "Saman Perera", merchant: "Electronics World", type: "Outbound", amount: 300, currency: "Kasi", status: "Completed", reason: "-" },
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

export default function Reports() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const filteredReports = useMemo(() => {
    return mockReports.filter((report) => {
      const matchesSearch =
        report.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.amount.toString().includes(searchQuery);

      const matchesStatus = !statusFilter || report.status === statusFilter;
      const matchesType = !typeFilter || report.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [searchQuery, statusFilter, typeFilter]);

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const exportToCSV = (rows: typeof mockReports) => {
    const headers = ["Transaction ID", "Date", "User", "Merchant", "Type", "Amount", "Currency", "Status", "Reason"];
    const csv = [headers.join(",")].concat(
      rows.map(r => [r.id, r.date, r.user, r.merchant, r.type, r.amount, r.currency, r.status, r.reason].map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(","))
    ).join("\n");

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reports.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToPDF = (rows: typeof mockReports) => {
    const html = `
      <html>
        <head>
          <title>Reports</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 11px; }
            th, td { border: 1px solid #ddd; padding: 6px; }
            th { background: #484848; color: white; }
          </style>
        </head>
        <body>
          <h2>Transaction Reports</h2>
          <table>
            <thead>
              <tr>${["Transaction ID","Date","User","Merchant","Type","Amount","Currency","Status","Reason"].map(h=>`<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map(r=>`<tr>${[r.id,r.date,r.user,r.merchant,r.type,r.amount + ' ' + r.currency,r.status,r.reason].map(c=>`<td>${String(c)}</td>`).join('')}</tr>`).join('')}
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
        return "text-orange-600";
      case "Flagged":
        return "text-orange-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string): string => {
    switch (status) {
      case "Completed":
        return "●";
      case "Failed":
        return "●";
      case "Pending":
      case "Flagged":
        return "▲";
      default:
        return "●";
    }
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-x-hidden" style={{ background: "#FCF9EF" }}>
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <AppSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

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
                    Reports
                  </h1>
                  <p className="text-sm text-gray-500">
                    Generate, filter, and export detailed transaction reports to monitor system activity and ensure transparency
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium">AW</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">Anne Watson</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-6">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col lg:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Transaction ID, User, Merchant or Amount"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <FilterDropdown
                  label="Start Date"
                  options={["Today", "Last 7 days", "Last 30 days", "Custom"]}
                  value={startDateFilter}
                  onChange={setStartDateFilter}
                />
                <FilterDropdown
                  label="End Date"
                  options={["Today", "Last 7 days", "Last 30 days", "Custom"]}
                  value={endDateFilter}
                  onChange={setEndDateFilter}
                />
                <FilterDropdown
                  label="Type"
                  options={["Inbound", "Outbound"]}
                  value={typeFilter}
                  onChange={setTypeFilter}
                />
                <FilterDropdown
                  label="Status"
                  options={["Completed", "Failed", "Pending", "Flagged"]}
                  value={statusFilter}
                  onChange={setStatusFilter}
                />
              </div>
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
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Reason
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedReports.map((report, index) => (
                      <tr
                        key={report.id}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {report.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {report.date}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {report.user}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {report.merchant}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {report.type}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {report.amount} {report.currency}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`flex items-center gap-2 text-sm font-medium ${getStatusColor(report.status)}`}>
                            <StatusIcon status={report.status} />
                            {report.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {report.reason}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-6 py-6 border-t border-gray-200">
                <div className="relative flex items-center gap-4">
                  <button
                    onClick={() => setShowExportMenu(!showExportMenu)}
                    className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800"
                  >
                    Export Data
                  </button>
                  {showExportMenu && (
                    <div className="absolute left-full top-0 ml-2 flex items-center gap-2 bg-white border border-gray-200 rounded shadow z-30 p-1">
                      <button
                        onClick={() => {
                          setShowExportMenu(false);
                          exportToCSV(filteredReports);
                        }}
                        className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => {
                          setShowExportMenu(false);
                          exportToPDF(filteredReports);
                        }}
                        className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                      >
                        Export PDF
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-sm text-gray-600">
                    0 of {filteredReports.length} row(s) selected
                  </span>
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
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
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
      </div>
    </SidebarProvider>
  );
}