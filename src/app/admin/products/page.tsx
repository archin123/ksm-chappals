'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  Check,
  X,
  Upload,
  ArrowUp,
  ArrowDown,
  Sparkles,
  AlertCircle,
  Package,
  Search,
  Camera,
  Smartphone,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Product } from '@/types';
import CameraCaptureModal from '@/components/admin/CameraCaptureModal';
import { optimizeImageFile } from '@/lib/imageOptimizer';

function AdminProductsContent() {
  const searchParams = useSearchParams();
  const initialAction = searchParams.get('action');

  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductStock,
    toggleProductHidden,
    slipperOffer,
  } = useStore();

  const [isModalOpen, setIsModalOpen] = useState(initialAction === 'new');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  // Form Fields
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [retailPrice, setRetailPrice] = useState<number>(0);
  const [wholesalePrice, setWholesalePrice] = useState<number>(0);
  const [retailDiscount, setRetailDiscount] = useState<number>(0);
  const [stockQuantity, setStockQuantity] = useState<number>(10);
  const [stockStatus, setStockStatus] = useState<'in_stock' | 'out_of_stock'>('in_stock');
  const [isFeatured, setIsFeatured] = useState<boolean>(false);
  const [is_hidden, setIsHidden] = useState<boolean>(false);

  // Sizes & Colours
  const [sizes, setSizes] = useState<string[]>(['6', '7', '8', '9', '10']);
  const [newSizeInput, setNewSizeInput] = useState('');
  const [colours, setColours] = useState<string[]>(['Black', 'Brown']);
  const [newColourInput, setNewColourInput] = useState('');

  // Images
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [isCompressingImage, setIsCompressingImage] = useState(false);

  // Set default category
  useEffect(() => {
    if (categories.length > 0 && !categoryId) {
      setCategoryId(categories[0].id);
    }
  }, [categories, categoryId]);

  const selectedCategoryObj = categories.find((c) => c.id === categoryId);
  const isSlipper = selectedCategoryObj?.is_slipper || false;

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setName('');
    setCategoryId(categories[0]?.id || '');
    setDescription('');
    setRetailPrice(0);
    setWholesalePrice(0);
    setRetailDiscount(0);
    setStockQuantity(10);
    setStockStatus('in_stock');
    setIsFeatured(false);
    setIsHidden(false);
    setSizes(['6', '7', '8', '9', '10']);
    setColours(['Black', 'Brown']);
    setImages([]);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setCategoryId(product.category_id);
    setDescription(product.description);
    setRetailPrice(product.retail_price);
    setWholesalePrice(product.wholesale_price);
    setRetailDiscount(product.retail_discount);
    setStockQuantity(product.stock_quantity);
    setStockStatus(product.stock_status);
    setIsFeatured(product.is_featured);
    setIsHidden(product.is_hidden);
    setSizes(product.sizes || []);
    setColours(product.colours || []);
    setImages(product.images || []);
    setFormError(null);
    setIsModalOpen(true);
  };

  // Image file upload handler with client-side auto-compression
  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsCompressingImage(true);
    try {
      for (const file of Array.from(files)) {
        const optimized = await optimizeImageFile(file, 1200, 0.82);
        setImages((prev) => [...prev, optimized]);
      }
    } catch (err) {
      console.error('Error optimizing image:', err);
    } finally {
      setIsCompressingImage(false);
      e.target.value = '';
    }
  };

  // Direct camera capture handler
  const handleCameraCapture = (dataUrl: string) => {
    setImages((prev) => [...prev, dataUrl]);
  };

  // Add image by URL
  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  // Delete individual image
  const handleDeleteImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  // Reorder images
  const handleMoveImage = (index: number, direction: 'up' | 'down') => {
    const newIdx = direction === 'up' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= images.length) return;
    const reordered = [...images];
    const temp = reordered[index];
    reordered[index] = reordered[newIdx];
    reordered[newIdx] = temp;
    setImages(reordered);
  };

  // Add Size / Colour
  const handleAddSize = () => {
    if (newSizeInput.trim() && !sizes.includes(newSizeInput.trim())) {
      setSizes([...sizes, newSizeInput.trim()]);
      setNewSizeInput('');
    }
  };

  const handleRemoveSize = (sizeToRemove: string) => {
    setSizes(sizes.filter((s) => s !== sizeToRemove));
  };

  const handleAddColour = () => {
    if (newColourInput.trim() && !colours.includes(newColourInput.trim())) {
      setColours([...colours, newColourInput.trim()]);
      setNewColourInput('');
    }
  };

  const handleRemoveColour = (colourToRemove: string) => {
    setColours(colours.filter((c) => c !== colourToRemove));
  };

  // Form Submit
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter a product name.');
      return;
    }
    if (retailPrice < 0) {
      setFormError('Retail price must be a valid positive amount.');
      return;
    }
    if (isSlipper && retailDiscount > 15) {
      setFormError('Slipper discount cannot exceed 15% as per store policy.');
      return;
    }

    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const productPayload = {
      name: name.trim(),
      slug: slug || `prod-${Date.now()}`,
      category_id: categoryId,
      description: description.trim(),
      retail_price: Number(retailPrice),
      wholesale_price: Number(wholesalePrice),
      retail_discount: Number(retailDiscount),
      stock_quantity: Number(stockQuantity),
      stock_status: stockStatus,
      is_featured: isFeatured,
      is_hidden: is_hidden,
      sizes,
      colours,
      images,
    };

    if (editingProduct) {
      const res = updateProduct(editingProduct.id, productPayload);
      if (!res.success) {
        setFormError(res.error || 'Failed to update product');
        return;
      }
    } else {
      const res = addProduct(productPayload);
      if (!res.success) {
        setFormError(res.error || 'Failed to add product');
        return;
      }
    }

    setIsModalOpen(false);
  };

  // Filtered Products for Table
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      searchTerm.trim() === '' ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategoryFilter === 'all' || p.category_id === selectedCategoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Product Management
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Add real footwear &amp; accessories, set retail and wholesale prices, manage photos and stock.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-[#c8102e] hover:bg-[#9e0c22] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>ADD PRODUCT</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by product name..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#c8102e]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
        </div>

        <div className="w-full sm:w-64">
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="w-full text-xs bg-gray-50 border border-gray-300 rounded-lg p-2 focus:outline-hidden focus:border-[#c8102e]"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider font-bold border-b border-gray-200">
                <tr>
                  <th className="py-3.5 px-4">Photo</th>
                  <th className="py-3.5 px-4">Product Name</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Retail Price</th>
                  <th className="py-3.5 px-4">Wholesale Price</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {filteredProducts.map((p) => {
                  const cat = categories.find((c) => c.id === p.category_id);
                  const isOutOfStock = p.stock_status === 'out_of_stock' || p.stock_quantity <= 0;

                  return (
                    <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                      {/* Photo */}
                      <td className="py-3 px-4">
                        <div className="relative w-12 h-12 rounded-lg bg-gray-50 border border-gray-200 overflow-hidden shrink-0">
                          {p.images && p.images.length > 0 ? (
                            <Image src={p.images[0]} alt="" fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center p-1 bg-gray-100">
                              <Package className="w-5 h-5 text-gray-300" />
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Name */}
                      <td className="py-3 px-4">
                        <p className="font-bold text-gray-900 text-sm">{p.name}</p>
                        <div className="flex items-center gap-2 mt-0.5 text-[10px] text-gray-400">
                          {p.is_featured && (
                            <span className="text-amber-700 font-bold bg-amber-50 px-1.5 py-0.2 rounded">
                              Featured
                            </span>
                          )}
                          {p.retail_discount > 0 && (
                            <span className="text-[#c8102e] font-bold">
                              {p.retail_discount}% Off
                            </span>
                          )}
                          {p.is_hidden && (
                            <span className="text-gray-500 font-semibold bg-gray-100 px-1.5 py-0.2 rounded">
                              Hidden
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3 px-4 text-gray-600">
                        <span className="font-semibold text-gray-800">{cat?.name || 'Unassigned'}</span>
                        {cat?.is_slipper && (
                          <span className="block text-[10px] text-red-600 font-bold">
                            Slipper (Offer Eligible)
                          </span>
                        )}
                      </td>

                      {/* Retail Price */}
                      <td className="py-3 px-4 font-black text-gray-900">
                        ₹{p.retail_price}
                      </td>

                      {/* Wholesale Price */}
                      <td className="py-3 px-4 font-semibold text-gray-700">
                        ₹{p.wholesale_price || '—'}
                      </td>

                      {/* Stock Quantity */}
                      <td className="py-3 px-4">
                        <span
                          className={`font-mono font-bold ${
                            p.stock_quantity <= 5 ? 'text-red-600' : 'text-gray-900'
                          }`}
                        >
                          {p.stock_quantity}
                        </span>
                      </td>

                      {/* Stock Status toggle */}
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => toggleProductStock(p.id)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors ${
                            isOutOfStock
                              ? 'bg-red-100 text-red-700 hover:bg-red-200'
                              : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          }`}
                          title="Click to toggle Stock Status"
                        >
                          {isOutOfStock ? 'OUT OF STOCK' : 'IN STOCK'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Toggle Hidden */}
                          <button
                            type="button"
                            onClick={() => toggleProductHidden(p.id)}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              p.is_hidden
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'text-gray-400 hover:text-gray-700 border-gray-200'
                            }`}
                            title={p.is_hidden ? 'Show Product on Store' : 'Hide Product from Store'}
                          >
                            {p.is_hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>

                          {/* Edit */}
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(p)}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete ${p.name}?`)) {
                                deleteProduct(p.id);
                              }
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors"
                            title="Delete Product"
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
        ) : (
          <div className="p-12 text-center space-y-3">
            <Package className="w-12 h-12 text-gray-300 mx-auto" />
            <h3 className="text-base font-bold text-gray-800">
              No products added yet.
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Your store catalog is ready and clean. Click the button below to add your real footwear and accessories.
            </p>
            <button
              onClick={handleOpenAdd}
              className="mt-2 inline-flex items-center gap-1.5 py-2.5 px-4 bg-[#c8102e] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add Your First Product</span>
            </button>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* PRODUCT ADD / EDIT MODAL FORM (Strictly matches Section 4 specs)           */}
      {/* ========================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 max-h-[92vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <h2 className="text-xl font-black text-gray-900">
                {editingProduct ? 'EDIT PRODUCT' : 'ADD PRODUCT'}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-5 text-xs">
              {/* Product Photos Upload Area */}
              <div className="space-y-2">
                <label className="block font-bold uppercase tracking-wider text-gray-700">
                  Upload Product Photos
                </label>

                {/* Upload & Camera Action Controls */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Live Camera Viewfinder Modal trigger */}
                    <button
                      type="button"
                      onClick={() => setIsCameraModalOpen(true)}
                      className="py-2.5 px-3.5 bg-[#c8102e] hover:bg-[#a50d26] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                      title="Open live camera / webcam viewfinder"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Take Photo (Camera / Webcam)</span>
                    </button>

                    {/* Native Device Direct Camera (Instant Camera shutter on Android/iOS) */}
                    <label className="cursor-pointer py-2.5 px-3.5 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors">
                      <Smartphone className="w-4 h-4 text-red-400" />
                      <span>Snap with Mobile Camera</span>
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        onChange={handleImageFileUpload}
                        className="hidden"
                      />
                    </label>

                    {/* Choose existing photo from gallery */}
                    <label className="cursor-pointer py-2.5 px-3.5 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-xl text-xs font-bold text-gray-800 flex items-center gap-1.5 transition-colors">
                      <Upload className="w-4 h-4 text-gray-600" />
                      <span>Upload Gallery</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Or image URL */}
                  <div className="flex gap-2 w-full">
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="Or enter image URL..."
                      className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="py-2.5 px-3 bg-gray-800 text-white rounded-xl font-bold shrink-0 text-xs"
                    >
                      Add URL
                    </button>
                  </div>

                  {isCompressingImage && (
                    <p className="text-[11px] text-[#c8102e] font-semibold animate-pulse">
                      Optimizing and compressing captured image...
                    </p>
                  )}
                </div>

                {/* Images list with reordering and deleting */}
                {images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-square rounded-xl bg-gray-50 border border-gray-200 overflow-hidden group shadow-xs"
                      >
                        <Image src={img} alt="" fill className="object-cover" />
                        {idx === 0 && (
                          <span className="absolute top-1 left-1 bg-[#c8102e] text-white text-[9px] font-bold px-1.5 py-0.2 rounded">
                            Primary
                          </span>
                        )}

                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1 p-1">
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() => handleMoveImage(idx, 'up')}
                              className="p-1 bg-white rounded text-gray-800"
                              title="Move forward"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                          )}
                          {idx < images.length - 1 && (
                            <button
                              type="button"
                              onClick={() => handleMoveImage(idx, 'down')}
                              className="p-1 bg-white rounded text-gray-800"
                              title="Move backward"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteImage(idx)}
                            className="p-1 bg-red-600 text-white rounded"
                            title="Delete photo"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Name */}
              <div>
                <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Men's Comfort Extra Soft Daily Chappals"
                  className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.is_slipper ? '(Slipper Offer Eligible)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Comfortable soft sole footwear, durable strap, water-resistant material..."
                  className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden"
                />
              </div>

              {/* Prices: Retail & Wholesale */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Retail Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={retailPrice}
                    onChange={(e) => setRetailPrice(Number(e.target.value))}
                    className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Wholesale Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={wholesalePrice}
                    onChange={(e) => setWholesalePrice(Number(e.target.value))}
                    placeholder="Separate wholesale rate"
                    className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-bold"
                  />
                </div>
              </div>

              {/* Retail Discount (Strictly Max 15% for Slippers per Section 6) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-bold uppercase tracking-wider text-gray-700">
                      Retail Discount (%)
                    </label>
                    {isSlipper && (
                      <span className="text-[10px] text-red-600 font-bold">
                        Max 15% for slippers
                      </span>
                    )}
                  </div>
                  <input
                    type="number"
                    min="0"
                    max={isSlipper ? 15 : 100}
                    value={retailDiscount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (isSlipper && val > 15) {
                        setRetailDiscount(15);
                      } else {
                        setRetailDiscount(val);
                      }
                    }}
                    className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(Number(e.target.value))}
                    className="w-full text-sm p-3 border border-gray-300 rounded-xl focus:border-[#c8102e] focus:outline-hidden font-bold"
                  />
                </div>
              </div>

              {/* Available Sizes */}
              <div>
                <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Available Sizes
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {sizes.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 px-2.5 py-1 rounded-lg font-bold"
                    >
                      <span>{s}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSize(s)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSizeInput}
                    onChange={(e) => setNewSizeInput(e.target.value)}
                    placeholder="e.g. 7 or Free Size"
                    className="p-2 border border-gray-300 rounded-lg flex-1 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddSize}
                    className="py-2 px-3 bg-gray-800 text-white rounded-lg font-bold"
                  >
                    Add Size
                  </button>
                </div>
              </div>

              {/* Available Colours */}
              <div>
                <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Available Colours
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {colours.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 px-2.5 py-1 rounded-lg font-bold"
                    >
                      <span>{c}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveColour(c)}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newColourInput}
                    onChange={(e) => setNewColourInput(e.target.value)}
                    placeholder="e.g. Blue, Tan"
                    className="p-2 border border-gray-300 rounded-lg flex-1 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddColour}
                    className="py-2 px-3 bg-gray-800 text-white rounded-lg font-bold"
                  >
                    Add Colour
                  </button>
                </div>
              </div>

              {/* Featured & Stock Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Stock Status
                  </label>
                  <select
                    value={stockStatus}
                    onChange={(e) => setStockStatus(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-gray-300 rounded-xl bg-white"
                  >
                    <option value="in_stock">In Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 pt-5">
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-800">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="w-4 h-4 text-[#c8102e] rounded border-gray-300"
                    />
                    <span>Featured Product (Yes/No)</span>
                  </label>
                </div>
              </div>

              {/* Save Product Action */}
              <div className="pt-4 border-t border-gray-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-3 px-5 text-gray-700 font-bold bg-gray-100 rounded-xl hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-3 px-6 bg-[#c8102e] hover:bg-[#9e0c22] text-white font-extrabold text-sm rounded-xl shadow-md transition-colors"
                >
                  SAVE PRODUCT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Live Camera Viewfinder Modal */}
      <CameraCaptureModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onCapture={handleCameraCapture}
      />
    </div>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-gray-500">Loading products dashboard...</div>}>
      <AdminProductsContent />
    </Suspense>
  );
}
