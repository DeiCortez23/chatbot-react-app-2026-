import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

export default function ConvocatoriasActivas() {
  const convocatorias = [
    {
      titulo: "Promoción Horizontal 2024",
      fecha: "15 de Enero - 28 de Febrero 2024",
      estado: "Ciudad de México",
      estatus: "Abierta",
      color: "bg-green-500"
    },
    {
      titulo: "Ingreso al Servicio Profesional Docente",
      fecha: "1 de Marzo - 30 de Abril 2024",
      estado: "Nacional",
      estatus: "Próximamente",
      color: "bg-blue-500"
    },
    {
      titulo: "Cambio de Centro de Trabajo",
      fecha: "15 de Febrero - 15 de Marzo 2024",
      estado: "Jalisco",
      estatus: "Abierta",
      color: "bg-green-500"
    }
  ];

  return (
    <div className="space-y-4">
      {convocatorias.map((conv, index) => (
        <Card key={index} className="border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-lg text-gray-900">{conv.titulo}</h3>
              <Badge className={`${conv.color} text-white border-none`}>
                {conv.estatus}
              </Badge>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{conv.fecha}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{conv.estado}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}