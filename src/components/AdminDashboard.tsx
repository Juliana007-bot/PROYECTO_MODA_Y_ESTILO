import { useState } from 'react';
import { LogOut, User as UserIcon, ShoppingBag, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { User, Product } from '../App';
import { ProductCard } from './ProductCard';
import { UserProfile } from './UserProfile';
import { ProductForm } from './ProductForm';
import { ProductDetail } from './ProductDetail';

// Mock products (same as UserDashboard)
const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Camisa Elegante Blanca',
    price: 45.99,
    category: 'Camisas',
    description: 'Camisa de algodón premium para ocasiones formales',
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80',
    stock: 25
  },
  {
    id: '2',
    name: 'Pantalón Casual Negro',
    price: 65.00,
    category: 'Pantalones',
    description: 'Pantalón cómodo para uso diario',
    imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80',
    stock: 15
  },
  {
    id: '4',
    name: 'Camisa Denim Casual',
    price: 42.00,
    category: 'Camisas',
    description: 'Camisa de mezclilla versátil',
    imageUrl: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500&q=80',
    stock: 30
  },
  {
    id: '5',
    name: 'Chaqueta de Cuero',
    price: 125.00,
    category: 'Chaquetas',
    description: 'Chaqueta de cuero genuino estilo clásico',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80',
    stock: 8
  },
  {
    id: '7',
    name: 'Pantalón de Lino',
    price: 52.00,
    category: 'Pantalones',
    description: 'Pantalón fresco de lino para verano',
    imageUrl: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500&q=80',
    stock: 20
  }
];

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

export function AdminDashboard({ 
  user, 
  onLogout
}: AdminDashboardProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showProfile, setShowProfile] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('list');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleCreateProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    };
    setProducts([...products, newProduct]);
    setShowProductForm(false);
  };

  const handleUpdateProduct = (product: Omit<Product, 'id'>) => {
    if (editingProduct) {
      setProducts(products.map(p => 
        p.id === editingProduct.id ? { ...product, id: editingProduct.id } : p
      ));
      setEditingProduct(null);
      setShowProductForm(false);
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleCancelForm = () => {
    setShowProductForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-purple-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-8 h-8" />
              <div>
                <h1 className="text-white">Panel de Administración</h1>
                <p className="text-purple-200">Gestión de Productos</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-700 rounded-lg hover:bg-purple-600 transition-colors"
              >
                <UserIcon className="w-5 h-5" />
                <span>{user.name}</span>
              </button>
              
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-purple-900 rounded-lg hover:bg-purple-950 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Salir</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Modal */}
      {showProfile && (
        <UserProfile user={user} onClose={() => setShowProfile(false)} />
      )}

      {/* Product Form Modal */}
      {showProductForm && (
        <ProductForm
          product={editingProduct}
          onSave={editingProduct ? handleUpdateProduct : handleCreateProduct}
          onCancel={handleCancelForm}
        />
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-purple-900">Productos</h2>
            <p className="text-purple-700">
              {products.length} {products.length === 1 ? 'producto' : 'productos'} en inventario
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setViewMode(viewMode === 'list' ? 'cards' : 'list')}
              className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
            >
              <Eye className="w-5 h-5" />
              <span>{viewMode === 'list' ? 'Vista Tarjetas' : 'Vista Lista'}</span>
            </button>
            
            <button
              onClick={() => {
                setEditingProduct(null);
                setShowProductForm(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Producto</span>
            </button>
          </div>
        </div>

        {/* Products View */}
        {viewMode === 'list' ? (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-purple-200">
            <table className="w-full">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left">Producto</th>
                  <th className="px-6 py-3 text-left">Categoría</th>
                  <th className="px-6 py-3 text-left">Precio</th>
                  <th className="px-6 py-3 text-left">Stock</th>
                  <th className="px-6 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr
                    key={product.id}
                    className={`${
                      index % 2 === 0 ? 'bg-purple-50' : 'bg-white'
                    } hover:bg-purple-100 transition-colors`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <p className="text-purple-900">{product.name}</p>
                          <p className="text-purple-600">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-purple-900">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full ${
                        product.stock > 20 ? 'bg-green-100 text-green-800' :
                        product.stock > 10 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {product.stock} unidades
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEditClick(product)}
                          className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="relative">
                <ProductCard 
                  product={product}
                  onViewDetails={() => setSelectedProduct(product)}
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => handleEditClick(product)}
                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {products.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border-2 border-purple-200">
            <p className="text-purple-700">No hay productos en el inventario</p>
          </div>
        )}
      </main>
    </div>
  );
}