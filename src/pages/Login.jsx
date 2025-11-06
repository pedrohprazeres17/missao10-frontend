import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'; // <<< 1. IMPORTAMOS NOSSOS ESTILOS

export default function Login() {
  const [senha, setSenha] = useState(''); 
  const [erro, setErro] = useState(null); 
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 

  const handleSubmit = async (event) => {
    event.preventDefault(); 
    setLoading(true); 
    setErro(null); 

    try {
      const response = await fetch('http://localhost:3000/validar-senha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senha: senha }), 
      });

      const data = await response.json(); 
      setLoading(false); 

      if (data.valida === true) {
        // <<< MELHORIA DE UX: Removemos o alert() >>>
        // O usuário verá o botão "Entrando..." e depois o redirecionamento.
        // Isso é feedback o suficiente.
        localStorage.setItem('user_token', 'token_secreto_validado_123');
        navigate('/');
      } else {
        setErro(data.erros.join(', ')); 
      }
    } catch (error) {
      setLoading(false);
      setErro('Não foi possível conectar ao servidor. Tente novamente.');
      console.error('Erro de rede:', error);
    }
  };

  // <<< MUDANÇA NA UI: Aplicamos as classes CSS >>>
  return (
    <div className="card">
      <h1>Entrar</h1>
      <p>Use a senha da Missão 9 para continuar.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="senha">Senha</label>
          <input 
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)} 
            required 
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      {/* Usamos nossa classe de erro personalizada */}
      {erro && (
        <p className="error-message">
          {erro}
        </p>
      )}
    </div>
  );
}