import { AlertCircle, TrendingDown, Package, Search } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  sku?: string;
  description?: string;
}

const SAMPLE_PRODUCTS: Product[] = [
  { id: 1, name: "Coffee", price: 4.99, category: "Beverages", stock: 45, sku: "BEV-001", description: "Fresh brewed coffee" },
  { id: 2, name: "Espresso", price: 3.99, category: "Beverages", stock: 32, sku: "BEV-002", description: "Strong espresso shot" },
  { id: 3, name: "Cappuccino", price: 5.99, category: "Beverages", stock: 28, sku: "BEV-003", description: "Cappuccino with steamed milk" },
  { id: 4, name: "Croissant", price: 3.50, category: "Pastries", stock: 15, sku: "PAS-001", description: "Buttery croissant" },
  { id: 5, name: "Muffin", price: 4.00, category: "Pastries", stock: 5, sku: "PAS-002", description: "Chocolate chip muffin" },
  { id: 6, name: "Sandwich", price: 7.99, category: "Food", stock: 18, sku: "FOO-001", description: "Delicious sandwich" },
  { id: 7, name: "Salad", price: 8.99, category: "Food", stock: 8, sku: "FOO-002", description: "Fresh garden salad" },
  { id: 8, name: "Juice", price: 3.99, category: "Beverages", stock: 35, sku: "BEV-004", description: "Fresh squeezed juice" },
];

type StockFilter = 'all' | 'low' | 'medium' | 'high' | 'out';

export default function Inventory() {
  const [products] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  const getStockStatus = (stock: number) => {
    if (stock === 0) return 'out';
    if (stock < 10) return 'low';
    if (stock < 25) return 'medium';
    return 'high';
  };

  const getStockColor = (status: string) => {
    switch (status) {
      case 'out':
        return 'bg-destructive/10 text-destructive border-destructive/30';
      case 'low':
        return 'bg-accent/10 text-accent border-accent/30';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'high':
        return 'bg-secondary/10 text-secondary border-secondary/30';
      default:
        return '';
    }
  };

  const getStockLabel = (status: string) => {
    switch (status) {
      case 'out':
        return 'Out of Stock';
      case 'low':
        return 'Low Stock';
      case 'medium':
        return 'Medium Stock';
      case 'high':
        return 'Healthy Stock';
      default:
        return '';
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const status = getStockStatus(product.stock);
    const matchesStock = stockFilter === 'all' || status === stockFilter;

    return matchesSearch && matchesCategory && matchesStock;
  });

  const totalValue = filteredProducts.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStockCount = filteredProducts.filter(p => getStockStatus(p.stock) === 'low').length;
  const outOfStockCount = filteredProducts.filter(p => getStockStatus(p.stock) === 'out').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
          Inventory Management
        </h1>
        <p className="text-body-md text-muted-foreground mt-2">
          Track and manage your product stock levels
        </p>
      </div>

      {/* Alert Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {outOfStockCount > 0 && (
          <div className="bg-destructive/10 border-2 border-destructive/30 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="text-destructive flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-semibold text-destructive">{outOfStockCount} Out of Stock</p>
              <p className="text-body-sm text-destructive/70">Reorder immediately</p>
            </div>
          </div>
        )}
        {lowStockCount > 0 && (
          <div className="bg-accent/10 border-2 border-accent/30 rounded-xl p-4 flex items-start gap-3">
            <TrendingDown className="text-accent flex-shrink-0 mt-1" size={20} />
            <div>
              <p className="font-semibold text-accent">{lowStockCount} Low Stock</p>
              <p className="text-body-sm text-accent/70">Consider reordering soon</p>
            </div>
          </div>
        )}
        <div className="bg-secondary/10 border-2 border-secondary/30 rounded-xl p-4 flex items-start gap-3">
          <Package className="text-secondary flex-shrink-0 mt-1" size={20} />
          <div>
            <p className="font-semibold text-secondary">${totalValue.toFixed(2)}</p>
            <p className="text-body-sm text-secondary/70">Total inventory value</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-body-sm font-semibold text-foreground mb-2">Search</label>
            <div className="flex items-center gap-2 bg-input px-3 py-2 rounded-lg border border-border">
              <Search size={18} className="text-muted-foreground" />
              <input
                type="text"
                placeholder="Product name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-body-sm font-semibold text-foreground mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
            >
              {(categories as string[]).map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div>
            <label className="block text-body-sm font-semibold text-foreground mb-2">Stock Level</label>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as StockFilter)}
              className="w-full px-3 py-2 rounded-lg border-2 border-border bg-input text-foreground focus:border-accent focus:outline-none"
            >
              <option value="all">All Stock Levels</option>
              <option value="high">Healthy Stock</option>
              <option value="medium">Medium Stock</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-card text-card-foreground rounded-2xl shadow-sm overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left py-4 px-6 text-foreground font-semibold">Product</th>
              <th className="text-left py-4 px-6 text-foreground font-semibold">Category</th>
              <th className="text-left py-4 px-6 text-foreground font-semibold">SKU</th>
              <th className="text-left py-4 px-6 text-foreground font-semibold">Price</th>
              <th className="text-left py-4 px-6 text-foreground font-semibold">Stock</th>
              <th className="text-left py-4 px-6 text-foreground font-semibold">Status</th>
              <th className="text-left py-4 px-6 text-foreground font-semibold">Value</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const status = getStockStatus(product.stock);
                const value = product.price * product.stock;
                return (
                  <tr key={product.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-semibold text-foreground">{product.name}</p>
                        <p className="text-body-sm text-muted-foreground">{product.description}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-body-sm text-muted-foreground">{product.sku}</td>
                    <td className="py-4 px-6">
                      <p className="text-accent font-semibold">${product.price.toFixed(2)}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-foreground">{product.stock} units</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStockColor(status)}`}>
                        {getStockLabel(status)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-semibold text-foreground">${value.toFixed(2)}</p>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="py-12 px-6 text-center">
                  <p className="text-muted-foreground">No products found matching your filters</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm">
          <p className="text-body-sm text-muted-foreground mb-2">Total Products</p>
          <p className="text-3xl text-foreground font-semibold">{filteredProducts.length}</p>
        </div>
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm">
          <p className="text-body-sm text-muted-foreground mb-2">Total Units</p>
          <p className="text-3xl text-foreground font-semibold">{filteredProducts.reduce((sum, p) => sum + p.stock, 0)}</p>
        </div>
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm">
          <p className="text-body-sm text-muted-foreground mb-2">Avg Price</p>
          <p className="text-3xl text-accent font-semibold">
            ${(filteredProducts.reduce((sum, p) => sum + p.price, 0) / filteredProducts.length || 0).toFixed(2)}
          </p>
        </div>
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm">
          <p className="text-body-sm text-muted-foreground mb-2">Total Value</p>
          <p className="text-3xl text-secondary font-semibold">${totalValue.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
