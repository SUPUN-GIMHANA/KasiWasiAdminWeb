"use client"

import UserTable from "@/components/user-table"
import React, { useEffect, useState, useMemo } from "react"
import { mockUsers } from "../customer-management/mock-users";
import { Search, ChevronDown, MoreVertical, Menu } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { User } from "@/components/user-profile";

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

export default function UserManagementPage(){
    const [users, setUsers] = useState<User[]>([]);
      const [sidebarOpen, setSidebarOpen] = useState(false);
      const [searchQuery, setSearchQuery] = useState("");
      const [statusFilter, setStatusFilter] = useState("");
      const [idFilter, setIdFilter] = useState("");
      const [showExportOptions, setShowExportOptions] = useState(false);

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

        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">User Management</h1>
            <UserTable users={mockUsers}/>
        </div>

        </div>
      </div>
    </SidebarProvider>
  );
}