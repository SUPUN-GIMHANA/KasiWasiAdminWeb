"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface EditRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (roleData: any) => void;
  initialData?: any;
}

export default function EditRoleModal({ isOpen, onClose, onSave, initialData }: EditRoleModalProps) {
  const [roleName, setRoleName] = useState("");
  const [status, setStatus] = useState(true);
  const [permissions, setPermissions] = useState({
    allPermissions: false,
    manageUsers: false,
    approveTransactions: false,
    viewAnalytics: false,
    auditLogs: false,
    viewUsers: false,
    manageChant: false,
    viewOnly: false,
  });

  const handleToggle = (key: string) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const handleSave = () => {
    onSave({
      roleName,
      status,
      permissions,
    });
    onClose();
  };

  // when modal opens, populate fields from initialData if provided
  React.useEffect(() => {
    if (isOpen && initialData) {
      setRoleName(initialData.roleName || "");
      setStatus((initialData.status || "Active") === "Active");

      // build permissions map from initialData.permission which may be a readable string
      const permStr = (initialData.permission || "").toString().toLowerCase();
      const newPerms: any = {
        allPermissions: false,
        manageUsers: false,
        approveTransactions: false,
        viewAnalytics: false,
        auditLogs: false,
        viewUsers: false,
        manageChant: false,
        viewOnly: false,
      };

      // if the permission string contains keys or labels, set flags
      Object.keys(newPerms).forEach((key) => {
        if (!permStr) return;
        if (permStr.includes(key.toLowerCase())) newPerms[key] = true;
      });

      // also check for readable labels (fallback)
      if (permStr.includes("manage users") || permStr.includes("manageusers")) newPerms.manageUsers = true;
      if (permStr.includes("approve transactions") || permStr.includes("approvetransactions")) newPerms.approveTransactions = true;
      if (permStr.includes("view analytics") || permStr.includes("viewanalytics")) newPerms.viewAnalytics = true;
      if (permStr.includes("audit logs") || permStr.includes("auditlogs")) newPerms.auditLogs = true;
      if (permStr.includes("view users") || permStr.includes("viewusers")) newPerms.viewUsers = true;
      if (permStr.includes("manage merchant") || permStr.includes("managemerchant")) newPerms.manageChant = true;
      if (permStr.includes("view only") || permStr.includes("viewonly")) newPerms.viewOnly = true;

      setPermissions(newPerms);
    }
    if (!isOpen) {
      // reset local state
      setRoleName("");
      setStatus(true);
      setPermissions({
        allPermissions: false,
        manageUsers: false,
        approveTransactions: false,
        viewAnalytics: false,
        auditLogs: false,
        viewUsers: false,
        manageChant: false,
        viewOnly: false,
      });
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-white/30 backdrop-blur-sm z-50 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl border border-gray-200 shadow-xl"
          style={{
            width: "680px",
            maxHeight: "85vh",
            padding: "32px",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold text-gray-800">Add Role</h2>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {/* Role Name and Status */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-medium text-gray-700 mb-3">
                  Role Name
                </label>
                <input
                  type="text"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                  placeholder="Enter role name"
                />
              </div>

              <div>
                <label className="block text-base font-medium text-gray-700 mb-3">
                  Status
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-lg text-gray-600">Active</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={status}
                      onChange={() => setStatus(!status)}
                      className="sr-only peer"
                    />
                    <div
                      className={`w-11 h-6 rounded-full peer ${
                        status ? "bg-green-600" : "bg-gray-300"
                      } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                    ></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div>
              <h3 className="text-base font-medium text-gray-700 mb-4">Permissions</h3>
              
              <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                {/* Left Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">All Permissions</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.allPermissions}
                        onChange={() => handleToggle("allPermissions")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.allPermissions ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">Approve Transactions</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.approveTransactions}
                        onChange={() => handleToggle("approveTransactions")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.approveTransactions ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">Audit Logs</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.auditLogs}
                        onChange={() => handleToggle("auditLogs")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.auditLogs ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">Manage Merchant</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.manageChant}
                        onChange={() => handleToggle("manageChant")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.manageChant ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">Manage Users</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.manageUsers}
                        onChange={() => handleToggle("manageUsers")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.manageUsers ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">View Analytics</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.viewAnalytics}
                        onChange={() => handleToggle("viewAnalytics")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.viewAnalytics ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">View Users</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.viewUsers}
                        onChange={() => handleToggle("viewUsers")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.viewUsers ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-base text-gray-600">View Only</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={permissions.viewOnly}
                        onChange={() => handleToggle("viewOnly")}
                        className="sr-only peer"
                      />
                      <div
                        className={`w-11 h-6 rounded-full peer ${
                          permissions.viewOnly ? "bg-green-600" : "bg-yellow-500"
                        } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}
                      ></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleSave}
                className="flex-1 px-6 py-4 bg-gray-900 text-white text-base font-medium rounded-xl hover:bg-gray-800 transition-colors"
              >
                Save
              </button>
              <button
                onClick={onClose}
                className="px-12 py-4 bg-white border border-gray-300 text-gray-700 text-base font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}