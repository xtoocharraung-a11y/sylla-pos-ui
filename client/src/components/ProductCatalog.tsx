import { Plus, Edit2, Trash2, Search } from "lucide-react";
import { useState } from "react";
import AddProductModal from "./AddProductModal";
import EditProductModal from "./EditProductModal";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  sku?: string;
  description?: string;
}

/**
 * ProductCatalog Component - Sylla POS
 * Warm Professional Design
 * - Product inventory management
 * - Add, edit, delete products
 * - Search and filter functionality
 */

const SAMPLE_PRODUCTS: Product[] = [
  { id: 1, name: "Coffee", price: 4.99, category: "Beverages", stock: 45, sku: "BEV-001", description: "Fresh brewed coffee" },
  { id: 2, name: "Espresso", price: 3.99, category: "Beverages", stock: 32, sku: "BEV-002", description: "Strong espresso shot" },
  { id: 3, name: "Cappuccino", price: 5.99, category: "Beverages", stock: 28, sku: "BEV-003", description: "Cappuccino with steamed milk" },
  { id: 4, name: "Croissant", price: 3.50, category: "Pastries", stock: 15, sku: "PAS-001", description: "Buttery croissant" },
  { id: 5, name: "Muffin", price: 4.00, category: "Pastries", stock: 22, sku: "PAS-002", description: "Chocolate chip muffin" },
  { id: 6, name: "Sandwich", price: 7.99, category: "Food", stock: 18, sku: "FOO-001", description: "Delicious sandwich" },
  { id: 7, name: "Salad", price: 8.99, category: "Food", stock: 12, sku: "FOO-002", description: "Fresh garden salad" },
  { id: 8, name: "Juice", price: 3.99, category: "Beverages", stock: 35, sku: "BEV-004", description: "Fresh squeezed juice" },
];

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLowStockColor = (stock: number) => {
    if (stock < 10) return "text-destructive";
    if (stock < 20) return "text-accent";
    return "text-secondary";
  };

  const handleAddProduct = (newProduct: {
    name: string;
    category: string;
    price: number;
    stock: number;
    sku: string;
    description: string;
  }) => {
    const product: Product = {
      id: Math.max(...products.map(p => p.id), 0) + 1,
      ...newProduct,
    };
    setProducts([...products, product]);
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleSaveProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-4xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Product Catalog</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-sylla-primary flex items-center gap-2"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center gap-3 bg-muted px-4 py-3 rounded-lg">
          <Search size={20} className="text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent outline-none font-body text-foreground placeholder-muted-foreground"
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-card text-card-foreground rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-8 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-6 text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Product</th>
              <th className="text-left py-4 px-6 text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Category</th>
              <th className="text-left py-4 px-6 text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Price</th>
              <th className="text-left py-4 px-6 text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Stock</th>
              <th className="text-left py-4 px-6 text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr
                key={product.id}
                className="border-b border-border hover:bg-muted/30 transition-colors duration-200"
              >
                <td className="py-4 px-6">
                  <p className="font-body font-semibold text-foreground">{product.name}</p>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold">
                    {product.category}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <p className="text-accent" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>${product.price.toFixed(2)}</p>
                </td>
                <td className={`py-4 px-6 font-body font-semibold ${getLowStockColor(product.stock)}`}>
                  {product.stock} units
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Edit2 size={18} className="text-muted-foreground" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} className="text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <p className="text-body-sm text-muted-foreground mb-2">Total Products</p>
          <p className="text-4xl text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{products.length}</p>
        </div>
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <p className="text-body-sm text-muted-foreground mb-2">Total Value</p>
          <p className="text-4xl text-accent" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            ${(products.reduce((sum, p) => sum + p.price * p.stock, 0)).toFixed(2)}
          </p>
        </div>
        <div className="bg-card text-card-foreground rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <p className="text-body-sm text-muted-foreground mb-2">Low Stock Items</p>
          <p className="text-4xl text-destructive" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            {products.filter((p) => p.stock < 10).length}
          </p>
        </div>
      </div>

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProduct={handleAddProduct}
      />

      {/* Edit Product Modal */}
      {selectedProduct && (
        <EditProductModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedProduct(null);
          }}
          product={selectedProduct}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
}
