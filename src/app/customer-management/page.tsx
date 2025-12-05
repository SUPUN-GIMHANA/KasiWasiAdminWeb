"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronDown, Menu } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { mockUsers } from "./mock-users";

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

export default function CustomerManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [customers, setCustomers] = useState(() =>
    mockUsers.slice(0, 10).map((u) => ({
      id: String(u.id).padStart(5, "0"),
      name: `${u.firstName} ${u.lastName}`,
      email: u.email,
      mobile: `${u.phoneCountryCode}${u.phoneNumber}`,
      status: "Active",
      isBlocked: false,
    }))
  );
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.mobile.includes(searchQuery) ||
        customer.id.includes(searchQuery);

      const matchesStatus = !statusFilter || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, customers]);

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedCustomers([]);
      setSelectAll(false);
    } else {
      setSelectedCustomers(paginatedCustomers.map((c) => c.id));
      setSelectAll(true);
    }
  };

  const handleSelectCustomer = (id: string) => {
    if (selectedCustomers.includes(id)) {
      setSelectedCustomers(selectedCustomers.filter((cid) => cid !== id));
      setSelectAll(false);
    } else {
      const newSelected = [...selectedCustomers, id];
      setSelectedCustomers(newSelected);
      if (newSelected.length === paginatedCustomers.length) {
        setSelectAll(true);
      }
    }
  };

  const toggleBlockUser = (id: string) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === id
          ? {
              ...customer,
              isBlocked: !customer.isBlocked,
            }
          : customer
      )
    );
  };

  const exportToCSV = (rows: typeof customers) => {
    const headers = ["User ID", "Name", "Email", "Mobile", "Status", "Blocked"];
    const csv = [headers.join(",")]
      .concat(
        rows.map((r) =>
          [r.id, r.name, r.email, r.mobile, r.status, r.isBlocked ? "Yes" : "No"]
            .map(String)
            .map((s) => '"' + s.replace(/"/g, '""') + '"')
            .join(",")
        )
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToPDF = (rows: typeof customers) => {
    const html = `
      <html>
        <head>
          <title>Customer Management</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
            th, td { border: 1px solid #ddd; padding: 8px; }
            th { background: #484848; color: white; }
          </style>
        </head>
        <body>
          <h2>Customers</h2>
          <table>
            <thead>
              <tr>${["User ID", "Name", "Email", "Mobile", "Status", "Blocked"]
                .map((h) => `<th>${h}</th>`)
                .join("")}</tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) =>
                    `<tr>${[r.id, r.name, r.email, r.mobile, r.status, r.isBlocked ? "Yes" : "No"]
                      .map((c) => `<td>${String(c)}</td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>
    `;

    const w = window.open("", "_blank");
    if (w) {
      w.document.write(html);
      w.document.close();
      setTimeout(() => w.print(), 300);
    } else {
      alert("Unable to open print window.");
    }
  };

  return (
    <SidebarProvider>
      <div
        className="flex h-screen w-full overflow-x-hidden"
        style={{ background: "#FCF9EF" }}
      >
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
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-800">
                    Customer Management
                  </h1>
                  <p className="text-sm text-gray-500">
                    Manage and view all registered users in the system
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

          {/* Main Content */}
          <div className="p-6">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex flex-col lg:flex-row gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by User ID, Name, Mobile or Email"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <FilterDropdown
                  label="Status"
                  options={["Active", "Inactive"]}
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
                        <input
                          type="checkbox"
                          checked={selectAll}
                          onChange={handleSelectAll}
                          className="rounded bg-white accent-black"
                        />
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        User ID
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Name
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Email
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Mobile
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Status
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedCustomers.map((customer, index) => (
                      <tr
                        key={customer.id}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedCustomers.includes(customer.id)}
                            onChange={() => handleSelectCustomer(customer.id)}
                            className="rounded bg-white accent-black"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {customer.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {customer.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {customer.email}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {customer.mobile}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-sm font-medium ${
                              customer.status === "Active"
                                ? "text-green-600"
                                : "text-gray-500"
                            }`}
                          >
                            {customer.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={customer.isBlocked}
                                onChange={() => toggleBlockUser(customer.id)}
                                className="sr-only peer"
                              />
                              <div
                                className={`w-11 h-6 rounded-full peer peer-focus:outline-none relative ${customer.isBlocked ? 'bg-black' : 'bg-gray-300'} after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full`}
                              />
                            </label>
                            <span className={`text-sm font-medium ${customer.isBlocked ? 'text-red-600' : 'text-gray-900'}`}>
                              {customer.isBlocked ? 'Blocked' : 'Unblocked'}
                            </span>
                          </div>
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
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setShowExportMenu(false)}
                      />
                      <div className="absolute left-full top-0 ml-2 flex items-center gap-2 bg-white border border-gray-200 rounded shadow z-30 p-1">
                        <button
                          onClick={() => {
                            setShowExportMenu(false);
                            exportToCSV(filteredCustomers);
                          }}
                          className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                        >
                          Export CSV
                        </button>
                        <button
                          onClick={() => {
                            setShowExportMenu(false);
                            exportToPDF(filteredCustomers);
                          }}
                          className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                        >
                          Export PDF
                        </button>
                      </div>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-sm text-gray-600">
                    {selectedCustomers.length} of {filteredCustomers.length} row(s) selected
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
                          setCurrentPage(
                            Math.min(totalPages, currentPage + 1)
                          )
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