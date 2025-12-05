"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronDown, MoreVertical, Menu, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import AddMerchantModal from "./addMerchant";
import DeleteMerchantModal from "./deleteMerchant";

const mockMerchants = [
  { id: "M0001", name: "Cinnamon Lanka", email: "info@cinnamon.lk", status: "Active", totalTransactions: 152, commission: "5%", performance: "High" },
  { id: "M0002", name: "Spice World", email: "contact@spice.com", status: "Pending", totalTransactions: 87, commission: "8%", performance: "Low" },
  { id: "M0003", name: "Herb & Co.", email: "hello@herb.com", status: "Inactive", totalTransactions: 0, commission: "0%", performance: "-" },
  { id: "M0004", name: "Kageels", email: "kageels@food.com", status: "Active", totalTransactions: 98, commission: "7%", performance: "High" },
  { id: "M0005", name: "Keells Super", email: "keells@super.com", status: "Pending", totalTransactions: 152, commission: "5%", performance: "Low" },
];

type FilterDropdownProps = {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
};

const FilterDropdown: React.FC<FilterDropdownProps> = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const displayLabel = value || label;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
      >
        {displayLabel}
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-20">
            <div className="py-1">
              <button
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${!value ? "bg-gray-100" : ""}`}
              >
                All
              </button>
              {options.map((option) => (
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

export default function MerchantManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [idFilter, setIdFilter] = useState("");
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [openAddMerchant, setOpenAddMerchant] = useState(false);
  const [openDeleteMerchant, setOpenDeleteMerchant] = useState(false);
  const [merchants, setMerchants] = useState(mockMerchants);

  const filteredMerchants = useMemo(() => {
    return merchants.filter((merchant) => {
      const matchesSearch =
        merchant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        merchant.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = !statusFilter || merchant.status === statusFilter;
      const matchesId = !idFilter || merchant.id === idFilter;
      return matchesSearch && matchesStatus && matchesId;
    });
  }, [searchQuery, statusFilter, idFilter, merchants]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "text-green-600";
      case "Pending":
        return "text-orange-600";
      case "Inactive":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  // Status icon matching dashboard style
  const StatusIcon: React.FC<{ status: string }> = ({ status }) => {
    if (status === "Active") {
      return (
        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-3 h-3 text-green-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    }
    if (status === "Inactive") {
      return (
        <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
          <svg className="w-3 h-3 text-red-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    }
    if (status === "Pending") {
      return (
        <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
          <svg className="w-3 h-3 text-orange-600" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 3V6L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      );
    }
    return null;
  };

  
  const exportToCSV = (rows: typeof merchants) => {
    const headers = ["Merchant ID","Name","Email","Status","Total Transactions","Commission","Performance"];
    const csv = [headers.join(",")].concat(
      rows.map(r => [r.id,r.name,r.email,r.status,String(r.totalTransactions),r.commission,r.performance].map(s=>'"'+String(s).replace(/"/g,'""')+'"').join(","))
    ).join("\n");

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'merchants.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToPDF = (rows: typeof merchants) => {
    const html = `
      <html>
        <head>
          <title>Merchants</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif }
            th, td { border: 1px solid #ddd; padding: 8px; }
            th { background: #484848; color: white; }
          </style>
        </head>
        <body>
          <h2>Merchants</h2>
          <table>
            <thead>
              <tr>${["Merchant ID","Name","Email","Status","Total Transactions","Commission","Performance"].map(h=>`<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map(r=>`<tr>${[r.id,r.name,r.email,r.status,r.totalTransactions,r.commission,r.performance].map(c=>`<td>${String(c)}</td>`).join('')}</tr>`).join('')}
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

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-x-hidden" style={{ background: "#FCF9EF" }}>
        {/* Mobile overlay */}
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
                  <h1 className="text-2xl font-semibold text-gray-800">Merchant Management</h1>
                  <p className="text-sm text-gray-500">
                    Monitor merchant accounts, integration status, and performance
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

          {/* Filters */}
          <div className="p-6">
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col lg:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Name or Email"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <FilterDropdown
                  label="Merchant ID"
                  options={mockMerchants.map((m) => m.id)}
                  value={idFilter}
                  onChange={setIdFilter}
                />
                <FilterDropdown
                  label="Status"
                  options={["Active", "Pending", "Inactive"]}
                  value={statusFilter}
                  onChange={setStatusFilter}
                />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-visible min-h-[440px]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ background: "#484848" }}>
                    <tr>
                      {[
                        "Merchant ID",
                        "Name",
                        "Email",
                        "Status",
                        "Total Transactions",
                        "Commission",
                        "Performance",
                        "Transactions",
                      ].map((header) => (
                        <th
                          key={header}
                          className="text-left px-6 py-4 text-sm font-medium text-white"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMerchants.map((merchant, index) => (
                      <tr
                        key={merchant.id}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-6 py-4 text-sm text-gray-700">{merchant.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{merchant.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{merchant.email}</td>
                        <td className="px-6 py-4 text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <StatusIcon status={merchant.status} />
                            <span className={`${getStatusColor(merchant.status)}`}>{merchant.status}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {merchant.totalTransactions}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">{merchant.commission}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{merchant.performance}</td>
                        <td className="px-6 py-4">
                          <Link href={`/merchant-management/${merchant.id}/transactions`} aria-label={`View all transactions for ${merchant.name}`} className="flex items-center gap-2 text-sm text-[#FAA51F] hover:opacity-90">
                            <span className="text-sm font-medium">View all</span>
                            <ArrowUpRight className="w-4 h-4" style={{ color: '#FAA51F' }} />
                          </Link>
                        </td>
                      </tr>
                    ))}
    </tbody>
  </table>
</div>

{/* Export and Add Merchant Buttons Section */}
<div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
  <div className="flex items-center gap-4">
    {/* Export Button with Dropdown */}
    <div className="relative">
      <button
        onClick={() => setShowExportOptions(!showExportOptions)}
        className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 flex items-center gap-2"
      >
        Export Data
        <ChevronDown className="w-4 h-4" />
      </button>

      {showExportOptions && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setShowExportOptions(false)} 
          />
          <div className="absolute left-full top-0 ml-2 flex items-center gap-2 bg-white border border-gray-200 rounded-lg shadow-lg z-20 p-1">
            <button
              onClick={() => {
                exportToCSV(filteredMerchants);
                setShowExportOptions(false);
              }}
              className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded whitespace-nowrap"
            >
              Export CSV
            </button>
            <button
              onClick={() => {
                exportToPDF(filteredMerchants);
                setShowExportOptions(false);
              }}
              className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded whitespace-nowrap"
            >
              Export PDF
            </button>
          </div>
        </>
      )}
    </div>

    {/* Add Merchant Button */}
    <div className="flex items-center gap-2">
      <button
        onClick={() => setOpenAddMerchant(true)}
        className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800"
      >
        Add Merchant
      </button>

      {/* Delete Merchant Button (matches Add style) */}
      <button
        onClick={() => setOpenDeleteMerchant(true)}
        className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800"
      >
        Delete Merchant
      </button>
    </div>
  </div>

  <span className="text-sm text-gray-600">
    {filteredMerchants.length} merchants found
  </span>
</div>
            </div>
          </div>
        </div>
      </div>
      <AddMerchantModal
        open={openAddMerchant}
        onClose={() => setOpenAddMerchant(false)}
        onSave={(m) => {
          setMerchants(prev => [m, ...prev]);
          setOpenAddMerchant(false);
        }}
      />
      <DeleteMerchantModal
        open={openDeleteMerchant}
        onClose={() => setOpenDeleteMerchant(false)}
        existingIds={merchants.map(m => m.id)}
        onDelete={(id) => {
          setMerchants(prev => prev.filter(m => m.id !== id));
          setOpenDeleteMerchant(false);
        }}
      />
    </SidebarProvider>
  );
}
