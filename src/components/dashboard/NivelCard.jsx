import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function NivelCard({ 
  title, 
  description, 
  icon: Icon, 
  requiredLevel, 
  userLevel,
  children,
  gradient 
}) {
  const hasAccess = userLevel >= requiredLevel;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`relative overflow-hidden transition-all duration-300 ${
        hasAccess 
          ? 'hover:shadow-xl border-blue-200 bg-white' 
          : 'border-gray-200 bg-gray-50 opacity-75'
      }`}>
        <div className={`absolute top-0 right-0 w-40 h-40 transform translate-x-12 -translate-y-12 ${gradient} rounded-full opacity-10`} />
        
        <CardHeader className="relative">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              {Icon && (
                <div className={`p-3 rounded-xl ${gradient} bg-opacity-20`}>
                  <Icon className={`w-6 h-6 ${gradient.replace('bg-', 'text-')}`} />
                </div>
              )}
              <div>
                <CardTitle className="text-lg font-bold text-gray-900">
                  {title}
                </CardTitle>
                <p className="text-sm text-gray-500 mt-1">{description}</p>
              </div>
            </div>
            <Badge variant={hasAccess ? "default" : "secondary"} className="flex items-center gap-1">
              {hasAccess ? (
                <span className="text-green-600">✓ Acceso</span>
              ) : (
                <>
                  <Lock className="w-3 h-3" />
                  Nivel {requiredLevel}+
                </>
              )}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="relative">
          {hasAccess ? (
            children
          ) : (
            <div className="py-8 text-center">
              <Lock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-600 font-medium">
                Por razones de seguridad, no puedes acceder a esta información.
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Si tienes alguna duda, te recomiendo contactar al responsable de tu área.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}