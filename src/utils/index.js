export const createPageUrl = (pageName) => {
  const routes = {
    'MiPerfil': '/miperfil',
    'Chat': '/chat',
    'Niveles': '/niveles'
  };
  return routes[pageName] || '/';
};