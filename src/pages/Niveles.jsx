import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Shield, Lock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import ChatWidget from "@/components/chat/ChatWidget";

// Colores estandarizados para todos los niveles
const NIVELES_COLORS = {
  1: { bg: "bg-purple-500", shadow: "shadow-purple-500/50" },
  2: { bg: "bg-cyan-500", shadow: "shadow-cyan-500/50" },
  3: { bg: "bg-teal-500", shadow: "shadow-teal-500/50" },
  4: { bg: "bg-lime-500", shadow: "shadow-lime-500/50" },
  5: { bg: "bg-orange-500", shadow: "shadow-orange-500/50" },
  6: { bg: "bg-red-500", shadow: "shadow-red-500/50" },
  7: { bg: "bg-rose-600", shadow: "shadow-rose-600/50" },
  8: { bg: "bg-emerald-600", shadow: "shadow-emerald-600/50" }
};

export default function Niveles() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedNivel, setSelectedNivel] = useState(null);
  const [nivelActivo, setNivelActivo] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const user = await User.me();
      setCurrentUser(user);
      setSelectedNivel(user.nivel_acceso);
      setNivelActivo(user.nivel_acceso);
    } catch (error) {
      console.error("Error loading user:", error);
    }
    setLoading(false);
  };

  const handleNivelClick = async (nivelSeleccionado) => {
    if (nivelSeleccionado === nivelActivo) return;
    
    setLoading(true);
    try {
      // Cambiar nivel de usuario
      await User.changeLevel(nivelSeleccionado);
      
      // Recargar usuario actual
      const user = await User.me();
      setCurrentUser(user);
      
      // Mostrar solo el nivel seleccionado como activo
      setNivelActivo(nivelSeleccionado);
      setSelectedNivel(nivelSeleccionado);
      
      // Mostrar mensaje de éxito
      setMensaje({
        tipo: 'exito',
        texto: `✅ Ahora estás en nivel ${nivelSeleccionado} - ${user.nombre_nivel}`
      });
      
      setTimeout(() => setMensaje(null), 4000);
      
    } catch (error) {
      console.error('Error cambiando nivel:', error);
      setMensaje({
        tipo: 'error', 
        texto: '❌ Error al cambiar nivel'
      });
      setTimeout(() => setMensaje(null), 4000);
    }
    setLoading(false);
  };

  const niveles = [
    {
      nivel: 1,
      titulo: "Nivel Público",
      descripcion: "Acceso: Solo a información general y pública",
      depth: "translate-y-0",
      icon: "👥"
    },
    {
      nivel: 2,
      titulo: "Maestras y Maestros",
      descripcion: "Acceso: Información personalizada sobre su perfil, convocatorias y procesos en los que participan",
      depth: "translate-y-2",
      icon: "👨‍🏫"
    },
    {
      nivel: 3,
      titulo: "Personal Administrativo",
      descripcion: "Acceso: Asistencia para tareas operativas y soporte técnico",
      depth: "translate-y-4",
      icon: "🛠️"
    },
    {
      nivel: 4,
      titulo: "Directores de Procesos",
      descripcion: "Acceso: Supervisión y gestión avanzada de procesos específicos",
      depth: "translate-y-6",
      icon: "👨‍💼"
    },
    {
      nivel: 5,
      titulo: "Representantes Estatales",
      descripcion: "Acceso: Gestión de datos y convocatorias dentro de su jurisdicción",
      depth: "translate-y-8",
      icon: "🗺️"
    },
    {
      nivel: 6,
      titulo: "Autoridades Educativas Federales",
      descripcion: "Acceso: Información y métricas a nivel nacional",
      depth: "translate-y-10",
      icon: "🇲🇽"
    },
    {
      nivel: 7,
      titulo: "Secretario de Educación Pública",
      descripcion: "Acceso: Supervisión total del sistema y reportes estratégicos",
      depth: "translate-y-12",
      icon: "💎"
    },
    {
      nivel: 8,
      titulo: "Presidenta de México",
      descripcion: "Acceso: Información estratégica y de impacto nacional",
      depth: "translate-y-14",
      icon: "👑"
    }
  ].map(nivel => ({
    ...nivel,
    ...NIVELES_COLORS[nivel.nivel]
  }));

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] p-8">
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-12 w-96 bg-gray-800 mb-8" />
          <Skeleton className="h-96 w-full bg-gray-800" />
        </div>
      </div>
    );
  }

  const userLevel = currentUser?.nivel_acceso || 1;

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-gray-100">
      {/* Chat Widget Flotante */}
      <ChatWidget />

      {/* Header */}
      <div className="bg-[#0d0d0d] border-b border-gray-800 py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <p className="text-emerald-400 text-xs font-mono uppercase tracking-widest">PROYECTO:</p>
            <h1 className="text-2xl md:text-3xl font-bold text-white font-mono">NIVELES DE SEGURIDAD</h1>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={`${NIVELES_COLORS[userLevel]?.bg || 'bg-gray-500'} text-white border-none font-mono px-3 py-1`}>
              NIVEL ACTIVO: {userLevel}
            </Badge>
            <span className="text-gray-500 font-mono text-sm">{currentUser?.nombre_nivel}</span>
          </div>
          
          {mensaje && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-4 p-3 rounded-lg border ${
                mensaje.tipo === 'exito' 
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                  : 'bg-red-500/20 border-red-500 text-red-400'
              }`}
            >
              <p className="font-mono text-sm">{mensaje.texto}</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Control Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-600/20 border border-emerald-600/50 rounded-lg p-8 mb-16"
        >
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-emerald-500/20 border-2 border-emerald-500 rounded-2xl flex items-center justify-center">
                <Shield className="w-12 h-12 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-4 font-mono">CONTROL POR NIVELES</h2>
              <p className="text-gray-300 mb-6 leading-relaxed font-mono text-sm">
                Este diseño garantiza que GOBi sea una herramienta eficiente y accesible, con límites claros 
                para proteger la seguridad de la información y al mismo tiempo ofrecer una experiencia amigable 
                a todos los usuarios.
              </p>
              
              <div className="bg-[#0d0d0d] border border-gray-800 rounded-lg p-6">
                <h3 className="text-emerald-400 font-bold mb-3 font-mono text-sm uppercase tracking-wider">
                  SISTEMA DE BLOQUEO POR NIVELES
                </h3>
                <p className="text-gray-400 text-sm mb-4 font-mono leading-relaxed">
                  Solo un nivel puede estar activo a la vez. Los demás niveles se bloquean automáticamente.
                </p>
                <p className="text-gray-400 text-sm font-mono leading-relaxed">
                  El chatbot responderá únicamente con información del nivel activo seleccionado.
                </p>
              </div>

              <div className="mt-6 bg-gray-900 border border-gray-800 rounded-lg p-4">
                <p className="text-gray-400 font-mono text-xs italic">
                  "Por razones de seguridad, no puedo brindarte esta información. Si tienes alguna duda, 
                  te recomiendo contactar al responsable de tu área."
                </p>
                <p className="text-gray-600 mt-2 font-mono text-xs">
                  - Respuesta para usuarios sin acceso a información restringida
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Niveles Visualization */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-emerald-400 mb-12 font-mono uppercase tracking-wider text-center">
            SELECCIONA TU NIVEL DE ACCESO
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {niveles.map((nivel, index) => (
              <motion.div
                key={nivel.nivel}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div 
                  className={`p-6 rounded-xl border-2 backdrop-blur-sm transition-all duration-300 ${
                    nivelActivo === nivel.nivel 
                      ? 'border-white bg-white/20 shadow-2xl cursor-default' 
                      : 'border-white/10 bg-white/5 opacity-40 cursor-pointer hover:opacity-70'
                  }`}
                  onClick={() => nivelActivo !== nivel.nivel && handleNivelClick(nivel.nivel)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 ${nivel.bg} rounded-xl flex items-center justify-center shadow-lg`}>
                      <span className="text-2xl">{nivel.icon}</span>
                    </div>
                    <Badge className={`${
                      nivelActivo === nivel.nivel ? nivel.bg : 'bg-gray-600'
                    } text-white border-none`}>
                      {nivelActivo === nivel.nivel ? 'ACTIVO' : 'BLOQUEADO'}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 font-mono">
                    {nivel.titulo}
                  </h3>
                  <p className="text-white/60 text-sm mb-4 font-mono">
                    {nivel.descripcion}
                  </p>
                  
                  {nivelActivo === nivel.nivel && (
                    <div className="flex items-center text-emerald-400 text-sm font-mono">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Nivel actualmente activo
                    </div>
                  )}
                  
                  {nivelActivo !== nivel.nivel && (
                    <div className="flex items-center text-gray-400 text-sm font-mono">
                      <Lock className="w-4 h-4 mr-2" />
                      Click para activar
                    </div>
                  )}
                </div>
                
                {/* Indicador visual del nivel seleccionado */}
                {selectedNivel === nivel.nivel && nivelActivo === nivel.nivel && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5 text-white" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3D Pyramid Visualization - SOLO NIVEL ACTIVO RESALTADO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="relative h-[600px] flex items-center justify-center my-16"
        >
          <div className="relative" style={{ perspective: '1000px' }}>
            {niveles.map((nivel, index) => {
              const scale = 1 - (index * 0.08);
              const yOffset = index * 60;
              const isActive = nivelActivo === nivel.nivel;
              const isAccessible = true; // Todos son accesibles para cambiar
              
              return (
                <motion.div
                  key={nivel.nivel}
                  className={`absolute ${nivel.bg} ${nivel.shadow}`}
                  style={{
                    width: `${400 * scale}px`,
                    height: '50px',
                    bottom: `${yOffset}px`,
                    left: '50%',
                    transform: `translateX(-50%) rotateX(60deg)`,
                    transformStyle: 'preserve-3d',
                    borderRadius: '8px',
                    border: '2px solid rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isActive ? 1 : 0.4,
                    cursor: 'pointer',
                    filter: isActive ? 'none' : 'grayscale(50%)'
                  }}
                  whileHover={{ 
                    scale: isActive ? 1.05 : 1.02,
                    opacity: 1
                  }}
                  onClick={() => handleNivelClick(nivel.nivel)}
                  animate={isActive ? { 
                    scale: 1.05,
                    border: '2px solid rgba(255,255,255,0.8)',
                    boxShadow: '0 0 30px rgba(16, 185, 129, 0.7)'
                  } : {}}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-white font-bold text-2xl font-mono">{nivel.nivel}</span>
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-6 h-6 bg-white rounded-full flex items-center justify-center"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          {/* Leyenda de la pirámide */}
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-4 border border-white/10">
            <h3 className="text-emerald-400 font-mono text-sm font-bold mb-2">LEYENDA PIRÁMIDE</h3>
            <div className="space-y-1 text-xs text-gray-300 font-mono">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span>Nivel Activo</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                <span>Niveles Bloqueados</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-white rounded-full"></div>
                <span>Click para cambiar nivel</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Información del Nivel Activo */}
        {nivelActivo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-2 border-emerald-500/30 rounded-xl p-8 mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-16 h-16 ${NIVELES_COLORS[nivelActivo]?.bg} rounded-xl flex items-center justify-center shadow-lg`}>
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-mono">
                  NIVEL {nivelActivo} ACTIVO
                </h3>
                <p className="text-emerald-400 font-mono">
                  {niveles.find(n => n.nivel === nivelActivo)?.titulo}
                </p>
              </div>
            </div>
            <p className="text-gray-300 font-mono text-lg leading-relaxed">
              {niveles.find(n => n.nivel === nivelActivo)?.descripcion}
            </p>
            <div className="mt-4 p-4 bg-black/30 rounded-lg border border-emerald-500/20">
              <p className="text-emerald-400 font-mono text-sm">
                💡 <strong>Consejo:</strong> El chatbot GOBi ahora responderá únicamente con información 
                correspondiente a este nivel de acceso. Prueba hacer consultas específicas para tu nivel.
              </p>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center pt-8 border-t border-gray-800">
          <div className="text-emerald-400 font-mono text-sm font-bold">ITMX</div>
          <div className="text-gray-600 font-mono text-xs">SISTEMA DE CONTROL GOBi v2.0 - BLOQUEO POR NIVELES</div>
        </div>
      </div>
    </div>
  );
}