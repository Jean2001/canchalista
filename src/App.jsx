import React, { useState } from 'react';
import { Search, Users, Calendar, MapPin, Clock, CheckCircle, ChevronLeft, Star, Phone, Menu, X, ArrowRight, MessageCircle, Info, Shield, Target, QrCode, Wallet, Banknote, Send } from 'lucide-react';

// Local real-world data based on Nuevo Chimbote
const mockCourts = [
  {
    id: 1,
    name: "CAMPO SINTÉTICO LEO SOCCER",
    address: "Av Brasil, Nuevo Chimbote",
    price: "S/ 50.00",
    rating: 4.7,
    availableTimes: ["18:00", "19:00", "20:00", "22:00"],
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Cancha Grass Artificial 'El Chato Gol'",
    address: "Au. Panamericana N, Nuevo Chimbote",
    price: "S/ 45.00",
    rating: 5.0,
    availableTimes: ["17:00", "19:00", "21:00"],
    image: "https://images.unsplash.com/photo-1652190364244-96ad73c21c4c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "CAMPO SINTÉTICO DEPORSHEVA",
    address: "Los Alamos, Nuevo Chimbote",
    price: "S/ 60.00",
    rating: 4.8,
    availableTimes: ["20:00", "21:00", "22:00"],
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "DEPOR SANVEL",
    address: "Jirón, Inti Raymi mz D, Nuevo Chimbote",
    price: "S/ 55.00",
    rating: 4.5,
    availableTimes: ["16:00", "18:00", "23:00"],
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?q=80&w=800&auto=format&fit=crop"
  }
];

const mockPlayers = [
  { id: 1, name: "Carlos Vargas", position: "Delantero", availability: "Hoy, 18:00 - 22:00", phone: "+51 987 654 321", color: "bg-blue-100 text-blue-700" },
  { id: 2, name: "Miguel Rojas", position: "Portero", availability: "Fines de semana", phone: "+51 912 345 678", color: "bg-green-100 text-green-700" },
  { id: 3, name: "Luis Mendoza", position: "Defensa", availability: "Lunes a Viernes, noches", phone: "+51 999 888 777", color: "bg-yellow-100 text-yellow-700" },
  { id: 4, name: "Jorge Silva", position: "Mediocampista", availability: "Hoy, a partir de las 20:00", phone: "+51 977 666 555", color: "bg-purple-100 text-purple-700" }
];

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // home, search, results, confirm, players, about
  const [searchParams, setSearchParams] = useState({ location: 'Nuevo Chimbote', date: '', time: '' });
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [playersList, setPlayersList] = useState(mockPlayers);

  const Logo = ({ className = "", textColor = "text-white" }) => (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#22C55E] to-[#16a34a] rounded-xl shadow-lg shadow-green-500/30 transform -rotate-6">
        <div className="absolute inset-1 border-2 border-white/30 rounded-lg"></div>
        <div className="w-1/2 h-[2px] bg-white/70 absolute top-1/2 -translate-y-1/2"></div>
        <div className="w-[12px] h-[12px] border-2 border-white/70 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      <span className={`text-xl sm:text-2xl font-extrabold tracking-tight drop-shadow-sm ${textColor}`}>
        Cancha<span className="text-[#22C55E]">Lista</span>
      </span>
    </div>
  );

  // Common Header Component
  const Header = () => (
    <header className="bg-[#1E293B] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          className="cursor-pointer transition-transform hover:scale-105" 
          onClick={() => setCurrentView('home')}
        >
          <Logo />
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          <button 
            onClick={() => setCurrentView('search')} 
            className={`font-medium transition-colors ${currentView === 'search' || currentView === 'results' ? 'text-[#22C55E]' : 'text-gray-300 hover:text-white'}`}
          >
            Buscar Cancha
          </button>
          <button 
            onClick={() => setCurrentView('players')} 
            className={`font-medium transition-colors ${currentView === 'players' ? 'text-[#22C55E]' : 'text-gray-300 hover:text-white'}`}
          >
            Jugadores
          </button>
          <button 
            onClick={() => setCurrentView('about')} 
            className={`font-medium transition-colors ${currentView === 'about' ? 'text-[#22C55E]' : 'text-gray-300 hover:text-white'}`}
          >
            ¿Quiénes Somos?
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 -mr-2 text-gray-300 hover:text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0f172a] border-t border-gray-800 shadow-xl absolute w-full left-0 z-40">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button 
              onClick={() => { setCurrentView('search'); setIsMobileMenuOpen(false); }} 
              className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${currentView === 'search' ? 'bg-[#1E293B] text-[#22C55E]' : 'text-gray-300 hover:bg-[#1E293B] hover:text-white'}`}
            >
              Buscar Cancha
            </button>
            <button 
              onClick={() => { setCurrentView('players'); setIsMobileMenuOpen(false); }} 
              className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${currentView === 'players' ? 'bg-[#1E293B] text-[#22C55E]' : 'text-gray-300 hover:bg-[#1E293B] hover:text-white'}`}
            >
              Jugadores de Emergencia
            </button>
            <button 
              onClick={() => { setCurrentView('about'); setIsMobileMenuOpen(false); }} 
              className={`block w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${currentView === 'about' ? 'bg-[#1E293B] text-[#22C55E]' : 'text-gray-300 hover:bg-[#1E293B] hover:text-white'}`}
            >
              ¿Quiénes Somos?
            </button>
          </div>
        </div>
      )}
    </header>
  );

  const HomeView = () => (
    <div className="flex flex-col flex-grow bg-gray-50">
      <div className="relative flex-grow flex items-center justify-center bg-gray-900 overflow-hidden py-20 px-4 min-h-[80vh]">
        {/* Hero Background using CSS patterns instead of broken external images for reliability */}
        <div className="absolute inset-0 z-0 bg-[#0f172a]">
           <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#1e293b 2px, transparent 2px)', backgroundSize: '30px 30px', opacity: 0.3 }}></div>
           <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#0f172a] to-transparent"></div>
           {/* Abstract shape */}
           <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[50%] bg-[#22c55e] rounded-full blur-[120px] opacity-20"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#1e293b] border border-gray-700 shadow-sm">
            <span className="text-[#22c55e] font-semibold text-sm">⚽ Tu próxima pichanga, asegurada.</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            No canceles <br /> tu <span className="text-[#22C55E] relative inline-block">
              Pichanga
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#22C55E] opacity-70" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 10 Q 50 20 100 10" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light">
            Encuentra y reserva canchas sintéticas en Nuevo Chimbote al instante. ¿Te falta uno? Consigue jugadores de emergencia.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => setCurrentView('search')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#22C55E] hover:bg-[#16a34a] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/20"
            >
              <Search size={20} />
              Buscar Cancha
            </button>
            <button 
              onClick={() => setCurrentView('players')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1e293b] text-white hover:bg-gray-800 border border-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg"
            >
              <Users size={20} />
              Buscar Jugador
            </button>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#22c55e]">
                    <Search size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1e293b] mb-2">Búsqueda Rápida</h3>
                <p className="text-gray-500">Encuentra canchas disponibles cerca de ti en segundos.</p>
            </div>
            <div className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                    <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1e293b] mb-2">Reserva Segura</h3>
                <p className="text-gray-500">Asegura tu horario sin complicaciones ni llamadas eternas.</p>
            </div>
            <div className="text-center p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-purple-600">
                    <Users size={32} />
                </div>
                <h3 className="text-xl font-bold text-[#1e293b] mb-2">Comunidad</h3>
                <p className="text-gray-500">Conecta con otros jugadores y completa tu equipo al instante.</p>
            </div>
        </div>
      </div>
    </div>
  );

  const SearchView = () => {
    const handleSearch = (e) => {
      e.preventDefault();
      setCurrentView('results');
    };

    return (
      <div className="flex-grow bg-gray-50 py-12 px-4 sm:px-6 flex items-center">
        <div className="max-w-md w-full mx-auto">
          <div className="text-center mb-8">
             <h2 className="text-3xl font-extrabold text-[#1E293B]">Encuentra tu Cancha</h2>
             <p className="text-gray-500 mt-2">Ingresa los datos para ver disponibilidad actual</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <form onSubmit={handleSearch} className="p-6 sm:p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">¿Dónde quieres jugar?</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={searchParams.location}
                    onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                    className="block w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#22C55E] focus:border-[#22C55E] bg-gray-50 text-gray-900 transition-shadow outline-none"
                    placeholder="Ej. Nuevo Chimbote"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">¿Cuándo?</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={searchParams.date}
                    onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
                    className="block w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#22C55E] focus:border-[#22C55E] bg-gray-50 text-gray-900 transition-shadow outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Hora preferida (Opcional)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="time"
                    value={searchParams.time}
                    onChange={(e) => setSearchParams({...searchParams, time: e.target.value})}
                    className="block w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#22C55E] focus:border-[#22C55E] bg-gray-50 text-gray-900 transition-shadow outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-xl shadow-md text-lg font-bold text-white bg-[#22C55E] hover:bg-[#16a34a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#22C55E] transition-all mt-4"
              >
                Ver Disponibilidad
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

  const ResultsView = () => {
    return (
      <div className="flex-grow bg-gray-50 py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <button 
              onClick={() => setCurrentView('search')}
              className="self-start p-2.5 bg-white rounded-full shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">Canchas en {searchParams.location || 'Nuevo Chimbote'}</h2>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {searchParams.date ? `Para el ${new Date(searchParams.date).toLocaleDateString()}` : 'Mostrando disponibilidad general'}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {mockCourts.map(court => (
              <div key={court.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-shadow group">
                <div className="sm:w-2/5 h-48 sm:h-auto relative bg-gray-200">
                  <img src={court.image} alt={court.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg text-sm font-bold text-[#1E293B] shadow-sm flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                    {court.rating}
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#1E293B] leading-tight mb-2 group-hover:text-[#22c55e] transition-colors">{court.name}</h3>
                    <p className="text-sm text-gray-500 flex items-start gap-1.5 mb-4">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /> 
                      <span className="line-clamp-2">{court.address}</span>
                    </p>
                    
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Horarios Disponibles</p>
                      <div className="flex flex-wrap gap-2">
                        {court.availableTimes.map(time => (
                          <span key={time} className="px-2.5 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-md border border-green-200">
                            {time}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500 font-medium">Precio por hora</span>
                      <div className="text-lg font-bold text-[#1E293B]">{court.price}</div>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedCourt(court);
                        setSelectedTime(court.availableTimes[0]); // Default to first available
                        setCurrentView('confirm');
                      }}
                      className="bg-[#1E293B] hover:bg-[#22c55e] text-white px-5 py-2.5 rounded-xl font-semibold transition-colors text-sm shadow-sm"
                    >
                      Reservar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ConfirmView = () => {
    const [paymentMethod, setPaymentMethod] = useState('digital'); // 'digital' or 'presencial'

    if (!selectedCourt) return null;

    const handleConfirm = () => {
      // Simulating confirmation
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
        setCurrentView('home');
      }, 3000);
    };

    return (
      <div className="flex-grow bg-gray-50 py-12 px-4 sm:px-6 relative flex items-center">
        {/* Success Notification Overlay */}
        {showNotification && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl transform animate-bounce-short">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-[#22C55E]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1E293B] mb-2">¡Reserva Confirmada!</h3>
              <p className="text-gray-500 mb-6">Te hemos enviado los detalles a tu correo y WhatsApp.</p>
              <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                <div className="bg-[#22C55E] h-full animate-progress"></div>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-md w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-[#1E293B] p-6 text-white text-center relative">
            <button 
              onClick={() => setCurrentView('results')}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-300" />
            </button>
            <h2 className="text-xl font-bold">Confirma tu Reserva</h2>
          </div>
          
          <div className="p-6 sm:p-8">
            <div className="text-center mb-6">
              <h3 className="font-bold text-2xl text-[#1E293B] mb-1">{selectedCourt.name}</h3>
              <p className="text-gray-500 text-sm flex items-center justify-center gap-1">
                <MapPin className="w-4 h-4"/> {selectedCourt.address}
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-5 mb-8 border border-gray-100 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-500 flex items-center gap-2 font-medium"><Calendar className="w-4 h-4 text-gray-400"/> Fecha</span>
                <span className="font-semibold text-[#1e293b]">
                  {searchParams.date ? new Date(searchParams.date).toLocaleDateString() : new Date().toLocaleDateString()}
                </span>
              </div>
              
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-500 flex items-center gap-2 font-medium"><Clock className="w-4 h-4 text-gray-400"/> Hora</span>
                <select 
                  value={selectedTime} 
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="font-semibold text-[#22c55e] bg-green-50 border border-green-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                >
                  {selectedCourt.availableTimes.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              {/* Payment Selection */}
              <div className="pt-2 border-b border-gray-200 pb-4">
                <span className="text-gray-500 font-medium mb-3 block">Método de pago</span>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setPaymentMethod('digital')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${paymentMethod === 'digital' ? 'border-[#22C55E] bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <Wallet className={`w-6 h-6 mb-1 ${paymentMethod === 'digital' ? 'text-[#22C55E]' : 'text-gray-400'}`} />
                    <span className={`text-sm font-semibold ${paymentMethod === 'digital' ? 'text-green-700' : 'text-gray-600'}`}>Billetera Digital</span>
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('presencial')}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${paymentMethod === 'presencial' ? 'border-[#22C55E] bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <Banknote className={`w-6 h-6 mb-1 ${paymentMethod === 'presencial' ? 'text-[#22C55E]' : 'text-gray-400'}`} />
                    <span className={`text-sm font-semibold ${paymentMethod === 'presencial' ? 'text-green-700' : 'text-gray-600'}`}>Presencial</span>
                  </button>
                </div>
              </div>

              {/* Conditional Payment UI */}
              {paymentMethod === 'digital' ? (
                <div className="bg-white p-4 rounded-xl border border-gray-200 text-center flex flex-col items-center justify-center mt-2">
                  <p className="text-xs text-gray-500 mb-2">Escanea el QR con Yape o Plin</p>
                  <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                    <QrCode className="w-20 h-20 text-gray-400" />
                  </div>
                  <p className="text-sm font-medium text-gray-600">A nombre de CanchaLista S.A.C.</p>
                </div>
              ) : (
                <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-center mt-2">
                  <p className="text-sm text-yellow-800">Pagará el total el mismo día en la cancha. Llegue 15 minutos antes.</p>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-600 font-medium">Total a pagar</span>
                <span className="text-2xl font-bold text-[#1E293B]">{selectedCourt.price}</span>
              </div>
            </div>

            <button 
              onClick={handleConfirm}
              className="w-full py-4 bg-[#22C55E] text-white rounded-xl font-bold text-lg hover:bg-[#16a34a] transition-colors shadow-lg shadow-green-200 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Confirmar Reserva
            </button>
          </div>
        </div>
      </div>
    );
  };

  const PlayersView = () => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [activeChat, setActiveChat] = useState(null);
    const [chatMessage, setChatMessage] = useState('');
    const [chatHistory, setChatHistory] = useState([]);
    
    const [newPlayer, setNewPlayer] = useState({ name: '', position: 'Delantero', availability: '' });

    const handleRegisterPlayer = (e) => {
      e.preventDefault();
      const colors = ["bg-blue-100 text-blue-700", "bg-green-100 text-green-700", "bg-yellow-100 text-yellow-700", "bg-purple-100 text-purple-700", "bg-red-100 text-red-700"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      const playerToAdd = {
        id: playersList.length + 1,
        name: newPlayer.name,
        position: newPlayer.position,
        availability: newPlayer.availability,
        color: randomColor,
        phone: ""
      };
      
      setPlayersList([playerToAdd, ...playersList]);
      setIsRegistering(false);
      setNewPlayer({ name: '', position: 'Delantero', availability: '' });
    };

    const handleSendMessage = (e) => {
      e.preventDefault();
      if(!chatMessage.trim()) return;

      const newMsg = { text: chatMessage, sender: 'me', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
      setChatHistory([...chatHistory, newMsg]);
      setChatMessage('');

      // Auto-respuesta simulada
      setTimeout(() => {
        setChatHistory(prev => [...prev, {
          text: `¡Hola! Soy ${activeChat.name}. Vi tu mensaje, déjame revisar y te confirmo al toque. ⚽`,
          sender: 'player',
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }]);
      }, 1500);
    };

    return (
      <div className="flex-grow bg-gray-50 py-10 px-4 sm:px-6 relative">
        {/* Chat Modal Overlay */}
        {activeChat && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col h-[500px]">
              <div className="bg-[#1E293B] p-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${activeChat.color}`}>
                    {activeChat.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{activeChat.name}</h4>
                    <span className="text-xs text-[#22c55e] flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#22c55e]"></span> En línea
                    </span>
                  </div>
                </div>
                <button onClick={() => { setActiveChat(null); setChatHistory([]); }} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-300" />
                </button>
              </div>
              
              <div className="flex-grow bg-gray-50 p-4 overflow-y-auto flex flex-col gap-3">
                <div className="text-center text-xs text-gray-400 my-2">Hoy</div>
                {chatHistory.map((msg, idx) => (
                  <div key={idx} className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'me' ? 'bg-[#22C55E] text-white self-end rounded-tr-sm' : 'bg-white border border-gray-200 text-gray-800 self-start rounded-tl-sm'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <span className={`text-[10px] block mt-1 text-right ${msg.sender === 'me' ? 'text-green-100' : 'text-gray-400'}`}>{msg.time}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2">
                <input 
                  type="text" 
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Escribe un mensaje..."
                  className="flex-grow bg-gray-100 border-transparent rounded-full px-4 py-2 focus:ring-2 focus:ring-[#22c55e] focus:bg-white focus:outline-none text-sm transition-all"
                />
                <button type="submit" disabled={!chatMessage.trim()} className="w-10 h-10 rounded-full bg-[#22C55E] text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#16a34a] transition-colors">
                  <Send className="w-4 h-4 ml-[-2px]" />
                </button>
              </form>
            </div>
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-4 bg-[#1e293b] rounded-2xl mb-4 shadow-sm">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-3">Jugadores de Emergencia</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">
              ¿Te falta uno para armar la pichanga? Contacta a jugadores o apúntate tú mismo.
            </p>
          </div>

          {!isRegistering ? (
            <div className="mb-8 flex justify-center">
              <button 
                onClick={() => setIsRegistering(true)}
                className="bg-[#22C55E] hover:bg-[#16a34a] text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-500/20 flex items-center gap-2"
              >
                <Users size={20} />
                Registrarme como Jugador
              </button>
            </div>
          ) : (
            <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md border border-gray-100 mb-8 animate-bounce-short">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-xl text-[#1E293B]">Nuevo Jugador</h3>
                <button onClick={() => setIsRegistering(false)} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
              </div>
              <form onSubmit={handleRegisterPlayer} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre y Apellido</label>
                  <input type="text" required value={newPlayer.name} onChange={(e) => setNewPlayer({...newPlayer, name: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22C55E] outline-none" placeholder="Ej. Juan Pérez" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Posición Principal</label>
                  <select value={newPlayer.position} onChange={(e) => setNewPlayer({...newPlayer, position: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22C55E] outline-none">
                    <option>Delantero</option>
                    <option>Mediocampista</option>
                    <option>Defensa</option>
                    <option>Portero</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Disponibilidad</label>
                  <input type="text" required value={newPlayer.availability} onChange={(e) => setNewPlayer({...newPlayer, availability: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#22C55E] outline-none" placeholder="Ej. Hoy a partir de las 19:00" />
                </div>
                <button type="submit" className="w-full bg-[#1E293B] text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition-colors">
                  Publicar mi perfil
                </button>
              </form>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {playersList.map(player => (
              <div key={player.id} className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-all hover:-translate-y-1 group">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold ${player.color}`}>
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E293B] text-lg leading-tight mb-1">{player.name}</h4>
                    <span className="inline-block px-2.5 py-0.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md border border-gray-200">
                      {player.position}
                    </span>
                    <p className="text-sm text-gray-500 mt-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#22c55e]" /> {player.availability}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 mt-4 sm:mt-0">
                  <button 
                    onClick={() => setActiveChat(player)}
                    className="flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 h-10 sm:h-12 bg-green-50 text-green-600 border border-green-200 rounded-xl hover:bg-[#22C55E] hover:text-white hover:border-[#22c55e] transition-all shadow-sm font-semibold text-sm"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="hidden sm:inline">Mensaje</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const AboutView = () => (
    <div className="flex-grow bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <Logo className="justify-center mb-6" textColor="text-[#1E293B]" />
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E293B] mb-4">Revolucionando el Fútbol Amateur</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Nacimos con una misión clara: que nunca más se cancele una pichanga por falta de cancha o jugadores.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-[#22C55E]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1E293B] mb-3">Nuestra Misión</h3>
            <p className="text-gray-600 leading-relaxed">
              Conectar a los apasionados del fútbol con los mejores espacios deportivos de Nuevo Chimbote, simplificando el proceso de reserva y fomentando la comunidad deportiva local de manera rápida y segura.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-[#1E293B] mb-3">Nuestra Visión</h3>
            <p className="text-gray-600 leading-relaxed">
              Ser la plataforma líder a nivel nacional en gestión de recintos deportivos, creando un ecosistema donde jugadores, dueños de canchas y organizadores interactúen día a día.
            </p>
          </div>
        </div>

        <div className="bg-[#1E293B] text-white rounded-3xl p-8 md:p-12 text-center shadow-xl shadow-slate-900/10">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">¿Tienes una cancha deportiva?</h3>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Únete a CanchaLista y digitaliza tus reservas. Aumenta tus ingresos, organiza tus horarios y llega a más jugadores en tu ciudad de manera sencilla.
          </p>
          <button className="bg-[#22C55E] hover:bg-[#16a34a] text-white px-8 py-3 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/20">
            Registrar mi Cancha
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans text-gray-900 bg-gray-50 min-h-screen flex flex-col selection:bg-green-200 selection:text-green-900">
      {/* Custom Styles for animations */}
      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5%); }
        }
        .animate-bounce-short {
          animation: bounce-short 0.5s ease-in-out;
        }
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress {
          animation: progress 3s linear forwards;
        }
      `}</style>

      <Header />
      
      <main className="flex-grow flex flex-col">
        {currentView === 'home' && <HomeView />}
        {currentView === 'search' && <SearchView />}
        {currentView === 'results' && <ResultsView />}
        {currentView === 'confirm' && <ConfirmView />}
        {currentView === 'players' && <PlayersView />}
        {currentView === 'about' && <AboutView />}
      </main>
      
      {}
      <footer className="bg-[#0f172a] text-gray-400 pt-12 pb-8 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 border-b border-gray-800 pb-8">
          <div className="col-span-1 md:col-span-2">
            <Logo className="mb-4" />
            <p className="text-sm text-gray-500 max-w-sm mt-4">
              La plataforma más rápida y segura para reservar canchas de césped sintético y encontrar jugadores de emergencia en Nuevo Chimbote.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Plataforma</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={() => setCurrentView('search')} className="hover:text-[#22C55E] transition-colors">Buscar Cancha</button></li>
              <li><button onClick={() => setCurrentView('players')} className="hover:text-[#22C55E] transition-colors">Jugadores de Emergencia</button></li>
              <li><button onClick={() => setCurrentView('about')} className="hover:text-[#22C55E] transition-colors">¿Quiénes Somos?</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Legal y Ayuda</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Preguntas Frecuentes</a></li>
              <li><a href="#" className="hover:text-[#22C55E] transition-colors">Contacto</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>© 2026 CanchaLista - Nuevo Chimbote. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
          </div>
        </div>
      </footer>
    </div>
  );
}