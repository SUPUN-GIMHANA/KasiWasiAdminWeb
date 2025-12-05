"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Search, ChevronDown, Menu, Calendar ,X } from "lucide-react";
import FiltersBar from "@/components/filters/filters-bar";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import Image from "next/image";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7001";

// activity data will be fetched from admin API
const initialActivityFeed: any[] = [];

// Status icon component
const StatusIcon = ({ status }: { status: string }) => {
  if (status === "Successful") {
    return (
      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-green-600" viewBox="0 0 12 12" fill="none">
          <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    );
  }
  if (status === "Unsuccessful") {
    return (
      <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-red-600" viewBox="0 0 12 12" fill="none">
          <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </div>
    );
  }
  if (status === "Pending") {
    return (
      <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
        <svg className="w-3 h-3 text-orange-600" viewBox="0 0 12 12" fill="none">
          <path d="M6 3V6L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </div>
    );
  }
  return null;
};

// Parse a variety of date strings into a Date object. Accepts ISO, "YYYY-MM-DD HH:MM" and "YYYY-MM-DD HH:MM AM/PM" formats.
const parseActivityDate = (dateStr: string): Date | null => {
  if (!dateStr) return null;
  // Try native Date parsing first (handles ISO and common formats)
  const ts = Date.parse(dateStr);
  if (!isNaN(ts)) return new Date(ts);

  // Fallback: handle "YYYY-MM-DD HH:MM [AM/PM]"
  try {
    const parts = dateStr.split(" ");
    const datePart = parts[0]; // YYYY-MM-DD
    const timePart = parts[1] || "00:00"; // HH:MM
    const ampm = (parts[2] || "").toUpperCase();

    const [year, month, day] = datePart.split("-").map(Number);
    let [hour, minute] = timePart.split(":").map(Number);

    if (ampm === "PM" && hour < 12) hour += 12;
    if (ampm === "AM" && hour === 12) hour = 0;

    return new Date(year, month - 1, day, hour || 0, minute || 0);
  } catch (e) {
    return null;
  }
};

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

const StatusFilterDropdown: React.FC<FilterDropdownProps> = ({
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

const DateRangePicker = ({ value, onChange, onClear }: { value: string; onChange: (v: string) => void; onClear: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleApply = () => {
    if (startDate && endDate) {
      onChange(`${startDate}|${endDate}`);
    }
    setIsOpen(false);
  };

  const handleClear = () => {
    setStartDate("");
    setEndDate("");
    onClear();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
      >
        <Calendar className="w-4 h-4" />
        {value ? "Custom Range" : "Date Range"}
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full right-0 mt-1 w-72 bg-white border border-gray-300 rounded-lg shadow-lg z-20 p-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleClear}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                >
                  Clear
                </button>
                <button
                  onClick={handleApply}
                  disabled={!startDate || !endDate}
                  className="flex-1 px-3 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const [customDateRange, setCustomDateRange] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [topDateFilter, setTopDateFilter] = useState("Last 30 days");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [activityFeed, setActivityFeed] = useState<any[]>(initialActivityFeed);
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 7;

  // Calculate metrics from activityFeed
  const transactionCount = activityFeed.length;
  const uniqueUserCount = new Set(activityFeed.map((a: any) => a.merchantId)).size;
  const totalRevenue = activityFeed
    .filter((a: any) => a.status === "Successful" && a.txnAmount)
    .reduce((sum: number, a: any) => sum + (parseFloat(a.txnAmount) || 0), 0);
  const pendingActionsCount = activityFeed.filter((a: any) => a.status === "Pending").length;

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        // Call admin proxy endpoint
        const url = `${API_BASE}/api/v1/admin/transactions/list?page=1&limit=200&sort=1`;
        const token = sessionStorage.getItem("authToken");
        const headers: any = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;
        const res = await fetch(url, { headers });
        if (!res.ok) {
          console.error('Failed to fetch transactions', res.status, res.statusText);
          if (res.status === 401) {
            // token likely invalid or missing: clear and redirect to login
            sessionStorage.removeItem("authToken");
            window.location.href = '/login';
            return;
          }
          setActivityFeed([]);
          return;
        }
        const body = await res.json();
        // body.data.items expected to be a list of TransactionResp
        const items = (body?.data?.items || []) as any[];

        // Map TransactionResp -> activity feed shape used by this component
        const mapped = items.map((t, idx) => {
          const rawCreateAt = t.createAt ? new Date(t.createAt).toISOString() : '';
          const date = rawCreateAt ? rawCreateAt.slice(0, 10) + ' ' + new Date(rawCreateAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
          return {
            id: t.txnId || `txn-${idx}`,
            txnId: t.txnId || `txn-${idx}`,
            rawCreateAt,
            date,
            merchantId: t.merchantId || null,
            merchantName: t.merchantName || 'Unknown',
            // Keep `user` for compatibility with existing search filter
            user: t.merchantName || 'Unknown',
            txnType: t.txnType || null,
            txnTypeName: t.txnTypeName || t.txnType || 'Transaction',
            partnerTxnId: t.partnerTxnId || null,
            status: t.status || 'Unknown',
            txnAmount: t.txnAmount || null,
            feeAmount: t.feeAmount || null,
            balanceAfter: t.balanceAfter || null,
            description: t.description || '',
            raw: t,
          };
        });

        setActivityFeed(mapped);
      } catch (e) {
        console.error(e);
        setActivityFeed([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const filteredActivity = useMemo(() => {
    const now = new Date();
    
    return activityFeed.filter((activity: any) => {
      // Parse the activity date - use rawCreateAt for reliable ISO parsing
      const activityDate = parseActivityDate(activity.rawCreateAt || activity.date);
      if (!activityDate) return false;

      // User filter
      const matchesUser = !userSearch || activity.user.toLowerCase().includes(userSearch.toLowerCase());
      
      // Status filter
      const matchesStatus = !statusFilter || activity.status === statusFilter;

      // Date filtering - custom range takes precedence over top filter
      let matchesDate = true;
      
      if (customDateRange) {
        // Custom date range format: "YYYY-MM-DD|YYYY-MM-DD"
        const [startStr, endStr] = customDateRange.split("|");
        if (startStr && endStr) {
          const startDate = new Date(startStr + "T00:00:00");
          const endDate = new Date(endStr + "T23:59:59.999");
          matchesDate = activityDate >= startDate && activityDate <= endDate;
        }
      } else {
        // Top date filter
        switch (topDateFilter) {
          case "Today": {
            const startOfToday = new Date(now);
            startOfToday.setHours(0, 0, 0, 0);
            const endOfToday = new Date(now);
            endOfToday.setHours(23, 59, 59, 999);
            matchesDate = activityDate >= startOfToday && activityDate <= endOfToday;
            break;
          }
          case "Last 7 days": {
            const start = new Date(now);
            start.setDate(start.getDate() - 6);
            start.setHours(0, 0, 0, 0);
            const end = new Date(now);
            end.setHours(23, 59, 59, 999);
            matchesDate = activityDate >= start && activityDate <= end;
            break;
          }
          case "Last 30 days": {
            const start = new Date(now);
            start.setDate(start.getDate() - 29);
            start.setHours(0, 0, 0, 0);
            const end = new Date(now);
            end.setHours(23, 59, 59, 999);
            matchesDate = activityDate >= start && activityDate <= end;
            break;
          }
          case "Last 90 days": {
            const start = new Date(now);
            start.setDate(start.getDate() - 89);
            start.setHours(0, 0, 0, 0);
            const end = new Date(now);
            end.setHours(23, 59, 59, 999);
            matchesDate = activityDate >= start && activityDate <= end;
            break;
          }
          case "This year": {
            matchesDate = activityDate.getFullYear() === now.getFullYear();
            break;
          }
        }
      }

      return matchesUser && matchesStatus && matchesDate;
    });
  }, [activityFeed, userSearch, statusFilter, customDateRange, topDateFilter]);

  const totalPages = Math.ceil(filteredActivity.length / itemsPerPage);
  const paginatedActivity = filteredActivity.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = new Set(paginatedActivity.map((a: any) => String(a.id)));
      setSelectedRows(allIds);
    } else {
      setSelectedRows(new Set());
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedRows);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedRows(newSelected);
  };

  const allSelected = paginatedActivity.length > 0 && paginatedActivity.every((a: any) => selectedRows.has(String(a.id)));

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "Successful":
        return "text-green-600";
      case "Unsuccessful":
        return "text-red-600";
      case "Pending":
        return "text-orange-600";
      default:
        return "text-gray-600";
    }
  };
// render UI directly from Dashboard (removed accidental inner component and duplicate state/FilterDropdown)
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

        <div className="flex-1 overflow-auto min-w-0 min-h-screen bg-gray-50">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
                  <p className="text-sm text-gray-500">
                    Monitor system activity, transactions, and user statistics at a glance
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FilterDropdown
                  label="Last 7 days"
                  options={["Last 7 days", "Last 30 days", "Last 90 days", "This year"]}
                  value={topDateFilter}
                  onChange={(val) => {
                    setTopDateFilter(val);
                    setCustomDateRange(""); // Clear custom range when top filter changes
                  }}
                />
                <button 
                  onClick={() => setIsProfileOpen(true)}
                  className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium">AW</span>
                </button>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">Anne Watson</p>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Modal */}
          {isProfileOpen && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-800">Profile</h2>
                </div>

                {/* Profile Content */}
                <div className="px-6 py-6">
                  {/* Avatar */}
                  <div className="flex justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-lg">
                      <span className="text-3xl font-semibold text-white">AW</span>
                    </div>
                  </div>

                  {/* Profile Information */}
                  <div className="space-y-5">
                    {/* Name and DOB Row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                        <p className="text-gray-600 text-sm">Anne Watson</p>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Date of birth</label>
                        <p className="text-gray-600 text-sm">2000-02-06</p>
                      </div>
                    </div>

                    {/* Email and Phone Row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                        <p className="text-gray-600 text-sm">anne@gmail.com</p>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
                        <p className="text-gray-600 text-sm">+94 775698365</p>
                      </div>
                    </div>

                    {/* Timestamps */}
                    <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200">
                      <div>
                        <p className="text-xs text-gray-500">Created 2025-01-01</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Updated 2025-04-28</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-200">
                  <button 
                    onClick={() => setIsProfileOpen(false)}
                    className="w-full bg-gray-800 text-white py-2.5 rounded-lg hover:bg-gray-900 transition-colors font-medium text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="p-6">
            {/* Summary Section */}
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Summary</h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
              {/* Large Active Users card (left) */}
              <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-4">
                <div className="flex items-center gap-5">
                  <div className="relative w-40 h-40 flex-shrink-0">
                    <Image
                      src="/images/dashboard.png"
                      alt="illustration"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-base text-gray-600 mb-2">Active users</p>
                    <div className="flex items-center gap-4 mb-1">
                      <Image src="/img1.png" alt="users" width={32} height={32} />
                      <h3 className="text-4xl font-bold text-gray-800">{uniqueUserCount.toLocaleString()}</h3>
                    </div>
                    <p className="text-xs text-green-600">{transactionCount.toLocaleString()} transactions</p>
                  </div>
                </div>
              </div>

              {/* Right column: top metrics and quick actions */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col justify-between">
                    <p className="text-sm text-gray-600">Total Transactions</p>
                    <div className="flex items-center gap-4">
                      <Image src="/img2.png" alt="transactions" width={28} height={28} />
                      <h4 className="text-3xl font-bold text-gray-800">{transactionCount.toLocaleString()}</h4>
                    </div>
                    <p className="text-xs text-green-600">{transactionCount > 0 ? '+ from API' : ''}</p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col justify-between">
                    <p className="text-sm text-gray-600">Revenue</p>
                    <div className="flex items-center gap-4">
                      <Image src="/img2.png" alt="revenue" width={28} height={28} />
                      <h4 className="text-3xl font-bold text-gray-800">{totalRevenue.toLocaleString()}</h4>
                    </div>
                    <p className="text-xs text-green-600">Calculated from successful txns</p>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col justify-between">
                    <p className="text-sm text-gray-600">Pending Actions</p>
                    <div className="flex items-center gap-4">
                      <Image src="/img3.png" alt="pending" width={28} height={28} />
                      <h4 className="text-3xl font-bold text-gray-800">{pendingActionsCount.toLocaleString()}</h4>
                    </div>
                    <p className="text-xs text-gray-600">Requires review</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-gray-800 mb-3">Quick Actions</h2>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="bg-white rounded-lg shadow-sm p-2 flex items-center justify-between hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-yellow-100 rounded-full flex items-center justify-center">
                          <Image src="/img4.png" alt="star points" width={18} height={18} />
                        </div>
                        <div className="text-left">
                          <p className="text-xs text-gray-500">Adjust</p>
                          <p className="text-sm font-semibold text-gray-800">Star Points</p>
                        </div>
                      </div>
                      <Image src="/img7.png" alt="arrow" width={16} height={16} />
                    </button>

                    <button className="bg-white rounded-lg shadow-sm p-2 flex items-center justify-between hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center">
                          <Image src="/img5.png" alt="merchants" width={18} height={18} />
                        </div>
                        <div className="text-left">
                          <p className="text-xs text-gray-500">Manage</p>
                          <p className="text-sm font-semibold text-gray-800">Merchants</p>
                        </div>
                      </div>
                      <Image src="/img7.png" alt="arrow" width={16} height={16} />
                    </button>

                    <button className="bg-white rounded-lg shadow-sm p-2 flex items-center justify-between hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center">
                          <Image src="/img6.png" alt="reports" width={18} height={18} />
                        </div>
                        <div className="text-left">
                          <p className="text-xs text-gray-500">Generate</p>
                          <p className="text-sm font-semibold text-gray-800">Reports</p>
                        </div>
                      </div>
                      <Image src="/img7.png" alt="arrow" width={16} height={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Feed */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Activity Feed</h2>
                  <p className="text-sm text-gray-500">Recent user activity, logs & notifications</p>
                </div>
                <div className="flex items-center gap-3">
                  <FiltersBar
                    search={{ value: userSearch, onChange: setUserSearch, placeholder: 'Search user...' }}
                    dateRange={{ value: customDateRange, onChange: setCustomDateRange, onClear: () => setCustomDateRange("") }}
                    dropdowns={[{ key: 'status', label: 'Status', options: Array.from(new Set(activityFeed.map((d: any) => String(d.status)))).filter(Boolean) as string[], value: statusFilter, onChange: setStatusFilter }]}
                  />
                </div>
              </div>

              {/* Activity Table */}
              <div className="bg-white rounded-lg shadow-sm overflow-visible">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead style={{ background: "#484848" }}>
                      <tr>
                        <th className="px-6 py-4">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              checked={allSelected}
                              onChange={(e) => handleSelectAll(e.target.checked)}
                              className="w-4 h-4 rounded border-2 border-gray-300 bg-white checked:bg-black checked:border-black appearance-none cursor-pointer"
                              style={{
                                backgroundImage: allSelected ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='white'%3E%3Cpath d='M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z'/%3E%3C/svg%3E")` : 'none',
                                backgroundSize: '100% 100%',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat'
                              }}
                            />
                          </div>
                        </th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Date</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Merchant</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Status</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Amount</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Fee</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Balance</th>
                        <th className="text-left px-6 py-4 text-sm font-medium text-white">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedActivity.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="px-6 py-8 text-center text-sm text-gray-500">
                              No results found
                            </td>
                          </tr>
                        ) : (
                          paginatedActivity.map((activity: any, index: number) => (
                            <tr
                              key={activity.id}
                              className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                            >
                              <td className="px-6 py-4">
                                <input
                                  type="checkbox"
                                  checked={selectedRows.has(String(activity.id))}
                                  onChange={(e) => handleSelectRow(String(activity.id), e.target.checked)}
                                  className="w-4 h-4 rounded border-2 border-gray-300 bg-white checked:bg-black checked:border-black appearance-none cursor-pointer"
                                  style={{
                                    backgroundImage: selectedRows.has(String(activity.id)) ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='white'%3E%3Cpath d='M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z'/%3E%3C/svg%3E")` : 'none',
                                    backgroundSize: '100% 100%',
                                    backgroundPosition: 'center',
                                    backgroundRepeat: 'no-repeat'
                                  }}
                                />
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-600">{activity.date}</td>
                              <td className="px-6 py-4 text-sm text-gray-700">{activity.merchantName}</td>
                              <td className="px-6 py-4">
                                <span
                                  className={`flex items-center gap-2 text-sm font-medium ${getStatusColor(
                                    activity.status
                                  )}`}
                                >
                                  <StatusIcon status={activity.status} />
                                  {activity.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-700">{activity.txnAmount ? `${activity.txnAmount} Kasi` : '-'}</td>
                              <td className="px-6 py-4 text-sm text-gray-700">{activity.feeAmount ? `${activity.feeAmount}` : '-'}</td>
                              <td className="px-6 py-4 text-sm text-gray-700">{activity.balanceAfter ? `${activity.balanceAfter}` : '-'}</td>
                              <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-[220px]">{activity.description || '-'}</td>
                            </tr>
                          ))
                        )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination - Outside table */}
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-600">
                  {selectedRows.size} of {filteredActivity.length} row(s) selected
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages || 1}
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
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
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