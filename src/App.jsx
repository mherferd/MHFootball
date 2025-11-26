import { useState, useEffect } from 'react';
import jugadores from './jugadores.json';

// --- FUNCIÓN PARA GENERAR PISTAS ALEATORIAS (ACTUALIZADA) ---
const generarPistas = (jugador, nivel) => {
  const todasLasPistas = [
    { key: 'equipo', label: '🏟️ Equipo', value: jugador.equipo_actual },
    { key: 'posicion', label: '⚽ Posición', value: jugador.posicion_principal },
    { key: 'nacionalidad', label: '🌍 Nacionalidad', value: jugador.nacionalidad },
    { key: 'goles', label: '🎯 Goles última temporada', value: jugador.goles_ultima_temporada },
    // --- NUEVAS PISTAS ---
    { key: 'edad', label: '🎂 Edad', value: `${jugador.edad} años` },
    { key: 'numero', label: '👕 Dorsal', value: `#${jugador.numero_camiseta}` },
    { key: 'altura', label: '📏 Altura', value: `${jugador.altura_cm} cm` },
  ];

  // Función simple para barajar un array
  const barajar = (array) => [...array].sort(() => Math.random() - 0.5);

  switch (nivel) {
    case 'facil':
      return barajar(todasLasPistas).slice(0, 4); // Muestra 4 de las 7 posibles
    case 'medio':
      return barajar(todasLasPistas).slice(0, 3); // Muestra 3 de las 7 posibles
    case 'dificil':
      return barajar(todasLasPistas).slice(0, 2); // Muestra 2 de las 7 posibles
    default:
      return todasLasPistas;
  }
};

function App() {
  // --- 1. ESTADOS ---
  const [jugadorActual, setJugadorActual] = useState(null);
  const [respuestaUsuario, setRespuestaUsuario] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [mostrarRespuesta, setMostrarRespuesta] = useState(false);
  const [racha, setRacha] = useState(0);
  const [dificultad, setDificultad] = useState('facil');
  const [pistasAMostrar, setPistasAMostrar] = useState([]);
  const [sugerencias, setSugerencias] = useState([]);
  const [mostrarSugerencias, setMostrarSugerencias] = useState(false);

  // --- 2. EFECTOS (Hooks) ---
  // Efecto para elegir el primer jugador al cargar
  useEffect(() => {
    elegirJugadorAleatorio();
  }, []); // El array vacío asegura que solo se ejecute una vez

  // Efecto para actualizar las pistas cuando cambia la dificultad
  useEffect(() => {
    if (jugadorActual) {
      const pistas = generarPistas(jugadorActual, dificultad);
      setPistasAMostrar(pistas);
    }
  }, [dificultad]); // Se ejecuta solo cuando la dificultad cambia

  // --- 3. FUNCIONES AUXILIARES ---
  const elegirJugadorAleatorio = () => {
    // Comprobación de seguridad por si el JSON está vacío
    if (!jugadores || jugadores.length === 0) {
      console.error("Error: El array de jugadores está vacío o no se ha cargado.");
      return;
    }
    
    const indiceAleatorio = Math.floor(Math.random() * jugadores.length);
    const nuevoJugador = jugadores[indiceAleatorio];
    setJugadorActual(nuevoJugador);
    
    const pistas = generarPistas(nuevoJugador, dificultad);
    setPistasAMostrar(pistas);
    
    // Reseteamos el resto de estados
    setRespuestaUsuario('');
    setMensaje('');
    setMostrarRespuesta(false);
    setSugerencias([]);
    setMostrarSugerencias(false);
  };

  // --- 4. MANEJADORES DE EVENTOS ---
  const handleInputChange = (e) => {
    const valor = e.target.value;
    setRespuestaUsuario(valor);

    if (valor.length > 0) {
      const filtradas = jugadores.filter(jugador =>
        jugador.nombre.toLowerCase().includes(valor.toLowerCase())
      );
      setSugerencias(filtradas);
      setMostrarSugerencias(true);
    } else {
      setSugerencias([]);
      setMostrarSugerencias(false);
    }
  };

  const handleSugerenciaClick = (nombre) => {
    setRespuestaUsuario(nombre);
    setSugerencias([]);
    setMostrarSugerencias(false);
  };

  const handleGuess = (e) => {
    e.preventDefault();
    if (respuestaUsuario.toLowerCase().trim() === jugadorActual.nombre.toLowerCase()) {
      setMensaje('¡CORRECTO! ¡Eres un crack!');
      setRacha(racha + 1);
    } else {
      setMensaje(`Incorrecto. El jugador era: ${jugadorActual.nombre}`);
      setRacha(0);
    }
    setMostrarRespuesta(true);
    setSugerencias([]);
    setMostrarSugerencias(false);
  };

  // --- 5. RENDERIZADO ---
  if (!jugadorActual) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-400 mx-auto mb-4"></div>
          <p className="text-white text-2xl font-bold">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    // ... El JSX del return se queda exactamente igual que antes ...
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 relative overflow-hidden">
      {/* Patrón de campo de fútbol en el fondo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 right-0 h-1 bg-white"></div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white"></div>
        <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white transform -translate-x-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 border-4 border-white rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Efectos de luz animados */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {/* Header con logo */}
        <div className="mb-8 text-center">
          <h1 className="text-6xl md:text-7xl font-black mb-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
            MHFootball
          </h1>
          <p className="text-gray-300 text-lg tracking-widest uppercase font-semibold">Demuestra tu conocimiento</p>
        </div>

        {/* Racha */}
        <div className="mb-8">
          <div className="bg-gradient-to-br from-yellow-500 to-orange-600 px-8 py-4 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform">
            <p className="text-xs text-yellow-100 font-semibold uppercase text-center">Racha</p>
            <p className="text-4xl font-black text-white text-center">{racha} 🔥</p>
          </div>
        </div>

        {/* Card principal del juego */}
        <div className="w-full max-w-2xl bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700/50">
          <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
            ¿Quién es el jugador?
          </h2>

          {/* --- BOTONES DE DIFICULTAD --- */}
          <div className="flex justify-center gap-2 mb-6">
            {['facil', 'medio', 'dificil'].map((nivel) => (
              <button
                key={nivel}
                onClick={() => setDificultad(nivel)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
                  dificultad === nivel
                    ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                }`}
              >
                {nivel}
              </button>
            ))}
          </div>
          
          {/* --- TARJETAS DE PISTAS DINÁMICAS --- */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {pistasAMostrar.map((pista) => (
              <div key={pista.key} className="bg-gradient-to-br from-gray-700 to-gray-800 p-4 rounded-xl border border-gray-600 hover:border-green-500 transition-all transform hover:scale-105">
                <p className="text-xs text-gray-400 uppercase font-semibold mb-1">{pista.label}</p>
                <p className="text-lg font-bold text-white">{pista.value}</p>
              </div>
            ))}
          </div>

          {/* Input y sugerencias */}
          <div className="relative">
            <div onSubmit={handleGuess} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={respuestaUsuario}
                  onChange={handleInputChange}
                  placeholder="Escribe el nombre del jugador..."
                  className="w-full px-6 py-4 rounded-xl bg-gray-700/50 backdrop-blur text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-green-500/50 border border-gray-600 text-lg transition-all"
                  disabled={mostrarRespuesta}
                  autoComplete="off"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !mostrarRespuesta) {
                      handleGuess(e);
                    }
                  }}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl">
                  ⚽
                </div>
              </div>
              
              <button 
                onClick={handleGuess}
                disabled={mostrarRespuesta}
                className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl text-lg uppercase tracking-wider"
              >
                {mostrarRespuesta ? '✓ Respondido' : 'Adivinar'}
              </button>
            </div>

            {/* Lista de sugerencias */}
            {mostrarSugerencias && sugerencias.length > 0 && (
              <ul className="absolute z-20 w-full bg-gray-800/95 backdrop-blur-xl mt-2 rounded-xl shadow-2xl max-h-64 overflow-y-auto border border-gray-700">
                {sugerencias.map((jugador) => (
                  <li
                    key={jugador.id}
                    onClick={() => handleSugerenciaClick(jugador.nombre)}
                    className="px-6 py-3 hover:bg-gradient-to-r hover:from-green-600 hover:to-blue-600 cursor-pointer transition-all text-white border-b border-gray-700 last:border-b-0 flex items-center gap-3"
                  >
                    <span className="text-green-400">⚽</span>
                    <span className="font-medium">{jugador.nombre}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Resultado */}
          {mostrarRespuesta && (
            <div className="mt-8 text-center">
              <div className={`p-6 rounded-2xl mb-4 ${mensaje.includes('CORRECTO') ? 'bg-gradient-to-r from-green-500/20 to-blue-500/20 border-2 border-green-500' : 'bg-gradient-to-r from-red-500/20 to-orange-500/20 border-2 border-red-500'}`}>
                <p className={`text-3xl font-black ${mensaje.includes('CORRECTO') ? 'text-green-400' : 'text-red-400'}`}>
                  {mensaje}
                </p>
              </div>
              <button 
                onClick={elegirJugadorAleatorio}
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-2xl uppercase tracking-wider"
              >
                Siguiente Jugador
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Desarrollado con ❤️ para los amantes del fútbol</p>
        </div>
      </div>
    </div>
  );
}

export default App;