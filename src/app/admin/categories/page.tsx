'use client';

import React, { useState } from 'react';
import {
  FolderTree,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Category, CategoryGroup } from '@/types';

export default function AdminCategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory, toggleCategoryStatus } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [section, setSection] = useState<'footwear' | 'other'>('footwear');
  const [group, setGroup] = useState<CategoryGroup>('men');
  const [isSlipper, setIsSlipper] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setName('');
    setSlug('');
    setSection('footwear');
    setGroup('men');
    setIsSlipper(false);
    setIsActive(true);
    setError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (category: Category) => {
    setEditingCategory(category);
    setName(category.name);
    setSlug(category.slug);
    setSection(category.section);
    setGroup(category.group);
    setIsSlipper(category.is_slipper);
    setIsActive(category.is_active);
    setError(null);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide a category name.');
      return;
    }

    const computedSlug = slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingCategory) {
      updateCategory(editingCategory.id, {
        name: name.trim(),
        slug: computedSlug,
        section,
        group,
        is_slipper: isSlipper,
        is_active: isActive,
      });
    } else {
      addCategory({
        name: name.trim(),
        slug: computedSlug,
        section,
        group,
        is_slipper: isSlipper,
        is_active: isActive,
        order_index: categories.length + 1,
      });
    }

    setIsModalOpen(false);
  };

  const handleDelete = (cat: Category) => {
    const res = deleteCategory(cat.id);
    if (!res.success) {
      alert(res.message || 'Cannot delete category');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Category Management
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Dynamic category system: Add, edit, hide, or safely delete empty categories.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>ADD CATEGORY</span>
        </button>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider font-bold border-b border-gray-200">
              <tr>
                <th className="py-3.5 px-4">Category Name</th>
                <th className="py-3.5 px-4">Slug</th>
                <th className="py-3.5 px-4">Section</th>
                <th className="py-3.5 px-4">Group</th>
                <th className="py-3.5 px-4">Slipper Eligible</th>
                <th className="py-3.5 px-4">Active Products</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {categories.map((c) => {
                const productCount = products.filter((p) => p.category_id === c.id).length;

                return (
                  <tr key={c.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900 text-sm">
                      {c.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-gray-500">{c.slug}</td>
                    <td className="py-3 px-4 capitalize">{c.section}</td>
                    <td className="py-3 px-4 uppercase font-semibold text-[11px] text-gray-600">
                      {c.group}
                    </td>
                    <td className="py-3 px-4">
                      {c.is_slipper ? (
                        <span className="text-[#c8102e] font-bold bg-red-50 px-2 py-0.5 rounded-full text-[10px]">
                          Yes (15% Offer)
                        </span>
                      ) : (
                        <span className="text-gray-400">No</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-bold text-gray-900">{productCount}</td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => toggleCategoryStatus(c.id)}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          c.is_active
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {c.is_active ? 'Visible' : 'Hidden'}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(c)}
                          className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(c)}
                          disabled={productCount > 0}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            productCount > 0
                              ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                              : 'border-gray-200 text-red-600 hover:bg-red-50 hover:border-red-200'
                          }`}
                          title={
                            productCount > 0
                              ? 'Cannot delete category with active products'
                              : 'Delete category'
                          }
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 space-y-5">
            <h2 className="text-lg font-black text-gray-900">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-gray-700 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Daily Leather Slippers"
                  className="w-full text-sm p-2.5 border border-gray-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-700 mb-1">
                  URL Slug (Optional)
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. daily-leather-slippers"
                  className="w-full text-xs p-2.5 border border-gray-300 rounded-xl font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase text-gray-700 mb-1">
                    Section
                  </label>
                  <select
                    value={section}
                    onChange={(e) => setSection(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-gray-300 rounded-xl bg-white"
                  >
                    <option value="footwear">Footwear</option>
                    <option value="other">Other Products</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase text-gray-700 mb-1">
                    Navigation Group
                  </label>
                  <select
                    value={group}
                    onChange={(e) => setGroup(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-gray-300 rounded-xl bg-white"
                  >
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="kids">Kids</option>
                    <option value="shoes">Shoes</option>
                    <option value="bags">Bags</option>
                    <option value="accessories">Accessories</option>
                    <option value="rainwear">Rainwear</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-100">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-800">
                  <input
                    type="checkbox"
                    checked={isSlipper}
                    onChange={(e) => setIsSlipper(e.target.checked)}
                    className="w-4 h-4 text-[#c8102e] rounded"
                  />
                  <span>Is Slipper Category? (Eligible for 15% Slipper Offer)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-800">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 text-[#c8102e] rounded"
                  />
                  <span>Category Active / Visible on Store</span>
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
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
