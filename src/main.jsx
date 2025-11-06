import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import './index.css'
import './App.css'

// Importa nossas páginas
import Login from './pages/Login.jsx';
import Piadas from './pages/Piadas.jsx';

// <<< MUDANÇA 1: Importar o Guardião >>>
import PrivateRoute from './components/PrivateRoute.jsx';


const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />, 
  },
  {
    path: "/", 
    // <<< MUDANÇA 2: "Embrulhar" a rota de Piadas >>>
    // Agora, para acessar a rota "/", o usuário DEVE passar
    // pela lógica do <PrivateRoute>
    element: (
      <PrivateRoute>
        <Piadas />
      </PrivateRoute>
    ),
  },
]);


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)