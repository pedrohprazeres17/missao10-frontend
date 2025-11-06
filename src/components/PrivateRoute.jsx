import React from 'react';
import { Navigate } from 'react-router-dom';

// Este componente é um "Wrapper" (um "Embrulho")
// Ele recebe 'children', que são os componentes filhos (no caso, a página Piadas)
export default function PrivateRoute({ children }) {
  
  // 1. Verificamos se o nosso token existe no localStorage
  const isAuthenticated = localStorage.getItem('user_token');

  if (isAuthenticated) {
    // 2. Se o token existe (está logado), renderize o filho (a página Piadas)
    return children;
  } else {
    // 3. Se o token NÃO existe, redirecione o usuário para /login
    return <Navigate to="/login" replace />;
  }
}