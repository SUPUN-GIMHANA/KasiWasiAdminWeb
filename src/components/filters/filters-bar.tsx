"use client";

import React, { useState } from "react";
import { Search, ChevronDown, Calendar } from "lucide-react";

type DropdownConfig = {
  key: string;
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
};

type FiltersBarProps = {
  className?: string;
  search?: { value: string; onChange: (v: string) => void; placeholder?: string };
  topDate?: { value: string; options: string[]; onChange: (v: string) => void };
  dateRange?: { value: string; onChange: (v: string) => void; onClear?: () => void };
  dropdowns?: DropdownConfig[];
  extra?: React.ReactNode;
};

const SimpleDropdown: React.FC<{
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}> = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const display = value || label;
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {display}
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
              {options.map((opt) => (
                <button
                  key={opt}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(opt);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${value === opt ? "bg-gray-100" : ""}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const InternalDateRangePicker: React.FC<{ value: string; onChange: (v: string) => void; onClear?: () => void }> = ({ value, onChange, onClear }) => {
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
    onClear && onClear();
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

export const FiltersBar: React.FC<FiltersBarProps> = ({ className = "", search, topDate, dateRange, dropdowns = [], extra }) => {
  return (
    <div className={"flex items-center gap-3 " + className}>
      {search && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={search.placeholder || "Search..."}
            value={search.value}
            onChange={(e) => search.onChange(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </div>
      )}

      {dateRange && (
        <InternalDateRangePicker value={dateRange.value} onChange={dateRange.onChange} onClear={dateRange.onClear} />
      )}

      {topDate && (
        <SimpleDropdown label={topDate.options[0] || "Date"} options={topDate.options} value={topDate.value} onChange={topDate.onChange} />
      )}

      {dropdowns.map((d) => (
        <SimpleDropdown key={d.key} label={d.label} options={d.options} value={d.value} onChange={d.onChange} />
      ))}

      {extra}
    </div>
  );
};

export default FiltersBar;
