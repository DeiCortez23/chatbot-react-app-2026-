import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Shield, 
  Mail, 
  Phone, 
  Building2, 
  MapPin, 
  Save,
  CheckCircle,
  ChevronDown,
  Lock
} from "lucide-react";
import { motion } from "framer-motion";

// Colores estandarizados igual que en Niveles.jsx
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

export default function MiPerfil() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showNivelOptions, setShowNivelOptions] = useState(false);
  const [changingLevel, setChangingLevel] = useState(false);
  const [formData, setFormData] = useState({
    curp: "",
    telefono: "",
    area: "",
    estado: "",
    nivel_acceso: 8,
    nombre_nivel: "Presidenta de México"
  });

  useEffect(() => {
    loadUser();
    
    // Escuchar cambios de usuario desde otros componentes
    const handleUserUpdate = () => {
      loadUser();
    };
    
    window.addEventListener('userUpdated', handleUserUpdate);
    return () => {
      window.removeEventListener('userUpdated', handleUserUpdate);
    };
  }, []);

  const loadUser = async () => {
    try {
      const user = await User.me();
      setCurrentUser(user);
      setFormData({
        curp: user.curp || "",
        telefono: user.telefono || "",
        area: user.area || "",
        estado: user.estado || "",
        nivel_acceso: user.nivel_acceso || 8,
        nombre_nivel: user.nombre_nivel || "Presidenta de México"
      });
    } catch (error) {
      console.error("Error loading user:", error);
    }
    setLoading(false);
  };

  const nivelesAcceso = [
    { nivel: 1, nombre: "Público", descripcion: "Información general del sistema educativo" },
    { nivel: 2, nombre: "Maestras y Maestros", descripcion: "Información USICAMM y procesos docentes" },
    { nivel: 3, nombre: "Personal Administrativo", descripcion: "Herramientas administrativas y soporte técnico" },
    { nivel: 4, nombre: "Directores de Procesos", descripcion: "Supervisión y gestión avanzada de procesos" },
    { nivel: 5, nombre: "Representantes Estatales", descripcion: "Gestión de datos y convocatorias estatales" },
    { nivel: 6, nombre: "Autoridades Educativas Federales", descripcion: "Información estratégica y métricas nacionales" },
    { nivel: 7, nombre: "Secretario de Educación Pública", descripcion: "Supervisión total del sistema y reportes ejecutivos" },
    { nivel: 8, nombre: "Presidenta de México", descripcion: "Información estratégica de máximo nivel nacional" }
  ];

  const getNivelBadgeColor = (nivel) => {
    return NIVELES_COLORS[nivel]?.bg || NIVELES_COLORS[1].bg;
  };

  const handleNivelChange = async (nivel) => {
    setChangingLevel(true);
    try {
      await User.changeLevel(nivel);
      await loadUser();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Error changing level:", error);
    }
    setChangingLevel(false);
    setShowNivelOptions(false);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatedUser = await User.updateMyUserData(formData);
      setCurrentUser(updatedUser);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Error saving:", error);
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-12 w-64 bg-white/10" />
          <Skeleton className="h-96 w-full bg-white/10" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 p-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Mi Perfil
            </h1>
            <p className="text-white/60 text-lg">
              Consulta y actualiza tu información personal
            </p>
          </div>

          {saved && (
            <Alert className="mb-6 border-emerald-500/50 bg-emerald-500/10 backdrop-blur-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <AlertDescription className="text-emerald-400 ml-2">
                ¡Tus datos han sido actualizados correctamente!
              </AlertDescription>
            </Alert>
          )}

          <Card className="mb-6 border-none shadow-2xl bg-gradient-to-r from-emerald-500 to-blue-500 text-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <span className="text-3xl font-bold">
                      {currentUser?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="text-2xl mb-2">{currentUser?.full_name}</CardTitle>
                    <p className="text-white/80">{currentUser?.email}</p>
                  </div>
                </div>
                <Badge className={`${getNivelBadgeColor(currentUser?.nivel_acceso)} text-white border-none px-4 py-2`}>
                  <Shield className="w-4 h-4 mr-2" />
                  Nivel {currentUser?.nivel_acceso}
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* SECCIÓN DE NIVELES */}
          <Card className="border-white/10 shadow-2xl bg-slate-900/50 backdrop-blur-xl mb-6">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Nivel de Acceso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-white/70">
                    <Shield className="w-4 h-4" />
                    Cambiar nivel de acceso
                  </Label>
                  
                  <div className="relative">
                    <button
                      onClick={() => setShowNivelOptions(!showNivelOptions)}
                      disabled={changingLevel}
                      className="w-full flex items-center justify-between bg-white/5 border border-white/20 text-white rounded-lg px-4 py-3 text-left hover:bg-white/10 transition-colors disabled:opacity-50"
                    >
                      <span>Nivel {formData.nivel_acceso} - {formData.nombre_nivel}</span>
                      {changingLevel ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      ) : (
                        <ChevronDown className={`w-4 h-4 transition-transform ${showNivelOptions ? 'rotate-180' : ''}`} />
                      )}
                    </button>
                    
                    {showNivelOptions && (
                      <div className="absolute z-50 w-full mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {nivelesAcceso.map((nivel) => (
                          <button
                            key={nivel.nivel}
                            onClick={() => handleNivelChange(nivel.nivel)}
                            className={`w-full text-left px-4 py-3 hover:bg-gray-800 transition-colors ${
                              formData.nivel_acceso === nivel.nivel 
                                ? 'bg-emerald-500/20 text-emerald-400' 
                                : 'text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-semibold">Nivel {nivel.nivel} - {nivel.nombre}</div>
                                <div className="text-sm text-gray-400 mt-1">{nivel.descripcion}</div>
                              </div>
                              {formData.nivel_acceso === nivel.nivel && (
                                <CheckCircle className="w-4 h-4" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* VISUALIZACIÓN DE LOS 8 NIVELES */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {nivelesAcceso.map((nivel) => (
                    <motion.div
                      key={nivel.nivel}
                      whileHover={{ scale: formData.nivel_acceso === nivel.nivel ? 1.05 : 1 }}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                        formData.nivel_acceso === nivel.nivel 
                          ? 'border-white bg-white/10' 
                          : 'border-white/10 bg-white/5 opacity-50'
                      }`}
                      onClick={() => handleNivelChange(nivel.nivel)}
                    >
                      <div className={`w-12 h-12 ${NIVELES_COLORS[nivel.nivel]?.bg} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                        {formData.nivel_acceso === nivel.nivel ? (
                          <Shield className="w-6 h-6 text-white" />
                        ) : (
                          <Lock className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <h3 className="text-white font-bold text-center text-sm">
                        Nivel {nivel.nivel}
                      </h3>
                      <p className="text-white/60 text-xs text-center mt-1">
                        {nivel.nombre}
                      </p>
                      {formData.nivel_acceso === nivel.nivel && (
                        <div className="flex justify-center mt-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="p-6 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-xl border-2 border-white/10 mt-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-4 ${getNivelBadgeColor(formData.nivel_acceso)} rounded-xl`}>
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {formData.nombre_nivel}
                      </h3>
                      <p className="text-sm text-white/60 mb-4">
                        {nivelesAcceso.find(n => n.nivel === formData.nivel_acceso)?.descripcion}
                      </p>
                      <div className={`bg-gradient-to-r ${formData.nivel_acceso === 8 ? 'from-pink-500/20 to-purple-500/20 border-pink-500/30' : 'from-emerald-500/20 to-blue-500/20 border-emerald-500/30'} border rounded-lg p-4`}>
                        <p className={`text-sm ${formData.nivel_acceso === 8 ? 'text-pink-300' : 'text-emerald-300'} font-semibold`}>
                          {formData.nivel_acceso === 8 
                            ? "🎖️ Nivel Máximo - Acceso total a información estratégica nacional"
                            : `Nivel ${formData.nivel_acceso} - Acceso limitado a funciones específicas`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* INFORMACIÓN PERSONAL */}
          <Card className="border-white/10 shadow-2xl bg-slate-900/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Información Personal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2 text-white/70">
                    <Mail className="w-4 h-4" />
                    Correo Electrónico
                  </Label>
                  <Input
                    id="email"
                    value={currentUser?.email || ""}
                    disabled
                    className="bg-white/5 border-white/10 text-white/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="curp" className="flex items-center gap-2 text-white/70">
                    <Shield className="w-4 h-4" />
                    CURP
                  </Label>
                  <Input
                    id="curp"
                    value={formData.curp}
                    onChange={(e) => setFormData({...formData, curp: e.target.value})}
                    placeholder="Ingresa tu CURP"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefono" className="flex items-center gap-2 text-white/70">
                    <Phone className="w-4 h-4" />
                    Teléfono
                  </Label>
                  <Input
                    id="telefono"
                    value={formData.telefono}
                    onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                    placeholder="10 dígitos"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/30"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="area" className="flex items-center gap-2 text-white/70">
                    <Building2 className="w-4 h-4" />
                    Área o Dependencia
                  </Label>
                  <Input
                    id="area"
                    value={formData.area}
                    onChange={(e) => setFormData({...formData, area: e.target.value})}
                    placeholder="Ej: Secretaría de Educación"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/30"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="estado" className="flex items-center gap-2 text-white/70">
                    <MapPin className="w-4 h-4" />
                    Estado
                  </Label>
                  <Input
                    id="estado"
                    value={formData.estado}
                    onChange={(e) => setFormData({...formData, estado: e.target.value})}
                    placeholder="Estado de la República"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/30"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-8 shadow-lg"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Guardando...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Guardar Cambios
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}