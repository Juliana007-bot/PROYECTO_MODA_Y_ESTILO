import { useState, useEffect } from 'react';
import { LogOut, User as UserIcon, ShoppingBag, Filter } from 'lucide-react';
import { User, Product } from '../App';
import { ProductCard } from './ProductCard';
import { UserProfile } from './UserProfile';
import { ProductDetail } from './ProductDetail';

// Mock products
const mockProducts: Product[] = [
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

// Mock categories
const mockCategories = ['Todas', 'Camisas', 'Pantalones', 'Chaquetas'];

interface UserDashboardProps {
  user: User;
  onLogout: () => void;
}

export function UserDashboard({ 
  user, 
  onLogout
}: UserDashboardProps) {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [showProfile, setShowProfile] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    // Filter products by category
    if (selectedCategory === 'Todas') {
      setProducts(mockProducts);
    } else {
      setProducts(mockProducts.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-purple-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-8 h-8" />
              <h1 className="text-white">Moda y Estilo</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-500 transition-colors"
              >
                <UserIcon className="w-5 h-5" />
                <span>{user.name}</span>
              </button>
              
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-purple-800 rounded-lg hover:bg-purple-900 transition-colors"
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

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Category Navigation */}
      <div className="bg-purple-600 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 py-4 overflow-x-auto">
            <Filter className="w-5 h-5 text-white flex-shrink-0" />
            {mockCategories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-white text-purple-700'
                    : 'bg-purple-500 text-white hover:bg-purple-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-purple-900">
            {selectedCategory === 'Todas' ? 'Todos los Productos' : selectedCategory}
          </h2>
          <p className="text-purple-700">
            {products.length} {products.length === 1 ? 'producto' : 'productos'} disponibles
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              onViewDetails={() => setSelectedProduct(product)}
            />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-purple-700">No hay productos en esta categoría</p>
          </div>
        )}
      </main>
    </div>
  );
}