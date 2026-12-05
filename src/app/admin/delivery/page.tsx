'use client';

import React, { useState } from 'react';
import { Truck, Plus, Trash2, Edit2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { DeliveryRule } from '@/types';

export default function AdminDeliveryPage() {
  const { deliveryRules, addDeliveryRule, updateDeliveryRule, deleteDeliveryRule } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<DeliveryRule | null>(null);

  const [zone, setZone] = useState('');
  const [charge, setCharge] = useState<number>(50);
  const [minOrder, setMinOrder] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleOpenAdd = () => {
    setEditingRule(null);
    setZone('');
    setCharge(50);
    setMinOrder('');
    setNotes('');
    setIsActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (rule: DeliveryRule) => {
    setEditingRule(rule);
    setZone(rule.pincode_or_zone);
    setCharge(rule.delivery_charge);
    setMinOrder(rule.min_order_amount ? String(rule.min_order_amount) : '');
    setNotes(rule.notes || '');
    setIsActive(rule.is_active);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zone.trim()) return;

    const payload = {
      pincode_or_zone: zone.trim(),
      delivery_charge: Number(charge),
      min_order_amount: minOrder.trim() ? Number(minOrder) : null,
      is_active: isActive,
      notes: notes.trim(),
    };

    if (editingRule) {
      updateDeliveryRule(editingRule.id, payload);
    } else {
      addDeliveryRule(payload);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Delivery Settings &amp; Shipping Rules
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Configure delivery charges by pincode, town, or state without writing code.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>ADD DELIVERY RULE</span>
        </button>
      </div>

      {/* Rules Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider font-bold border-b border-gray-200">
              <tr>
                <th className="py-3.5 px-4">Pincode / Zone</th>
                <th className="py-3.5 px-4">Delivery Charge</th>
                <th className="py-3.5 px-4">Free Delivery Over</th>
                <th className="py-3.5 px-4">Description / Notes</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {deliveryRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-gray-900 text-sm">
                    {rule.pincode_or_zone}
                  </td>
                  <td className="py-3.5 px-4 font-black text-gray-900">
                    ₹{rule.delivery_charge}
                  </td>
                  <td className="py-3.5 px-4">
                    {rule.min_order_amount ? (
                      <span className="font-bold text-emerald-700">
                        ₹{rule.min_order_amount}
                      </span>
                    ) : (
                      <span className="text-gray-400">None</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-gray-500">{rule.notes || '—'}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        rule.is_active
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {rule.is_active ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(rule)}
                        className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDeliveryRule(rule.id)}
                        className="p-1.5 rounded-lg border border-gray-200 text-red-600 hover:bg-red-50 hover:border-red-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fallback rule notice */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="block mb-0.5">Unmatched Pincodes Rule:</strong>
          <span>
            If a customer enters a pincode or delivery address that does not match any active rule above, checkout will automatically display: <em>&ldquo;Delivery charge will be confirmed by KSM Chappals.&rdquo;</em>
          </span>
        </div>
      </div>

      {/* Add / Edit Rule Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 space-y-5">
            <h2 className="text-lg font-black text-gray-900">
              {editingRule ? 'Edit Delivery Rule' : 'Add Delivery Rule'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-gray-700 mb-1">
                  Pincode / Zone Name *
                </label>
                <input
                  type="text"
                  required
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  placeholder="e.g. Pollachi Local, Tamil Nadu, 642001"
                  className="w-full text-sm p-2.5 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-gray-700 mb-1">
                    Delivery Charge (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={charge}
                    onChange={(e) => setCharge(Number(e.target.value))}
                    className="w-full text-sm p-2.5 border border-gray-300 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase text-gray-700 mb-1">
                    Free Delivery Threshold (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={minOrder}
                    onChange={(e) => setMinOrder(e.target.value)}
                    placeholder="Optional minimum"
                    className="w-full text-sm p-2.5 border border-gray-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-700 mb-1">
                  Notes / Description
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Standard 2-day delivery"
                  className="w-full text-xs p-2.5 border border-gray-300 rounded-xl"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-800">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 text-[#c8102e] rounded"
                  />
                  <span>Active Delivery Rule</span>
                </label>
              </div>

              <div className="pt-4 border-t border-gray-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2.5 px-4 text-gray-700 font-bold bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-5 bg-[#c8102e] text-white font-extrabold rounded-xl shadow-xs"
                >
                  Save Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
