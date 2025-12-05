"use client";

import React, { useState, useMemo } from "react";
import { X } from "lucide-react";

interface DeleteMerchantModalProps {
  open: boolean;
  onClose: () => void;
  existingIds?: string[];
  onDelete?: (id: string) => void;
}

export default function DeleteMerchantModal({ open, onClose, existingIds = [], onDelete }: DeleteMerchantModalProps) {
  const [inputId, setInputId] = useState("");

  // simple boolean: whether the typed id exists in the list
  const matches = useMemo(() => existingIds.includes(inputId.trim()), [existingIds, inputId]);

  const handleDelete = () => {
    const id = inputId.trim();
    if (!id) return;
    if (onDelete) onDelete(id);
    setInputId("");
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white rounded-xl border border-gray-200 shadow-xl flex flex-col w-[560px] max-h-[calc(100vh-80px)] p-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Delete Merchant</h3>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-hidden">
          <p className="text-sm text-gray-700">This action will remove a merchant from the system. Please type the Merchant ID to confirm deletion.</p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Merchant ID</label>
            <input
              type="text"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              placeholder="e.g. M0001"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
            {!matches && inputId.trim().length > 0 && (
              <p className="mt-2 text-sm text-red-600">ID not found in current merchant list.</p>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={handleDelete}
            disabled={!matches}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${matches ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
          >
            Delete Merchant
          </button>

          <button
            onClick={() => { setInputId(""); onClose(); }}
            className="px-6 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
