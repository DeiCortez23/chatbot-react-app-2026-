import React from "react";
import { motion } from "framer-motion";
import { Bot, User, Shield, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function MessageBubble({ message, isBot, nivelAcceso, isWidget = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-2 ${isBot ? 'justify-start' : 'justify-end'} mb-3`}
    >
      {isBot && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
      )}
      
      <div className={`max-w-[80%] ${isBot ? '' : 'order-1'}`}>
        <div className={`rounded-xl px-3 py-2 shadow-md ${
          isBot 
            ? message.accessDenied 
              ? 'bg-red-900/50 text-red-100 border border-red-700' 
              : 'bg-gray-800 text-gray-100 border border-gray-700'
            : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
        }`}>
          {message.hasAccessInfo && (
            <div className="mb-2 pb-2 border-b border-gray-600">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-3 h-3 text-emerald-400" />
                <span className="text-xs font-semibold text-gray-400 font-mono">NIVEL REQUERIDO</span>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500 font-mono text-xs">
                NIVEL {message.requiredLevel}+
              </Badge>
            </div>
          )}

          {message.accessDenied && (
            <div className="mb-2 pb-2 border-b border-red-600">
              <div className="flex items-center gap-2 mb-1">
                <Lock className="w-3 h-3 text-red-400" />
                <span className="text-xs font-semibold text-red-400 font-mono">ACCESO DENEGADO</span>
              </div>
              <Badge className="bg-red-500/20 text-red-400 border border-red-500 font-mono text-xs">
                NIVEL {message.requiredLevel}+ REQUERIDO
              </Badge>
            </div>
          )}
          
          <p className="text-xs leading-relaxed whitespace-pre-wrap font-mono">{message.text}</p>
          
          {message.data && (
            <div className="mt-2 pt-2 border-t border-gray-600">
              {message.data}
            </div>
          )}
        </div>
        <p className={`text-xs mt-1 font-mono ${isBot ? 'text-gray-600' : 'text-gray-600 text-right'}`}>
          {new Date(message.timestamp).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>

      {!isBot && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg flex-shrink-0">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </motion.div>
  );
}