import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import MiPerfil from "./pages/MiPerfil";
import Chat from "./pages/Chat";
import Niveles from "./pages/Niveles";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<MiPerfil />} />
        <Route path="/miperfil" element={<MiPerfil />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/niveles" element={<Niveles />} />
      </Routes>
    </Layout>
  );
}