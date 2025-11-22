import { User } from '../App';
import { X, Mail, MapPin, Shield } from 'lucide-react';

interface UserProfileProps {
  user: User;
  onClose: () => void;
}

export function UserProfile({ user, onClose }: UserProfileProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border-4 border-purple-600">
        <div className="bg-purple-600 text-white p-6 rounded-t-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white">Mi Perfil</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-purple-700 rounded-full flex items-center justify-center">
              <span className="text-white">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <h3 className="text-white">{user.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Shield className="w-4 h-4" />
                <span className="text-purple-200">{user.role}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-purple-600" />
              <span className="text-purple-900">Email</span>
            </div>
            <p className="text-purple-700 ml-8">{user.email}</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              <span className="text-purple-900">Dirección</span>
            </div>
            <p className="text-purple-700 ml-8">{user.address}</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-purple-600" />
              <span className="text-purple-900">Rol</span>
            </div>
            <p className="text-purple-700 ml-8">{user.role}</p>
          </div>
        </div>
        
        <div className="p-6 pt-0">
          <button
            onClick={onClose}
            className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
