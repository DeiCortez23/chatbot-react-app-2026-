import React from "react";
import ChatInterface from "@/components/chat/ChatInterface";

export default function Chat() {
  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <div className="bg-[#0d0d0d] border-b border-gray-800 px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 border-2 border-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-emerald-400 font-bold font-mono">G</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-mono">GOBI Asistente Virtual</h1>
              <p className="text-xs text-emerald-400 font-mono">Sistema de Control Educativo</p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[calc(100vh-80px)]">
        <div className="max-w-4xl mx-auto h-full">
          <ChatInterface isWidget={false} />
        </div>
      </div>
    </div>
  );
}