import { useState } from 'react';
import { X, Plus } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: {
    name: string;
    category: string;
    price: number;
    stock: number;
    sku: string;
    description: string;
  }) => void;
}

export default function AddProductModal({ isOpen, onClose, onAddProduct }: AddProductModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    sku: '',
    description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.stock || parseInt(formData.stock) < 0) newErrors.stock = 'Valid stock quantity is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    onAddProduct({
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      sku: formData.sku,
      description: formData.description,
    });

    // Reset form
    setFormData({
      name: '',
      category: '',
      price: '',
      stock: '',
      sku: '',
      description: '',
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card text-card-foreground rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border flex items-center justify-between p-6">
          <h2 className="text-2xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            Add New Product
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Name */}
            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Espresso Coffee"
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors font-body ${
                  errors.name
                    ? 'border-destructive bg-destructive/5'
                    : 'border-border bg-input hover:border-accent/50 focus:border-accent focus:outline-none'
                }`}
              />
              {errors.name && <p className="text-destructive text-body-sm mt-1">{errors.name}</p>}
            </div>

            {/* SKU */}
            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">
                SKU (Stock Keeping Unit) *
              </label>
              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="e.g., ESP-001"
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors font-body ${
                  errors.sku
                    ? 'border-destructive bg-destructive/5'
                    : 'border-border bg-input hover:border-accent/50 focus:border-accent focus:outline-none'
                }`}
              />
              {errors.sku && <p className="text-destructive text-body-sm mt-1">{errors.sku}</p>}
            </div>

            {/* Category */}
            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors font-body ${
                  errors.category
                    ? 'border-destructive bg-destructive/5'
                    : 'border-border bg-input hover:border-accent/50 focus:border-accent focus:outline-none'
                }`}
              >
                <option value="">Select a category</option>
                <option value="Beverages">Beverages</option>
                <option value="Pastries">Pastries</option>
                <option value="Sandwiches">Sandwiches</option>
                <option value="Desserts">Desserts</option>
                <option value="Snacks">Snacks</option>
                <option value="Other">Other</option>
              </select>
              {errors.category && <p className="text-destructive text-body-sm mt-1">{errors.category}</p>}
            </div>

            {/* Price */}
            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors font-body ${
                  errors.price
                    ? 'border-destructive bg-destructive/5'
                    : 'border-border bg-input hover:border-accent/50 focus:border-accent focus:outline-none'
                }`}
              />
              {errors.price && <p className="text-destructive text-body-sm mt-1">{errors.price}</p>}
            </div>

            {/* Stock Quantity */}
            <div>
              <label className="block text-body-sm font-semibold text-foreground mb-2">
                Stock Quantity *
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="0"
                min="0"
                className={`w-full px-4 py-3 rounded-lg border-2 transition-colors font-body ${
                  errors.stock
                    ? 'border-destructive bg-destructive/5'
                    : 'border-border bg-input hover:border-accent/50 focus:border-accent focus:outline-none'
                }`}
              />
              {errors.stock && <p className="text-destructive text-body-sm mt-1">{errors.stock}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-body-sm font-semibold text-foreground mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description..."
              rows={4}
              className={`w-full px-4 py-3 rounded-lg border-2 transition-colors font-body resize-none ${
                errors.description
                  ? 'border-destructive bg-destructive/5'
                  : 'border-border bg-input hover:border-accent/50 focus:border-accent focus:outline-none'
              }`}
            />
            {errors.description && <p className="text-destructive text-body-sm mt-1">{errors.description}</p>}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-full border-2 border-border text-foreground font-semibold transition-all duration-300 hover:bg-muted/50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-sylla-primary flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
