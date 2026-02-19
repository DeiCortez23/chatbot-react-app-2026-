import React, { useState, useEffect, useRef, useCallback } from "react";
import { User } from "@/entities/User";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Volume2, VolumeX, Lock } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import MessageBubble from "./MessageBubble";
import QuickActions from "./QuickActions";
import TypingIndicator from "./TypingIndicator";

export default function ChatInterface({ isWidget = false }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const speechSynthesisRef = useRef(null);
  const welcomeShownRef = useRef(false);

  // FUNCIÓN CORREGIDA PARA LIMPIAR EMOJIS - MÁS SEGURA
  const cleanTextForSpeech = (text) => {
    if (!text) return "";
    
    return text
      .replace(/[🌟👋🏼💼🎯🌐🇲🇽🎖️👑📊👤📝📋📈🗺️🙏🤔💫😊🎓💰✅📍🏫👩‍🏫🔄📅🎯🔐📄📑📨📤📥🔍📢📣]/g, '')
      .replace(/\n{2,}/g, '. ')
      .replace(/\n/g, ' ')
      .trim();
  };

  const speak = useCallback((text) => {
    if (!audioEnabled || !text) return;
    
    window.speechSynthesis.cancel();
    
    const cleanText = cleanTextForSpeech(text);
    
    if (!cleanText.trim()) return;
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-MX';
    utterance.rate = 0.85;
    utterance.pitch = 1.2;
    utterance.volume = 0.9;
    
    const voices = window.speechSynthesis.getVoices();
    const mexicanVoice = voices.find(voice => 
      voice.lang.includes('es-MX')
    );
    
    if (mexicanVoice) {
      utterance.voice = mexicanVoice;
    }
    
    window.speechSynthesis.speak(utterance);
    speechSynthesisRef.current = utterance;
  }, [audioEnabled]);

  // FUNCIÓN DE BIENVENIDA POR NIVEL
  const getWelcomeMessage = (user) => {
    const nivel = user?.nivel_acceso || 1;
    const nombre = user?.full_name || "estimado usuario";
    
    const welcomeMessages = {
      1: `¡Hola ${nombre}!

Soy GOBI, asistente virtual del sistema educativo mexicano.

Como usuario público, puedo brindarte información general sobre educación en México.

¿En qué puedo orientarte hoy?`,

      2: `¡Hola ${nombre}!

Soy GOBI, tu asistente virtual de USICAMM.

Me da mucho gusto poder acompañarte hoy. Estoy aquí para ayudarte con cualquier consulta sobre la carrera docente.

¿En qué puedo asistirte?`,

      3: `¡Hola ${nombre}!

Soy GOBI, asistente del Personal Administrativo.

Tengo acceso a herramientas operativas y soporte técnico para optimizar tus procesos administrativos.

¿En qué necesitas asistencia?`,

      4: `¡Hola ${nombre}!

Soy GOBI, asistente para Directores de Procesos.

Puedo apoyarte en la supervisión y gestión avanzada de procesos específicos del sistema educativo.

¿Qué proceso necesitas revisar?`,

      5: `¡Hola ${nombre}!

Soy GOBI, asistente para Representantes Estatales.

Tengo acceso a la gestión de datos y convocatorias dentro de tu jurisdicción estatal.

¿En qué puedo apoyarte hoy?`,

      6: `¡Hola ${nombre}!

Soy GOBI, asistente para Autoridades Educativas Federales.

Puedo proporcionarte información estratégica y métricas a nivel nacional.

¿Qué información necesitas consultar?`,

      7: `¡Hola ${nombre}!

Soy GOBI, asistente del Secretario de Educación Pública.

Tengo acceso a la supervisión total del sistema y reportes estratégicos ejecutivos.

¿En qué puedo asistirle, Secretario?`,

      8: `¡Excelentísima Presidenta ${nombre}!

Soy GOBI, de la Unidad del Sistema para la Carrera de las Maestras y los Maestros.

Es el más alto honor tenerla aquí con nosotros. Como Presidenta de México con nivel 8, posee el máximo nivel de acceso.

Es un privilegio poder asistirla en todo lo relacionado con el sistema educativo mexicano.

¿En qué puedo servirla hoy, Presidenta?`
    };

    return welcomeMessages[nivel] || welcomeMessages[1];
  };

  const loadUser = useCallback(async () => {
    if (welcomeShownRef.current) return;
    welcomeShownRef.current = true;

    try {
      const user = await User.me();
      setCurrentUser(user);
      
      setTimeout(() => {
        const welcomeMessage = getWelcomeMessage(user);
        
        addBotMessage({
          text: welcomeMessage,
          timestamp: new Date()
        });
        
        if (welcomeMessage && welcomeMessage.trim()) {
          speak(welcomeMessage);
        }
      }, 800);
    } catch (error) {
      console.error("Error loading user:", error);
      
      if (welcomeShownRef.current) return;
      
      setTimeout(() => {
        const guestMessage = `¡Hola! Bienvenido al Sistema Educativo Mexicano

Soy GOBI, tu asistente virtual.

Como usuario público, puedo brindarte información general sobre educación en México.

¿En qué puedo orientarte hoy?`;

        addBotMessage({
          text: guestMessage,
          timestamp: new Date()
        });
        
        speak(guestMessage);
      }, 800);
    }
  }, [speak]);

  useEffect(() => {
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    loadUser();
    
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [loadUser]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const addBotMessage = (message) => {
    setMessages(prev => [...prev, { ...message, isBot: true }]);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, { text, isBot: false, timestamp: new Date() }]);
  };

  // FUNCIÓN PARA VERIFICAR ACCESO POR NIVEL
  const checkAccess = (requiredLevel) => {
    const userLevel = currentUser?.nivel_acceso || 1;
    return userLevel >= requiredLevel;
  };

  // FUNCIÓN PARA MENSAJE DE ACCESO DENEGADO
  const getAccessDeniedMessage = (requiredLevel) => {
    const nivelesNombres = {
      1: "Público",
      2: "Maestras y Maestros", 
      3: "Personal Administrativo",
      4: "Directores de Procesos",
      5: "Representantes Estatales",
      6: "Autoridades Educativas Federales",
      7: "Secretario de Educación Pública",
      8: "Presidenta de México"
    };

    return {
      text: `🔒 **ACCESO RESTRINGIDO**

**Nivel requerido:** ${requiredLevel} - ${nivelesNombres[requiredLevel]}
**Tu nivel actual:** ${currentUser?.nivel_acceso || 1} - ${currentUser?.nombre_nivel || nivelesNombres[1]}

Esta información es exclusiva para ${nivelesNombres[requiredLevel]}.

Si necesitas acceder a esta funcionalidad, contacta al responsable de tu área para actualizar tu nivel de acceso.

¿Puedo ayudarte con consultas disponibles para tu nivel?`,
      timestamp: new Date(),
      accessDenied: true,
      requiredLevel: requiredLevel
    };
  };

  const processQuery = async (query) => {
    if (!query.trim()) return;
    
    addUserMessage(query);
    setIsTyping(true);

    // Simular procesamiento
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const lowerQuery = query.toLowerCase();
    const userLevel = currentUser?.nivel_acceso || 1;
    let response = { text: "", timestamp: new Date() };

    // CONSULTAS GENERALES - DISPONIBLE PARA TODOS
    if (lowerQuery.includes("hola") || lowerQuery.includes("buenos") || lowerQuery.includes("saludos")) {
      response = {
        text: `¡Hola! Es un verdadero gusto poder atenderte.

¿En qué puedo asistirte el día de hoy?`,
        timestamp: new Date()
      };
    } else if (lowerQuery.includes("gracias") || lowerQuery.includes("excelente") || lowerQuery.includes("perfecto")) {
      response = {
        text: `¡Ha sido un placer poder ayudarte!

Si necesitas algo más, estaré aquí para asistirte.`,
        timestamp: new Date()
      };
    } 
    // === CONSULTAS NIVEL 1 - PÚBLICO ===
    else if (lowerQuery.includes("educación méxico") || lowerQuery.includes("sistema educativo") || lowerQuery.includes("información general")) {
      response = {
        text: `🏫 **SISTEMA EDUCATIVO MEXICANO - INFORMACIÓN GENERAL**

**📊 Datos Públicos:**
• Población estudiantil total: Más de 30 millones
• Niveles educativos: Básico, Medio Superior, Superior
• Escuelas públicas: 85% del total
• Escuelas privadas: 15% del total

**🎯 Objetivos Nacionales:**
• Cobertura universal en educación básica
• Calidad educativa
• Equidad e inclusión
• Desarrollo profesional docente

**🔗 Enlaces de Interés:**
• SEP: https://www.gob.mx/sep
• Estadísticas educativas: https://www.planeacion.sep.gob.mx

¿Necesitas información más específica?`,
        timestamp: new Date()
      };
    }
    else if (lowerQuery.includes("noticias educación") || lowerQuery.includes("eventos") || lowerQuery.includes("calendario")) {
      response = {
        text: `📅 **INFORMACIÓN PÚBLICA - EVENTOS EDUCATIVOS**

**Próximos Eventos:**
• Foro Nacional de Educación: 15-20 Marzo 2024
• Semana de la Ciencia: 1-5 Abril 2024
• Congreso Internacional de Pedagogía: 10-12 Mayo 2024

**Comunicados Recientes:**
• Convocatoria para becas educación básica
• Actualización de planes de estudio
• Programas de inclusión educativa

**📱 Redes Sociales Oficiales:**
• Twitter: @SEP_mx
• Facebook: /SEPmx

¿Te interesa algún evento en particular?`,
        timestamp: new Date()
      };
    }
    // === CONSULTAS NIVEL 2 - MAESTROS (USICAMM) ===
    else if (lowerQuery.includes("convocatoria") || lowerQuery.includes("convocatorias")) {
      if (!checkAccess(2)) {
        response = getAccessDeniedMessage(2);
      } else {
        response = {
          text: `🎯 **CONVOCATORIAS USICAMM - MAESTRAS Y MAESTROS**

**📋 Procesos Disponibles:**

1. **ADMISIÓN** (Anual)
   • Educación Básica y Media Superior
   • Etapas: Registro, cursos, evaluación CENEVAL, multifactoriales

2. **PROMOCIÓN**
   • Vertical (ascensos)
   • Horizontal (horas adicionales)

3. **RECONOCIMIENTO**
   • Beca Comisión
   • Asesoría, Apoyo y Acompañamiento

**🌐 Enlaces Oficiales:**
• Convocatorias: http://usicamm.sep.gob.mx/convocatorias

¿Te interesa conocer los detalles de algún proceso específico?`,
          timestamp: new Date(),
          hasAccessInfo: true,
          requiredLevel: 2
        };
      }
    } 
    else if (lowerQuery.includes("admisión") || lowerQuery.includes("admitir")) {
      if (!checkAccess(2)) {
        response = getAccessDeniedMessage(2);
      } else {
        response = {
          text: `📚 **PROCESO DE ADMISIÓN USICAMM**

**Aplica para:** Educación Básica y Media Superior

**🏫 Educación Básica - Etapas:**
1. Registro en VENUS
2. Verificación documental 
3. Curso de Habilidades docentes
4. Evaluación CENEVAL
5. Evaluación multifactorial
6. Resultados y asignación

**📊 Elementos Multifactoriales:**
• Formación docente: 15%
• Promedio carrera: 25%
• Cursos extracurriculares: 10%
• Experiencia docente: 20%
• Evaluación CENEVAL: 30%

¿Necesitas detalles de alguna etapa específica?`,
          timestamp: new Date()
        };
      }
    } 
    else if (lowerQuery.includes("venus") || lowerQuery.includes("ventanilla")) {
      if (!checkAccess(2)) {
        response = getAccessDeniedMessage(2);
      } else {
        response = {
          text: `💻 **PROYECTO VENUS - VENTANILLA ÚNICA**

**¿Qué es VENUS?**
Sistema centralizado para la gestión de procesos docentes.

**📋 Funcionalidades:**
• Registro en convocatorias
• Carga de documentación
• Seguimiento de procesos
• Consulta de resultados

**🚨 Requisito Obligatorio:**
Para participar en procesos USICAMM debes estar registrado en VENUS.

¿Necesitas ayuda con el registro?`,
          timestamp: new Date()
        };
      }
    }
    // === CONSULTAS NIVEL 3 - PERSONAL ADMINISTRATIVO ===
    else if (lowerQuery.includes("soporte técnico") || lowerQuery.includes("herramientas") || lowerQuery.includes("administrativo") || lowerQuery.includes("tickets")) {
      if (!checkAccess(3)) {
        response = getAccessDeniedMessage(3);
      } else {
        response = {
          text: `🛠️ **SOPORTE ADMINISTRATIVO - NIVEL 3**

**Herramientas Disponibles:**
• Gestión de usuarios del sistema
• Soporte técnico a plataformas
• Reportes de incidencias
• Backup de información
• Mantenimiento preventivo

**Procesos Administrativos:**
• Actualización de base de datos
• Generación de reportes automáticos
• Monitoreo de sistemas
• Atención a tickets de soporte

**📊 Sistema de Tickets:**
• Tickets abiertos: 12
• Tickets resueltos hoy: 8
• Tiempo promedio respuesta: 2.3 horas

**📞 Contacto Soporte:**
• Teléfono: 55-1234-5678
• Email: soporte@usicamm.gob.mx
• Horario: 8:00 - 18:00 hrs

¿En qué proceso administrativo necesitas ayuda?`,
          timestamp: new Date()
        };
      }
    }
    else if (lowerQuery.includes("reportes") || lowerQuery.includes("estadísticas") || lowerQuery.includes("métricas")) {
      if (!checkAccess(3)) {
        response = getAccessDeniedMessage(3);
      } else {
        response = {
          text: `📈 **REPORTES ADMINISTRATIVOS - NIVEL 3**

**Reportes Disponibles:**
• Uso del sistema por hora
• Tickets por categoría
• Tiempos de respuesta
• Satisfacción usuaria

**Métricas del Sistema:**
• Uptime: 99.8%
• Usuarios activos: 2,456
• Peticiones hoy: 45,678
• Almacenamiento usado: 67%

**🔧 Estado de Servidores:**
• Servidor principal: ✅ Óptimo
• Base de datos: ✅ Óptimo
• Backup: ✅ Completado
• Seguridad: ✅ Protegido

¿Qué reporte necesitas generar?`,
          timestamp: new Date()
        };
      }
    }
    // === CONSULTAS NIVEL 4 - DIRECTIVOS ===
    else if (lowerQuery.includes("supervisión") || lowerQuery.includes("director") || lowerQuery.includes("procesos") || lowerQuery.includes("indicadores")) {
      if (!checkAccess(4)) {
        response = getAccessDeniedMessage(4);
      } else {
        response = {
          text: `👨‍💼 **GESTIÓN DIRECTIVA - NIVEL 4**

**Panel de Control Directivo:**
• Monitoreo de procesos activos: 23 procesos
• Tasa de finalización: 94%
• Indicadores de eficiencia: 88%
• Alertas de incumplimiento: 2

**Procesos bajo Supervisión:**
1. Admisión Educación Básica - 75% completado
2. Promoción Vertical - 60% completado  
3. Reconocimiento ATP - 45% completado
4. Cambio Centro Trabajo - 30% completado

**🔍 Reportes Disponibles:**
• Avance por entidad federativa
• Métricas de desempeño
• Análisis de tiempos
• Indicadores de calidad

**🚨 Alertas Críticas:**
• 3 estados con retraso >15 días
• 5% de procesos con incidencias
• 2 convocatorias por vencer

¿Qué proceso necesitas supervisar?`,
          timestamp: new Date()
        };
      }
    }
    else if (lowerQuery.includes("equipo") || lowerQuery.includes("personal") || lowerQuery.includes("colaboradores")) {
      if (!checkAccess(4)) {
        response = getAccessDeniedMessage(4);
      } else {
        response = {
          text: `👥 **GESTIÓN DE EQUIPO - NIVEL 4**

**Miembros del Equipo:**
• Total colaboradores: 45
• Disponibles: 42 (93%)
• En vacaciones: 3
• Capacitación: 5

**Desempeño del Equipo:**
• Productividad: 92%
• Cumplimiento metas: 88%
• Satisfacción: 85%
• Rotación: 2%

**📋 Asignaciones Actuales:**
• Proceso admisión: 15 personas
• Soporte técnico: 8 personas
• Verificación documental: 12 personas
• Atención usuaria: 10 personas

¿Necesitas información específica de algún colaborador?`,
          timestamp: new Date()
        };
      }
    }
    // === CONSULTAS NIVEL 5 - REPRESENTANTES ESTATALES ===
    else if (lowerQuery.includes("estatal") || lowerQuery.includes("entidad") || lowerQuery.includes("jurisdicción") || lowerQuery.includes("regional")) {
      if (!checkAccess(5)) {
        response = getAccessDeniedMessage(5);
      } else {
        response = {
          text: `🗺️ **GESTIÓN ESTATAL - NIVEL 5**

**Datos de tu Jurisdicción:**
• Docentes activos: 45,678
• Escuelas en sistema: 3,456
• Convocatorias activas: 12
• Procesos en curso: 8

**Herramientas Estatales:**
• Gestión de convocatorias locales
• Distribución de plazas
• Coordinación con municipios
• Reportes estatales personalizados

**📈 Métricas Estatales:**
• Cobertura educativa: 96%
• Satisfacción docente: 85%
• Eficiencia procesos: 91%
• Presupuesto ejercido: 78%

**🏆 Ranking Estatal:**
• Eficiencia: 5/32
• Cobertura: 3/32
• Satisfacción: 7/32

¿Necesitas información específica de tu estado?`,
          timestamp: new Date()
        };
      }
    }
    else if (lowerQuery.includes("municipio") || lowerQuery.includes("local") || lowerQuery.includes("zona")) {
      if (!checkAccess(5)) {
        response = getAccessDeniedMessage(5);
      } else {
        response = {
          text: `🏘️ **GESTIÓN MUNICIPAL - NIVEL 5**

**Coordinación Municipal:**
• Municipios en tu estado: 125
• Municipios activos: 118
• Coordinadores municipales: 95
• Centros de atención: 245

**📊 Datos por Zona:**
• Zona metropolitana: 65% cobertura
• Zona rural: 85% cobertura
• Zona indígena: 92% cobertura

**🔔 Alertas Municipales:**
• 3 municipios con baja participación
• 5 zonas con necesidades de infraestructura
• 2 municipios con retraso en reportes

¿De qué municipio necesitas información?`,
          timestamp: new Date()
        };
      }
    }
    // === CONSULTAS NIVEL 6 - AUTORIDADES FEDERALES ===
    else if (lowerQuery.includes("nacional") || lowerQuery.includes("federal") || lowerQuery.includes("estratégic") || lowerQuery.includes("país")) {
      if (!checkAccess(6)) {
        response = getAccessDeniedMessage(6);
      } else {
        response = {
          text: `🇲🇽 **VISIÓN NACIONAL - NIVEL 6**

**Métricas Nacionales:**
• Total docentes: 1,245,678
• Escuelas activas: 198,432
• Presupuesto ejercido: 78%
• Cobertura nacional: 96.2%

**Indicadores Estratégicos:**
• Calidad educativa: 8.2/10
• Equidad territorial: 7.8/10  
• Eficiencia presupuestal: 8.5/10
• Satisfacción usuaria: 8.7/10

**🔮 Proyecciones:**
• Crecimiento matrícula: +3.2%
• Necesidad plazas: 45,000
• Inversión infraestructura: $2,450M
• Meta cobertura 2025: 98%

**📈 Tendencias:**
• Digitalización: ↗️ 15%
• Capacitación docente: ↗️ 22%
• Infraestructura: ↗️ 8%

¿Qué métrica nacional necesitas consultar?`,
          timestamp: new Date()
        };
      }
    }
    else if (lowerQuery.includes("comparativo") || lowerQuery.includes("estados") || lowerQuery.includes("ranking")) {
      if (!checkAccess(6)) {
        response = getAccessDeniedMessage(6);
      } else {
        response = {
          text: `📊 **ANÁLISIS COMPARATIVO - NIVEL 6**

**Ranking por Estados (Top 10):**

1. **Nuevo León** - Eficiencia: 95%
2. **Jalisco** - Cobertura: 97%
3. **Ciudad de México** - Satisfacción: 92%
4. **Querétaro** - Digitalización: 89%
5. **Aguascalientes** - Infraestructura: 88%
6. **Yucatán** - Capacitación: 87%
7. **Coahuila** - Presupuesto: 86%
8. **Sonora** - Procesos: 85%
9. **Tamaulipas** - Cobertura: 84%
10. **Guanajuato** - Eficiencia: 83%

**🔍 Análisis Regional:**
• Norte: 89% eficiencia
• Centro: 87% eficiencia  
• Sur: 82% eficiencia
• Sureste: 79% eficiencia

¿Necesitas el reporte completo por estado?`,
          timestamp: new Date()
        };
      }
    }
    // === CONSULTAS NIVEL 7 - SECRETARIO ===
    else if (lowerQuery.includes("secretario") || lowerQuery.includes("ejecutivo") || lowerQuery.includes("reporte estratégico") || lowerQuery.includes("decisión")) {
      if (!checkAccess(7)) {
        response = getAccessDeniedMessage(7);
      } else {
        response = {
          text: `💎 **INFORMACIÓN EJECUTIVA - NIVEL 7**

**Reporte Ejecutivo - Estado del Sistema:**

**📊 Resultados Clave:**
• Cumplimiento metas anual: 92%
• Presupuesto ejercido: $245,678M (78%)
• Indicadores calidad: ↗️ 8.2/10
• Satisfacción ciudadana: ↗️ 8.7/10

**🚨 Alertas Ejecutivas:**
• 3 estados con cobertura <90%
• 12% procesos con retraso
• 5 alertas presupuestales
• 2 conflictos laborales

**🎯 Decisiones Pendientes:**
• Aprobación presupuesto 2025
• Estrategia digitalización
• Programa formación directiva
• Reforma curricular básica

**📈 Proyecciones Ejecutivas:**
• Meta cobertura 2025: 98%
• Inversión tecnológica: +25%
• Reducción burocracia: -15%
• Internacionalización: +30%

¿Necesita el reporte completo, Señor Secretario?`,
          timestamp: new Date()
        };
      }
    }
    else if (lowerQuery.includes("presupuesto") || lowerQuery.includes("inversión") || lowerQuery.includes("financiero")) {
      if (!checkAccess(7)) {
        response = getAccessDeniedMessage(7);
      } else {
        response = {
          text: `💰 **INFORMACIÓN PRESUPUESTAL - NIVEL 7**

**Estado Presupuestal 2024:**
• Presupuesto asignado: $315,000 MDP
• Presupuesto ejercido: $245,678 MDP (78%)
• Disponible: $69,322 MDP (22%)

**Distribución por Área:**
• Educación básica: 45% ($110M)
• Media superior: 25% ($61M) 
• Superior: 20% ($49M)
• Administración: 10% ($25M)

**🔔 Alertas Financieras:**
• 3 programas con subejercicio
• 2 áreas con sobrecostos
• 1 proyecto con retraso pagos

**📋 Proyecciones 2025:**
• Presupuesto solicitado: $345,000 MDP
• Incremento propuesto: +9.5%
• Nuevos programas: 12
• Inversión tecnología: +15%

¿Requiere el desglose presupuestal detallado?`,
          timestamp: new Date()
        };
      }
    }
    // === CONSULTAS NIVEL 8 - PRESIDENTA ===
    else if (lowerQuery.includes("presidenta") || lowerQuery.includes("nacional") || lowerQuery.includes("impacto nacional") || lowerQuery.includes("país completo")) {
      if (!checkAccess(8)) {
        response = getAccessDeniedMessage(8);
      } else {
        response = {
          text: `👑 **INFORMACIÓN PRESIDENCIAL - NIVEL 8**

**Reporte de Impacto Nacional:**

**🏛️ Estado del Sistema Educativo:**
• Inversión total 2024: $345,000 MDP
• Cobertura nacional: 96.8% 
• Índice desarrollo educativo: 8.7/10
• Posición internacional: 35/180 países

**📈 Logros Destacados:**
• 98% de metas cumplidas
• 1.2M docentes capacitados
• 15,000 escuelas modernizadas
• 95% satisfacción ciudadana

**🎯 Decisiones Estratégicas:**
• Reforma educativa 2025
• Presupuesto educación 2025: +12%
• Programa infraestructura: $15,000M
• Estrategia digital nacional

**🌟 Reconocimientos:**
• UNESCO: Excelencia educativa
• OCDE: Mejora continua
• BID: Innovación en gestión
• ONU: Desarrollo sostenible

**🔮 Visión 2030:**
• Cobertura universal: 100%
• Educación digital: 95%
• Excelencia internacional: Top 20
• Desarrollo integral: 90%

¿En qué más puedo asistirla, Excelentísima Presidenta?`,
          timestamp: new Date()
        };
      }
    }
    else if (lowerQuery.includes("internacional") || lowerQuery.includes("global") || lowerQuery.includes("países")) {
      if (!checkAccess(8)) {
        response = getAccessDeniedMessage(8);
      } else {
        response = {
          text: `🌍 **CONTEXTO INTERNACIONAL - NIVEL 8**

**Posicionamiento Global:**

**📊 Ranking Internacional:**
• Calidad educativa: 35/180 países
• Cobertura: 28/180 países
• Inversión: 42/180 países
• Innovación: 38/180 países

**Comparativa Regional (América Latina):**
1. Chile - Índice: 8.9/10
2. Uruguay - Índice: 8.7/10  
3. **MÉXICO** - Índice: 8.7/10
4. Costa Rica - Índice: 8.5/10
5. Argentina - Índice: 8.3/10

**🤝 Cooperación Internacional:**
• UNESCO: Programa mejora continua
• OCDE: Evaluación estándares
• BID: Financiamiento infraestructura
• UE: Intercambio académico

**🎯 Metas Globales:**
• Top 20 mundial en 2030
• Liderazgo regional en 2027
• Reconocimiento UNESCO 2025
• Cooperación 50 países

¿Necesita el reporte comparativo completo?`,
          timestamp: new Date()
        };
      }
    }
    // CONSULTA DE NIVEL - DISPONIBLE PARA TODOS
    else if (lowerQuery.includes("nivel") || lowerQuery.includes("acceso")) {
      const nivelTextos = {
        1: "Información pública general del sistema educativo",
        2: "Información USICAMM y procesos docentes", 
        3: "Herramientas administrativas y soporte técnico",
        4: "Supervisión y gestión avanzada de procesos",
        5: "Gestión de datos y convocatorias estatales",
        6: "Información estratégica y métricas nacionales",
        7: "Supervisión total del sistema y reportes ejecutivos",
        8: "Información estratégica de máximo nivel nacional"
      };
      
      response = {
        text: `🛡️ **TU NIVEL DE ACCESO**

**Nivel Actual:** ${userLevel} - ${currentUser?.nombre_nivel || 'Público'}

**Capacidades Disponibles:**
${nivelTextos[userLevel]}

**Consultas Disponibles para tu Nivel:**
${getAvailableQueries(userLevel)}

¿En qué área de tu competencia necesitas asistencia?`,
        timestamp: new Date(),
        hasAccessInfo: true,
        requiredLevel: userLevel
      };
    } 
    // AYUDA POR NIVEL
    else if (lowerQuery.includes("ayuda") || lowerQuery.includes("qué puedes") || lowerQuery.includes("cómo funciona")) {
      response = {
        text: getHelpMessage(userLevel),
        timestamp: new Date()
      };
    } else {
      // Respuesta genérica por nivel
      response = {
        text: getGenericResponse(userLevel, query),
        timestamp: new Date()
      };
    }

    setIsTyping(false);
    addBotMessage(response);
    
    if (audioEnabled && response.text && !response.accessDenied) {
      setTimeout(() => speak(response.text), 300);
    }
  };

  // FUNCIONES AUXILIARES
  const getAvailableQueries = (userLevel) => {
    const queries = {
      1: `• "educación México" - Información general
• "noticias educación" - Eventos públicos
• "sistema educativo" - Datos nacionales`,

      2: `• "convocatorias" - Procesos USICAMM  
• "admisión" - Proceso de ingreso
• "venus" - Plataforma de servicios
• "promoción" - Ascensos y horas
• "reconocimiento" - Becas y tutorías`,

      3: `• "soporte técnico" - Herramientas administrativas
• "herramientas" - Recursos operativos
• "reportes" - Métricas del sistema
• "tickets" - Gestión de incidencias`,

      4: `• "supervisión" - Monitoreo de procesos
• "director procesos" - Gestión directiva
• "indicadores" - Métricas de desempeño
• "equipo" - Gestión de colaboradores`,

      5: `• "estatal" - Gestión por entidad
• "jurisdicción" - Datos territoriales
• "municipio" - Coordinación local
• "regional" - Información zonal`,

      6: `• "nacional" - Métricas federales
• "estratégico" - Indicadores nacionales
• "comparativo" - Análisis por estados
• "ranking" - Posicionamiento estatal`,

      7: `• "secretario" - Reportes ejecutivos
• "ejecutivo" - Decisiones estratégicas
• "presupuesto" - Información financiera
• "decisión" - Alertas críticas`,

      8: `• "presidenta" - Impacto nacional
• "nacional" - Reportes presidenciales
• "internacional" - Contexto global
• "países" - Comparativa mundial`
    };

    return queries[userLevel] || queries[1];
  };

  const getHelpMessage = (userLevel) => {
    const helpMessages = {
      1: `¡Por supuesto! Como usuario público puedo brindarte:

**📋 Información General:**
• Datos del sistema educativo mexicano
• Eventos y noticias públicas
• Calendarios educativos
• Enlaces oficiales

Escribe tu consulta y con gusto te ayudaré.`,

      2: `¡Claro! Como asistente de maestras y maestros puedo ayudarte con:

**🎯 Procesos USICAMM:**
• Convocatorias activas
• Admisión, Promoción, Reconocimiento
• Proyecto VENUS
• Elementos multifactoriales
• Cursos y capacitación

¿Sobre qué proceso necesitas información?`,

      3: `¡Por supuesto! Como asistente administrativo tengo acceso a:

**🛠️ Herramientas Operativas:**
• Soporte técnico
• Gestión de usuarios
• Reportes de sistema
• Mantenimiento preventivo
• Tickets de incidencias

¿En qué proceso administrativo necesitas apoyo?`,

      4: `¡Claro! Como asistente directivo puedo proporcionarte:

**👨‍💼 Gestión Directiva:**
• Supervisión de procesos
• Indicadores de desempeño
• Alertas y monitoreo
• Reportes de avance
• Gestión de equipo

¿Qué proceso necesitas supervisar?`,

      5: `¡Por supuesto! Como asistente estatal tengo acceso a:

**🗺️ Gestión Territorial:**
• Datos por entidad federativa
• Convocatorias locales
• Métricas estatales
• Coordinación municipal
• Análisis regional

¿De qué estado necesitas información?`,

      6: `¡Claro! Como asistente federal puedo brindarte:

**🇲🇽 Visión Nacional:**
• Métricas estratégicas
• Indicadores nacionales
• Proyecciones y tendencias
• Análisis comparativos
• Ranking por estados

¿Qué información nacional necesitas?`,

      7: `¡Por supuesto, Señor Secretario! Como asistente ejecutivo tengo acceso a:

**💎 Nivel Ejecutivo:**
• Reportes estratégicos
• Decisiones pendientes
• Alertas críticas
• Proyecciones presupuestales
• Información financiera

¿Qué reporte necesita revisar?`,

      8: `¡Es un honor, Excelentísima Presidenta! Como asistente presidencial tengo acceso a:

**👑 Nivel Presidencial:**
• Impacto nacional completo
• Decisiones estratégicas
• Reconocimientos internacionales
• Proyecciones de desarrollo
• Contexto global

¿En qué más puedo servirla?`
    };

    return helpMessages[userLevel] || helpMessages[1];
  };

  const getGenericResponse = (userLevel, query) => {
    const genericResponses = {
      1: `Entiendo tu consulta sobre "${query}".

Como usuario público, puedo brindarte información general sobre:
• Sistema educativo mexicano
• Eventos y noticias públicas  
• Datos estadísticos básicos

¿Podrías reformular tu pregunta dentro de estas áreas?`,

      2: `Entiendo tu consulta sobre "${query}".

Como maestro/a, puedo ayudarte con información específica de USICAMM:
• Convocatorias y procesos
• Admisión, Promoción, Reconocimiento
• VENUS y plataformas
• Cursos y desarrollo profesional

¿Sobre qué área de USICAMM necesitas información?`,

      3: `Entiendo tu consulta sobre "${query}".

Como personal administrativo, puedo asistirte con:
• Herramientas operativas
• Soporte técnico
• Procesos administrativos
• Reportes de sistema
• Gestión de tickets

¿En qué proceso administrativo necesitas ayuda?`,

      4: `Entiendo tu consulta sobre "${query}".

Como director de procesos, puedo proporcionarte:
• Supervisión de procesos
• Indicadores de gestión
• Alertas y monitoreo
• Reportes directivos
• Gestión de equipo

¿Qué aspecto de la supervisión necesitas revisar?`,

      5: `Entiendo tu consulta sobre "${query}".

Como representante estatal, puedo brindarte:
• Gestión territorial
• Datos estatales
• Convocatorias locales
• Coordinación regional
• Análisis municipal

¿De qué entidad federativa necesitas información?`,

      6: `Entiendo tu consulta sobre "${query}".

Como autoridad federal, puedo acceder a:
• Métricas nacionales
• Indicadores estratégicos
• Análisis comparativos
• Proyecciones nacionales
• Ranking estatal

¿Qué información a nivel federal necesitas?`,

      7: `Entiendo su consulta sobre "${query}".

Señor Secretario, puedo proporcionarle:
• Reportes ejecutivos
• Decisiones estratégicas
• Alertas críticas del sistema
• Proyecciones institucionales
• Información presupuestal

¿Qué reporte estratégico necesita?`,

      8: `Entiendo su consulta sobre "${query}".

Excelentísima Presidenta, es un honor atenderla. Puedo proporcionarle:
• Información de impacto nacional
• Decisiones estratégicas de Estado
• Reconocimientos internacionales
• Proyecciones de desarrollo nacional
• Contexto global comparativo

¿En qué más puedo servirla?`
    };

    return genericResponses[userLevel] || genericResponses[1];
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      processQuery(inputValue);
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickAction = (query) => {
    processQuery(query);
  };

  const toggleAudio = () => {
    if (audioEnabled) {
      window.speechSynthesis.cancel();
    }
    setAudioEnabled(!audioEnabled);
  };

  return (
    <div className="flex flex-col h-full bg-[#1a1a1a]">
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto px-4 py-4"
        style={{ maxHeight: isWidget ? "400px" : "auto" }}
      >
        <AnimatePresence>
          {messages.map((message, index) => (
            <MessageBubble 
              key={index} 
              message={message} 
              isBot={message.isBot}
              nivelAcceso={currentUser?.nivel_acceso}
              isWidget={isWidget}
            />
          ))}
        </AnimatePresence>
        
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {messages.length <= 1 && !isWidget && (
        <QuickActions onActionClick={handleQuickAction} />
      )}

      <div className="bg-[#0d0d0d] border-t border-gray-800 px-3 py-3 flex-shrink-0">
        <div className="flex gap-2">
          <Button
            onClick={toggleAudio}
            variant="outline"
            size="icon"
            className={`${
              audioEnabled 
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 hover:bg-emerald-500/30' 
                : 'bg-gray-800 border-gray-700 text-gray-500 hover:bg-gray-700'
            } rounded-lg transition-all`}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu consulta..."
            className="flex-1 bg-gray-900 border-gray-700 text-white placeholder:text-gray-500 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-lg text-sm font-mono"
          />
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-lg px-4 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}