"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface AddMerchantModalProps {
  open: boolean;
  onClose: () => void;
  onSave?: (merchant: any) => void;
}

export default function AddMerchantModal({ open, onClose, onSave }: AddMerchantModalProps) {
  const [merchantName, setMerchantName] = useState("");
  const [merchantAddress, setMerchantAddress] = useState("");
  const [merchantEmail, setMerchantEmail] = useState("");
  const [merchantPassword, setMerchantPassword] = useState("");
  const [status, setStatus] = useState(true);

  const handleSubmit = () => {
    const newMerchant = {
      id: `M${String(Math.floor(Math.random() * 9000) + 1000)}`,
      name: merchantName,
      email: merchantEmail,
      status: status ? "Active" : "Inactive",
      totalTransactions: 0,
      commission: "0%",
      performance: "-",
      address: merchantAddress,
    };

    if (onSave) onSave(newMerchant);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-white/30 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-gray-200 shadow-xl flex flex-col w-[680px] max-h-[calc(100vh-80px)] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-2xl font-semibold text-gray-800">Add Merchant</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-3 overflow-hidden">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Merchant Name</label>
            <input
              type="text"
              value={merchantName}
              onChange={(e) => setMerchantName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
              placeholder="Enter merchant name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            <textarea
              value={merchantAddress}
              onChange={(e) => setMerchantAddress(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 min-h-[80px]"
              placeholder="Enter merchant address"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={merchantEmail}
                onChange={(e) => setMerchantEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                placeholder="Enter email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={merchantPassword}
                onChange={(e) => setMerchantPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                placeholder="Enter password"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Active</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={status}
                  onChange={() => setStatus(!status)}
                  className="sr-only peer"
                />
                <div
                  className={`w-10 h-5 rounded-full peer ${status ? "bg-green-600" : "bg-gray-300"} after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all`}
                />
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
          >
            Add Merchant
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
