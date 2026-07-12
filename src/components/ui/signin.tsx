import React, { createContext, useContext, useState, useEffect } from 'react';
import { Button } from './button';
import { LogIn, User, Mail, ShieldAlert } from 'lucide-react';

// Simulated Auth Context
interface AuthContextType {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: () => void;
  logout: () => void;
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('nexus_auth') === 'true';
  });
  
  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    const saved = localStorage.getItem('nexus_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [showModal, setShowModal] = useState(false);

  const login = () => {
    const defaultUser = { name: 'Joan Lázaro', email: 'joanlazaro83@gmail.com' };
    setIsAuthenticated(true);
    setUser(defaultUser);
    localStorage.setItem('nexus_auth', 'true');
    localStorage.setItem('nexus_user', JSON.stringify(defaultUser));
    setShowModal(false);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('nexus_auth');
    localStorage.removeItem('nexus_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, showModal, setShowModal }}>
      {children}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 rounded-full bg-violet-600/15 text-violet-400">
                <LogIn className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">Acceso instantáneo a NexusAI</h2>
              <p className="text-sm text-slate-400">
                Inicia sesión de forma segura para crear tus Superagentes IA, generar apps y retirar ingresos.
              </p>
              
              <div className="w-full space-y-3 pt-4">
                <div className="flex items-center gap-3 p-3 bg-slate-800/40 border border-slate-700/50 rounded-xl">
                  <User className="w-5 h-5 text-violet-400" />
                  <div className="text-left">
                    <div className="text-xs text-slate-500">Nombre de usuario</div>
                    <div className="text-sm font-medium">Joan Lázaro</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-slate-800/40 border border-slate-700/50 rounded-xl">
                  <Mail className="w-5 h-5 text-violet-400" />
                  <div className="text-left">
                    <div className="text-xs text-slate-500">Correo Electrónico</div>
                    <div className="text-sm font-medium">joanlazaro83@gmail.com</div>
                  </div>
                </div>
              </div>

              <div className="w-full pt-4 flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button className="flex-1 bg-violet-600 hover:bg-violet-500 text-white" onClick={login}>
                  Ingresar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Stubs to match the user imports seamlessly
export function Authenticated({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : null;
}

export function Unauthenticated({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? <>{children}</> : null;
}

export function SignInButton() {
  const { setShowModal } = useAuth();
  return (
    <Button 
      size="sm" 
      onClick={() => setShowModal(true)} 
      className="cursor-pointer bg-violet-600 hover:bg-violet-500 text-white text-sm"
    >
      Iniciar Sesión
    </Button>
  );
}
