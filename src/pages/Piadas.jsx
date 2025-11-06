import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'; // <<< 1. IMPORTAMOS NOSSOS ESTILOS

export default function Piadas() {
  const [piada, setPiada] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); 

  useEffect(() => {
    const buscarPiada = async () => {
      try {
        const response = await fetch('http://localhost:3001/piada');
        if (!response.ok) {
          throw new Error('Falha ao buscar a piada. O servidor Piadista está no ar?');
        }
        const data = await response.json(); 
        setPiada(data.piada); 
        setLoading(false); 
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    buscarPiada(); 
  }, []); 

  const handleLogout = () => {
    localStorage.removeItem('user_token'); 
    navigate('/login'); 
  };

  // <<< MUDANÇA NA UI: Aplicamos as classes CSS >>>
  const renderizarConteudo = () => {
    if (loading) {
      return <p className="loading-message">Procurando uma piada boa...</p>;
    }
    if (error) {
      return <p className="error-message">{error}</p>;
    }
    return (
      <blockquote>
        "{piada}"
      </blockquote>
    );
  };

  return (
    <div className="card">
      <div className="piada-header">
        <h1>Piada do Dia</h1>
        <button onClick={handleLogout} className="button-logout">
          Sair
        </button>
      </div>
      
      <div className="piada-container">
        {renderizarConteudo()}
      </div>
    </div>
  );
}