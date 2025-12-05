"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronDown, Menu, Plus } from "lucide-react";
import StatusIcon from "@/components/status-icon";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import AddRoleModal from "@/app/roles/addRole";
import EditRoleModal from "@/app/roles/editRole";

const mockRoles = [
  { id: "R001", roleName: "Super Admin", permission: "All Permissions", status: "Active" },
  { id: "R002", roleName: "Moderator", permission: "Manage Users, Approve Transactions", status: "Active" },
  { id: "R003", roleName: "Auditor", permission: "View Analytics, Audit Logs", status: "Inactive" },
  { id: "R004", roleName: "Support", permission: "View Users", status: "Active" },
  { id: "R005", roleName: "Manager", permission: "Manage Merchants, Reports", status: "Inactive" },
  { id: "R006", roleName: "User", permission: "View Only", status: "Inactive" },
  { id: "R007", roleName: "Finance Admin", permission: "Manage Transactions, Reports", status: "Active" },
  { id: "R008", roleName: "Content Manager", permission: "Manage Content, View Users", status: "Active" },
  { id: "R009", roleName: "Developer", permission: "System Settings, API Access", status: "Inactive" },
  { id: "R010", roleName: "Analyst", permission: "View Analytics, Generate Reports", status: "Active" },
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

export default function RoleManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showAddRole, setShowAddRole] = useState(false);
  const [roles, setRoles] = useState(mockRoles);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
  const [editingRole, setEditingRole] = useState<any | null>(null);
  const [showEditRole, setShowEditRole] = useState(false);

  const filteredRoles = useMemo(() => {
    return roles.filter((role) => {
      const matchesSearch =
        role.roleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        role.permission.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = !statusFilter || role.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, roles]);

  const totalPages = Math.ceil(filteredRoles.length / itemsPerPage);
  const paginatedRoles = filteredRoles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const exportToCSV = (rows: typeof mockRoles) => {
    const headers = ["Role Name", "Permission", "Status"];
    const csv = [headers.join(",")].concat(
      rows.map(r => [r.roleName, r.permission, r.status].map(String).map(s => '"' + s.replace(/"/g, '""') + '"').join(","))
    ).join("\n");

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roles.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToPDF = (rows: typeof mockRoles) => {
    const html = `
      <html>
        <head>
          <title>Role Management</title>
          <style>
            table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 12px; }
            th, td { border: 1px solid #ddd; padding: 8px; }
            th { background: #484848; color: white; }
          </style>
        </head>
        <body>
          <h2>Role Management</h2>
          <table>
            <thead>
              <tr>${["Role Name","Permission","Status"].map(h=>`<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${rows.map(r=>`<tr>${[r.roleName,r.permission,r.status].map(c=>`<td>${String(c)}</td>`).join('')}</tr>`).join('')}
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
      case "Active":
        return "text-green-600";
      case "Inactive":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  // Toggle role status between Active and Inactive
  const toggleRoleStatus = (id: string) => {
    setRoles(prev => prev.map(r => r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r));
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
                    Role Management
                  </h1>
                  <p className="text-sm text-gray-500">
                    Manage roles and permissions to control access levels within the admin panel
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
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Roles</h2>
              <button onClick={() => setShowAddRole(true)} className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800">
                <Plus className="w-4 h-4" />
                Add Role
              </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-visible min-h-[520px]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead style={{ background: "#484848" }}>
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Role Name
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Permission
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Status
                      </th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-white">
                        Edit
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedRoles.map((role, index) => (
                      <tr
                        key={role.id}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {role.roleName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {role.permission}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <StatusIcon status={role.status} />
                            <span className={`text-sm font-medium ${getStatusColor(role.status)}`}>
                              {role.status}
                            </span>

                            {/* Toggle Switch - Fixed alignment and functionality */}
                            <button
                              onClick={() => toggleRoleStatus(role.id)}
                              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 ${
                                role.status === "Active" ? "bg-green-600" : "bg-gray-300"
                              }`}
                              role="switch"
                              aria-checked={role.status === "Active"}
                              aria-label={`Toggle status for ${role.roleName}`}
                            >
                              <span
                                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                                  role.status === "Active" ? "translate-x-6" : "translate-x-1"
                                }`}
                              />
                            </button>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-700">
                          <button
                            onClick={() => {
                              setEditingRole(role);
                              setShowEditRole(true);
                            }}
                            className="text-sm text-black underline hover:text-gray-800"
                          >
                            Edit
                          </button>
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
                          exportToCSV(filteredRoles);
                        }}
                        className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => {
                          setShowExportMenu(false);
                          exportToPDF(filteredRoles);
                        }}
                        className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                      >
                        Export PDF
                      </button>
                    </div>
                  )}
                  <span className="text-sm text-gray-600">
                    0 of {filteredRoles.length} row(s) selected
                  </span>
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
      
      <AddRoleModal
        isOpen={showAddRole}
        onClose={() => setShowAddRole(false)}
        onSave={(roleData: any) => {
          const newRole = {
            id: `R${String(roles.length + 1).padStart(3, '0')}`,
            roleName: roleData.roleName || 'New Role',
            permission: Object.keys(roleData.permissions).filter(k => roleData.permissions[k]).join(', ') || 'Custom',
            status: roleData.status ? 'Active' : 'Inactive',
          };
          setRoles(prev => [newRole, ...prev]);
          setShowAddRole(false);
        }}
      />
      <EditRoleModal
        isOpen={showEditRole}
        onClose={() => setShowEditRole(false)}
        initialData={editingRole || undefined}
        onSave={(updated: any) => {
          if (!editingRole) return;
          const updatedRole = {
            ...editingRole,
            roleName: updated.roleName || editingRole.roleName,
            permission:
              Object.keys(updated.permissions).filter(k => updated.permissions[k]).join(', ') || editingRole.permission,
            status: updated.status ? 'Active' : 'Inactive',
          };

          setRoles(prev => prev.map(r => (r.id === editingRole.id ? updatedRole : r)));
          setShowEditRole(false);
          setEditingRole(null);
        }}
      />
    </SidebarProvider>
  );
}