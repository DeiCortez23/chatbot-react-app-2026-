import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, School, Award, TrendingUp } from "lucide-react";

export default function EstadisticasPublicas() {
  const stats = [
    { label: "Maestros Registrados", value: "1,245,678", icon: Users, color: "bg-blue-500" },
    { label: "Escuelas en el Sistema", value: "98,432", icon: School, color: "bg-green-500" },
    { label: "Convocatorias Activas", value: "156", icon: Award, color: "bg-purple-500" },
    { label: "Procesos en Curso", value: "23", icon: TrendingUp, color: "bg-orange-500" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="relative overflow-hidden border-none shadow-lg bg-white">
          <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-8 -translate-y-8 ${stat.color} rounded-full opacity-10`} />
          <CardHeader className="pb-3">
            <div className={`w-12 h-12 ${stat.color} bg-opacity-20 rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">{stat.value}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}