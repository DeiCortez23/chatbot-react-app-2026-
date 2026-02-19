import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChatInterface from "./ChatInterface";
import gobiImage from "@/assets/gobi.jpg"; // 🔹 Asegúrate que la imagen esté aquí

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <>
      {/* 🔹 BOTÓN FLOTANTE */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={() => setIsOpen(true)}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-2xl border-4 border-white p-0 overflow-hidden relative"
            >
              <motion.img
                src={gobiImage}
                alt="GOBi"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.08 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="w-full h-full object-cover"
              />

              {/* 🔴 Luz roja cuando está cerrado */}
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔹 WIDGET DEL CHAT */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              height: isMinimized ? "70px" : "600px",
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[420px] bg-[#0b0f0e] rounded-3xl shadow-2xl border border-emerald-500/30 overflow-hidden backdrop-blur-md"
            style={{ maxHeight: "85vh" }}
          >
            {/* 🔹 Header con GOBi */}
            <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 p-4 flex items-center justify-between border-b border-emerald-500/30">
              <div className="flex items-center gap-3">
                <motion.img
                  src={gobiImage}
                  alt="GOBi"
                  className="w-10 h-10 rounded-lg shadow-md"
                  whileHover={{ scale: 1.05 }}
                />
                <div>
                  <h3 className="font-bold text-white text-sm font-mono">
                    GOBi Asistente Virtual
                  </h3>
                  <div className="flex items-center gap-2">
                    {/* 🟢 Luz verde cuando está abierto */}
                    <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-white/80 font-mono">
                      En línea
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white hover:bg-white/10 h-8 w-8"
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4" />
                  ) : (
                    <Minimize2 className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/10 h-8 w-8"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* 🔹 Fondo decorativo con marca de agua */}
            {!isMinimized && (
              <div className="relative h-[calc(100%-70px)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#001a14]/30 to-[#000]/80" />
                <img
                  src={gobiImage}
                  alt="GOBi marca de agua"
                  className="absolute bottom-0 right-0 w-40 opacity-10 pointer-events-none"
                />
                <div className="relative z-10 h-full">
                  <ChatInterface isWidget={true} />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
