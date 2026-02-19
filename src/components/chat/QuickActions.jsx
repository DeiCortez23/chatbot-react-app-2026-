import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, TrendingUp, Award, Users, FileText, UserCheck, BarChart3, Settings, MapPin, Globe, Crown, Shield } from "lucide-react";

export default function QuickActions({ onActionClick }) {
  // En producción esto vendría del contexto de usuario
  const userLevel = 2; // Ejemplo: nivel 2 para maestros

  const quickActionsByLevel = {
    1: [ // PÚBLICO
      {
        label: "Sistema Educativo",
        icon: Globe,
        query: "sistema educativo México",
        description: "Información general"
      },
      {
        label: "Noticias",
        icon: FileText,
        query: "noticias educación eventos",
        description: "Eventos públicos"
      },
      {
        label: "Calendario",
        icon: BookOpen,
        query: "calendario educativo",
        description: "Fechas importantes"
      }
    ],
    2: [ // MAESTROS - USICAMM
      {
        label: "Convocatorias",
        icon: FileText,
        query: "convocatorias USICAMM",
        description: "Procesos activos"
      },
      {
        label: "Admisión",
        icon: UserCheck,
        query: "proceso de admisión",
        description: "Nuevo ingreso"
      },
      {
        label: "Promoción",
        icon: TrendingUp,
        query: "promoción vertical",
        description: "Ascensos"
      },
      {
        label: "Reconocimiento",
        icon: Award,
        query: "reconocimiento beca",
        description: "Becas y tutorías"
      },
      {
        label: "VENUS",
        icon: Settings,
        query: "proyecto VENUS",
        description: "Plataforma"
      },
      {
        label: "Mi Nivel",
        icon: Shield,
        query: "cuál es mi nivel de acceso",
        description: "Información personal"
      }
    ],
    3: [ // ADMINISTRATIVO
      {
        label: "Soporte Técnico",
        icon: Settings,
        query: "soporte técnico herramientas",
        description: "Herramientas operativas"
      },
      {
        label: "Reportes Sistema",
        icon: BarChart3,
        query: "reportes administrativos",
        description: "Estadísticas internas"
      }
    ],
    4: [ // DIRECTIVOS
      {
        label: "Supervisión",
        icon: TrendingUp,
        query: "supervisión procesos directivos",
        description: "Monitoreo"
      },
      {
        label: "Indicadores",
        icon: BarChart3,
        query: "indicadores desempeño directivo",
        description: "Métricas gestión"
      }
    ],
    5: [ // ESTATALES
      {
        label: "Gestión Estatal",
        icon: MapPin,
        query: "gestión estatal jurisdicción",
        description: "Datos territoriales"
      },
      {
        label: "Convocatorias Locales",
        icon: FileText,
        query: "convocatorias estatales",
        description: "Procesos regionales"
      }
    ],
    6: [ // FEDERALES
      {
        label: "Métricas Nacionales",
        icon: Globe,
        query: "métricas nacionales estratégicas",
        description: "Indicadores federales"
      },
      {
        label: "Reportes Federales",
        icon: BarChart3,
        query: "reportes estratégicos federales",
        description: "Análisis nacional"
      }
    ],
    7: [ // SECRETARIO
      {
        label: "Reporte Ejecutivo",
        icon: Crown,
        query: "reporte ejecutivo secretario",
        description: "Estado del sistema"
      },
      {
        label: "Decisiones Estratégicas",
        icon: TrendingUp,
        query: "decisiones estratégicas ejecutivas",
        description: "Alertas críticas"
      }
    ],
    8: [ // PRESIDENTA
      {
        label: "Impacto Nacional",
        icon: Crown,
        query: "impacto nacional presidenta",
        description: "Reporte presidencial"
      },
      {
        label: "Decisiones de Estado",
        icon: Globe,
        query: "decisiones estratégicas nacionales",
        description: "Desarrollo país"
      }
    ]
  };

  const availableActions = quickActionsByLevel[userLevel] || quickActionsByLevel[1];

  return (
    <div className="px-4 py-3 bg-[#0d0d0d] border-t border-gray-800">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
        <p className="text-xs font-semibold text-gray-400 font-mono">ACCIONES RÁPIDAS - NIVEL {userLevel}</p>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {availableActions.map((action, index) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Button
              onClick={() => onActionClick(action.query)}
              variant="outline"
              className="w-full h-auto flex flex-col items-center gap-1 bg-gray-900/50 border-gray-700 hover:bg-gray-800 hover:border-emerald-500/30 text-gray-300 hover:text-emerald-400 p-2 rounded-lg transition-all group"
            >
              <action.icon className="w-3 h-3" />
              <span className="text-xs font-semibold font-mono">{action.label}</span>
              <span className="text-[10px] text-gray-500 group-hover:text-emerald-500/70 font-mono">
                {action.description}
              </span>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}