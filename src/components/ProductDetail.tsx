import { X, Tag, DollarSign, Package } from 'lucide-react';
import { Product } from '../App';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl border-4 border-purple-600 max-h-[90vh] overflow-y-auto">
        <div className="bg-purple-600 text-white p-6 rounded-t-xl sticky top-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6" />
              <h2 className="text-white">Detalles del Producto</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-xl border-4 border-purple-200">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
              <p className="text-purple-900 mb-2">Características:</p>
              <ul className="space-y-2 text-purple-700">
                <li>✓ Material de alta calidad</li>
                <li>✓ Diseño moderno y elegante</li>
                <li>✓ Disponible en varias tallas</li>
                <li>✓ Fácil cuidado y mantenimiento</li>
              </ul>
            </div>
          </div>
          
          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-purple-900 mb-2">{product.name}</h3>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-purple-600" />
                <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full">
                  {product.category}
                </span>
              </div>
            </div>
            
            <div className="bg-purple-100 p-6 rounded-xl border-2 border-purple-300">
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-6 h-6 text-purple-700" />
                <span className="text-purple-900">Precio</span>
              </div>
              <p className="text-purple-900">${product.price.toFixed(2)}</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
              <h4 className="text-purple-900 mb-3">Descripción</h4>
              <p className="text-purple-700 leading-relaxed">{product.description}</p>
              <p className="text-purple-600 mt-4">
                Este producto es perfecto para cualquier ocasión. Confeccionado con materiales 
                de primera calidad, garantiza comodidad y estilo. Combina fácilmente con otras 
                prendas de tu guardarropa.
              </p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-200">
              <h4 className="text-purple-900 mb-3">Tallas Disponibles</h4>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button
                    key={size}
                    className="px-4 py-2 bg-white border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 pt-0">
          <div className="bg-purple-50 p-4 rounded-xl border-2 border-purple-200">
            <h4 className="text-purple-900 mb-2">Información de Envío</h4>
            <p className="text-purple-700">
              ✓ Envío gratis en compras superiores a $100<br />
              ✓ Entrega estimada: 3-5 días hábiles<br />
              ✓ Devoluciones gratis dentro de 30 días
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}