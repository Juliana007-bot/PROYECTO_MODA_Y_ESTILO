import { Product } from '../App';
import { Tag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onViewDetails?: () => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow border-2 border-purple-200">
      <div className="aspect-square overflow-hidden bg-purple-50">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Tag className="w-4 h-4 text-purple-600" />
          <span className="text-purple-600">{product.category}</span>
        </div>
        
        <h3 className="text-purple-900 mb-2">{product.name}</h3>
        
        <p className="text-purple-700 mb-4">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-purple-900">${product.price.toFixed(2)}</span>
          <button 
            onClick={onViewDetails}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Ver Detalles
          </button>
        </div>
      </div>
    </div>
  );
}