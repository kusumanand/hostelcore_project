"use client";

import { useMemo, useState } from "react";
import { Users, Shield, Edit2, Trash2, Plus, CheckCircle, XCircle } from "lucide-react";
import { ROLES, PERMISSIONS, type RoleDef } from "@/lib/data/roles-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

export default function RoleManagementPage() {
  const [query, setQuery] = useState("");
  const [selectedRoleId, setSelectedRoleId] = useState(ROLES[0].id);
  const [activeTab, setActiveTab] = useState<"details" | "permissions" | "staff">("details");
  const [roles, setRoles] = useState<RoleDef[]>(ROLES);
  const [showNewRoleForm, setShowNewRoleForm] = useState(false);
  const [showEditRoleForm, setShowEditRoleForm] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleDef | null>(null);
  const [newRole, setNewRole] = useState({
    name: "",
    department: "",
    description: "",
  });

  const filteredRoles = useMemo(() => {
    return roles.filter((role) =>
      `${role.name} ${role.id} ${role.department}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, roles]);

  const selectedRole = roles.find((r) => r.id === selectedRoleId) || roles[0];
  const activeRoles = roles.filter((r) => r.status === "Active").length;
  const totalStaff = roles.reduce((sum, role) => sum + role.staffCount, 0);

  const rolePermissions = PERMISSIONS.filter((p) => selectedRole.permissions.includes(p.id) || selectedRole.permissions.includes("all"));

  const handleDeleteRole = (roleId: string) => {
    if (confirm("Are you sure you want to delete this role?")) {
      setRoles(prev => prev.filter(r => r.id !== roleId));
      if (selectedRoleId === roleId) {
        setSelectedRoleId(roles[0].id);
      }
    }
  };

  const handleEditRole = (role: RoleDef) => {
    setEditingRole({ ...role });
    setShowEditRoleForm(true);
  };

  const handleSaveEdit = () => {
    if (!editingRole) return;
    setRoles(prev => prev.map(r => r.id === editingRole.id ? editingRole : r));
    setShowEditRoleForm(false);
    setEditingRole(null);
  };

  const handleCreateRole = () => {
    if (!newRole.name || !newRole.department) return;
    const newId = `role_${roles.length + 1}`;
    const createdRole: RoleDef = {
      id: newId,
      name: newRole.name,
      department: newRole.department,
      status: "Active",
      permissions: [],
      permissionCount: 0,
      staffCount: 0,
      description: newRole.description || "Newly created role",
      createdDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    };
    setRoles(prev => [...prev, createdRole]);
    setShowNewRoleForm(false);
    setNewRole({ name: "", department: "", description: "" });
    setSelectedRoleId(newId);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR & Payroll · Role Management" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Shield size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Roles"
          value={String(roles.length)}
          delta="Active + Inactive"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Users size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Active Roles"
          value={String(activeRoles)}
          delta="Currently in use"
          deltaTone="up"
        />
        <StatCard
          icon={<Users size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Total Assigned"
          value={String(totalStaff)}
          delta="Employees assigned"
          deltaTone="neutral"
        />
      </div>

      {/* New Role Form */}
      {showNewRoleForm && (
        <section className="card p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create New Role</h2>
            <button onClick={() => setShowNewRoleForm(false)} className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">✕</button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Role Name</label>
              <input value={newRole.name} onChange={e => setNewRole({...newRole, name: e.target.value})} placeholder="e.g. Assistant Warden" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Department</label>
              <input value={newRole.department} onChange={e => setNewRole({...newRole, department: e.target.value})} placeholder="e.g. Residential Life" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Description</label>
              <textarea value={newRole.description} onChange={e => setNewRole({...newRole, description: e.target.value})} placeholder="Role description..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" rows={3} />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={handleCreateRole} className="gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
              <Plus size={16} className="inline mr-1" />
              Create Role
            </button>
            <button onClick={() => setShowNewRoleForm(false)} className="border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
              Cancel
            </button>
          </div>
        </section>
      )}

      {/* Edit Role Modal */}
      {showEditRoleForm && editingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Role</h3>
              <button onClick={() => setShowEditRoleForm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Role Name</label>
                  <input value={editingRole.name} onChange={e => setEditingRole({...editingRole, name: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Department</label>
                  <input value={editingRole.department} onChange={e => setEditingRole({...editingRole, department: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Status</label>
                  <select value={editingRole.status} onChange={e => setEditingRole({...editingRole, status: e.target.value as "Active" | "Inactive"})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Staff Count</label>
                  <input type="number" value={editingRole.staffCount} onChange={e => setEditingRole({...editingRole, staffCount: parseInt(e.target.value) || 0})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div className="col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Description</label>
                  <textarea value={editingRole.description} onChange={e => setEditingRole({...editingRole, description: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" rows={3} />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleSaveEdit} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  Save Changes
                </button>
                <button onClick={() => setShowEditRoleForm(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Selected Role Details */}
      <section className="card p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedRole.name}</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
              {selectedRole.id} · {selectedRole.department} · {selectedRole.permissionCount} permissions
            </p>
          </div>
          <div className="flex gap-2">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ${
                selectedRole.status === "Active"
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                  : "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300"
              }`}
            >
              {selectedRole.status}
            </span>
            <button onClick={() => handleEditRole(selectedRole)} className="p-2 hover:bg-slate-100 rounded dark:hover:bg-navy-700">
              <Edit2 size={16} className="text-slate-500" />
            </button>
            <button onClick={() => handleDeleteRole(selectedRole.id)} className="p-2 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20">
              <Trash2 size={16} className="text-rose-500" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-4 border-b border-slate-100 dark:border-navy-700/60">
          <div className="flex gap-1">
            {[
              { id: "details", label: "Role Details" },
              { id: "permissions", label: `Permissions (${selectedRole.permissionCount})` },
              { id: "staff", label: `Staff (${selectedRole.staffCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-2 text-[12px] font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-gold text-gold dark:text-gold"
                    : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mt-4">
          {activeTab === "details" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ProfileField label="Role Name" value={selectedRole.name} />
              <ProfileField label="Department" value={selectedRole.department} />
              <ProfileField label="Status" value={selectedRole.status} />
              <ProfileField label="Staff Count" value={String(selectedRole.staffCount)} />
              <ProfileField label="Permission Count" value={String(selectedRole.permissionCount)} />
              <ProfileField label="Created Date" value={selectedRole.createdDate} />
              <div className="sm:col-span-2">
                <ProfileField label="Description" value={selectedRole.description} />
              </div>
            </div>
          )}

          {activeTab === "permissions" && (
            <div className="space-y-2">
              {selectedRole.permissions.includes("all") ? (
                <div className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-lg">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">Full System Access</p>
                  <p className="text-[12px] text-blue-600 dark:text-blue-400 mt-1">This role has access to all system permissions.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {rolePermissions.map((perm) => (
                    <div key={perm.id} className="flex items-start gap-2 p-3 border border-slate-100 rounded-lg dark:border-navy-700/60">
                      <CheckCircle size={16} className="text-emerald-600 mt-0.5" />
                      <div>
                        <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">{perm.name}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{perm.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "staff" && (
            <div className="space-y-2">
              <p className="text-[12px] text-slate-600 dark:text-slate-400 mb-3">
                {selectedRole.staffCount} staff member{selectedRole.staffCount !== 1 ? "s" : ""} assigned to this role
              </p>
              {selectedRole.staffCount > 0 ? (
                <div className="space-y-2">
                  {[...Array(selectedRole.staffCount)].map((_, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg dark:border-navy-700/60 hover:border-gold/50">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full gold-gradient text-xs font-bold text-navy-950">
                          ST
                        </span>
                        <div>
                          <p className="text-[12px] font-semibold text-slate-700 dark:text-slate-200">Staff Member {idx + 1}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">STF-200{idx + 1}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700">
                          <Edit2 size={14} className="text-slate-500" />
                        </button>
                        <button className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700">
                          <Trash2 size={14} className="text-rose-500" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-sm text-slate-500">No staff members assigned</div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Roles List */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Roles</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredRoles.length} role(s) found</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles..."
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <button
              onClick={() => setShowNewRoleForm(true)}
              className="flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2 text-[12px] font-semibold text-white hover:bg-gold/90"
            >
              <Plus size={16} />
              New Role
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {filteredRoles.map((role) => (
            <div
              key={role.id}
              onClick={() => setSelectedRoleId(role.id)}
              className={`p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 ${selectedRole.id === role.id ? "bg-gold/10" : ""}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-800 dark:text-white">{role.name}</h3>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        role.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300"
                      }`}
                    >
                      {role.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{role.id} · {role.department}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-[12px]">
                    <span className="text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-white">{role.permissionCount}</span> Permissions
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-white">{role.staffCount}</span> Staff Member{role.staffCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
                <div className="ml-4 flex gap-2" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => handleEditRole(role)} className="p-2 hover:bg-slate-100 rounded dark:hover:bg-navy-700">
                    <Edit2 size={16} className="text-slate-500" />
                  </button>
                  <button onClick={() => handleDeleteRole(role.id)} className="p-2 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20">
                    <Trash2 size={16} className="text-rose-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}