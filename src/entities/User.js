// src/entities/User.js
export const User = {
  async me() {
    try {
      const user = localStorage.getItem("user");
      if (!user) throw new Error("Usuario no autenticado");
      return JSON.parse(user);
    } catch (error) {
      throw new Error("Error al cargar usuario: " + error.message);
    }
  },

  async login(nivel = 8) {
    try {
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

      const fakeUser = {
        id: 1,
        full_name: "David Cortez",
        email: "david@example.com",
        curp: "DACO900101HDFXXX01",
        telefono: "5512345678",
        area: "Secretaría de Educación",
        estado: "Ciudad de México",
        nivel_acceso: nivel,
        nombre_nivel: nivelesNombres[nivel] || "Público",
      };

      localStorage.setItem("user", JSON.stringify(fakeUser));
      return fakeUser;
    } catch (error) {
      throw new Error("Error en login: " + error.message);
    }
  },

  async logout() {
    try {
      localStorage.removeItem("user");
      return true;
    } catch (error) {
      throw new Error("Error en logout: " + error.message);
    }
  },

  async updateMyUserData(data) {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const updated = { ...user, ...data };
      localStorage.setItem("user", JSON.stringify(updated));
      
      // Disparar evento personalizado para notificar cambios
      window.dispatchEvent(new Event('userUpdated'));
      
      return updated;
    } catch (error) {
      throw new Error("Error al actualizar usuario: " + error.message);
    }
  },

  async changeLevel(nivel) {
    return await this.login(nivel);
  }
};