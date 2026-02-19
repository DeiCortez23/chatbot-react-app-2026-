import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MessageSquare, User, LogOut, Shield, Layers, Menu, X } from "lucide-react";
import { User as UserEntity } from "@/entities/User";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import gobiImage from "@/assets/logo.png";


export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Función para cargar usuario que puede ser llamada desde otros componentes
  const loadUser = async () => {
    try {
      const user = await UserEntity.me();
      setCurrentUser(user);
      return user;
    } catch (error) {
      console.log("Usuario no autenticado");
      setCurrentUser(null);
      return null;
    }
  };

  useEffect(() => {
    loadUser();
    
    // Escuchar cambios en localStorage para actualizar en tiempo real
    const handleStorageChange = () => {
      loadUser();
    };

    window.addEventListener('storage', handleStorageChange);
    // También escuchar un evento personalizado que dispararemos al guardar
    window.addEventListener('userUpdated', loadUser);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userUpdated', loadUser);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await UserEntity.logout();
      setCurrentUser(null);
      navigate("/");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const handleLogin = async () => {
    try {
      const user = await UserEntity.login();
      setCurrentUser(user);
      navigate("/miperfil");
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
    }
  };

  const navigationItems = [
    {
      title: "Niveles de Seguridad",
      url: "/niveles",
      icon: Layers,
    },
    {
      title: "Chat GOBi",
      url: "/chat",
      icon: MessageSquare,
    },
    {
      title: "Mi Perfil",
      url: "/miperfil",
      icon: User,
    },
  ];

  const getNivelBadgeColor = (nivel) => {
    const colors = {
      1: "bg-purple-500",
      2: "bg-cyan-500",
      3: "bg-teal-500",
      4: "bg-lime-500",
      5: "bg-orange-500",
      6: "bg-red-500",
      7: "bg-rose-600",
      8: "bg-emerald-600",
    };
    return colors[nivel] || colors[1];
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex">
      {/* Sidebar para desktop */}
      <div className="hidden md:flex flex-col w-64 bg-[#0d0d0d] border-r border-gray-800 fixed h-screen">
        {/* Header */}
            <div className="p-6 border-b border-gray-800">
      <div className="flex items-center gap-4">
        {/* Logo GOBi */}
        <div className="w-16 h-16 rounded-xl border-2 border-emerald-500 bg-emerald-500/10 flex items-center justify-center overflow-hidden shadow-lg">
          <img
            src={gobiImage}
            alt="GOBi Logo"
            className="w-14 h-14 object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Título y subtítulo */}
        <div>
          <p className="text-sm text-gray-500 font-mono">
            SISTEMA DE CHATBOOT
          </p>
        </div>
      </div>
    </div>

        {/* Navigation */}
        <div className="flex-1 p-4 overflow-y-auto">
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.title}
                to={item.url}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-mono text-sm ${
                  location.pathname === item.url
                    ? "bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-500"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium uppercase tracking-wider">{item.title}</span>
              </Link>
            ))}
          </nav>

          {/* User Info */}
          {currentUser && (
            <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">NIVEL DE ACCESO</span>
              </div>
              <Badge className={`${getNivelBadgeColor(currentUser.nivel_acceso)} text-white border-none px-3 py-1.5 font-mono text-sm font-bold w-full justify-center`}>
                NIVEL {currentUser.nivel_acceso}
              </Badge>
              <p className="text-xs text-gray-500 mt-2 text-center font-mono">{currentUser.nombre_nivel}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800">
          {currentUser ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-900 rounded-lg">
                <div className="w-10 h-10 bg-emerald-500/20 border-2 border-emerald-500 rounded-lg flex items-center justify-center">
                  <span className="text-emerald-400 font-bold text-sm">
                    {currentUser.full_name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white text-sm truncate font-mono">{currentUser.full_name}</p>
                  <p className="text-xs text-gray-400 truncate font-mono">{currentUser.email}</p>
                </div>
              </div>
              <Button
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-mono text-sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                CERRAR SESIÓN
              </Button>
            </div>
          ) : (
            <Button
              onClick={handleLogin}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-mono"
            >
              INICIAR SESIÓN
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 min-h-screen">
        {/* Mobile Header */}
        <header className="bg-[#0d0d0d] border-b border-gray-800 p-4 md:hidden sticky top-0 z-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 text-emerald-400 hover:bg-gray-800 rounded-lg"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-emerald-400" />
                <h1 className="text-lg font-bold text-emerald-400 font-mono">GOBi</h1>
              </div>
            </div>
            {currentUser && (
              <Badge className={`${getNivelBadgeColor(currentUser.nivel_acceso)} text-white font-mono text-xs`}>
                NIVEL {currentUser.nivel_acceso}
              </Badge>
            )}
          </div>
        </header>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="md:hidden fixed inset-0 z-40">
            <div 
              className="absolute inset-0 bg-black bg-opacity-50"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-80 bg-[#0d0d0d] border-r border-gray-800 overflow-y-auto">
              <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-emerald-400" />
                  <div>
                    <h2 className="font-bold text-lg text-emerald-400">GOBi</h2>
                    <p className="text-xs text-gray-500 font-mono">SISTEMA DE SEGURIDAD</p>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="p-4 space-y-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.title}
                    to={item.url}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-mono text-sm ${
                      location.pathname === item.url
                        ? "bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-500"
                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium uppercase tracking-wider">{item.title}</span>
                  </Link>
                ))}
              </nav>

              {/* User Info Mobile */}
              {currentUser && (
                <div className="p-4 border-t border-gray-800">
                  <div className="flex items-center gap-3 p-3 bg-gray-900 rounded-lg">
                    <div className="w-10 h-10 bg-emerald-500/20 border-2 border-emerald-500 rounded-lg flex items-center justify-center">
                      <span className="text-emerald-400 font-bold text-sm">
                        {currentUser.full_name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm truncate font-mono">{currentUser.full_name}</p>
                      <p className="text-xs text-gray-400 truncate font-mono">{currentUser.email}</p>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-gray-900 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">NIVEL DE ACCESO</span>
                    </div>
                    <Badge className={`${getNivelBadgeColor(currentUser.nivel_acceso)} text-white border-none px-3 py-1.5 font-mono text-sm font-bold w-full justify-center`}>
                      NIVEL {currentUser.nivel_acceso}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-2 text-center font-mono">{currentUser.nombre_nivel}</p>
                  </div>
                  <Button
                    onClick={handleLogout}
                    className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white font-mono text-sm"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    CERRAR SESIÓN
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="min-h-screen bg-[#1a1a1a]">
          {children}
        </main>
      </div>
    </div>
  );
}