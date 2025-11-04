'use client';

import { useState, useEffect } from 'react';
import { Plane, Hotel, User, Calendar, DollarSign, Clock, Star } from 'lucide-react';

interface Client {
  id: string;
  name: string;
  preferences: {
    cabin: string;
    airlines: string[];
    hotelStars: number;
    hotelChain: string[];
  };
  budget: string;
}

interface Flight {
  id: string;
  airline: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  cabin: string;
  price: number;
  available: boolean;
}

interface HotelRoom {
  id: string;
  hotel: string;
  location: string;
  stars: number;
  chain: string;
  pricePerNight: number;
  available: boolean;
  amenities: string[];
}

export default function Home() {
  const [clients, setClients] = useState<Client[]>([
    {
      id: '1',
      name: 'Robert Chen',
      preferences: {
        cabin: 'First Class',
        airlines: ['Emirates', 'Singapore Airlines', 'Qatar Airways'],
        hotelStars: 5,
        hotelChain: ['Four Seasons', 'Ritz-Carlton', 'St. Regis']
      },
      budget: 'Unlimited'
    },
    {
      id: '2',
      name: 'Sarah Williams',
      preferences: {
        cabin: 'Business Class',
        airlines: ['British Airways', 'Lufthansa', 'United'],
        hotelStars: 5,
        hotelChain: ['Marriott', 'Hilton', 'Hyatt']
      },
      budget: '$15,000 per trip'
    },
    {
      id: '3',
      name: 'Michael Thompson',
      preferences: {
        cabin: 'First Class',
        airlines: ['Emirates', 'Etihad', 'JAL'],
        hotelStars: 5,
        hotelChain: ['Peninsula', 'Mandarin Oriental', 'Park Hyatt']
      },
      budget: 'Unlimited'
    }
  ]);

  const [flights, setFlights] = useState<Flight[]>([
    {
      id: 'F1',
      airline: 'Emirates',
      from: 'New York (JFK)',
      to: 'Dubai (DXB)',
      departure: '2025-11-15 22:00',
      arrival: '2025-11-16 19:30',
      cabin: 'First Class',
      price: 18500,
      available: true
    },
    {
      id: 'F2',
      airline: 'Singapore Airlines',
      from: 'London (LHR)',
      to: 'Singapore (SIN)',
      departure: '2025-11-20 11:00',
      arrival: '2025-11-21 07:30',
      cabin: 'First Class',
      price: 16800,
      available: true
    },
    {
      id: 'F3',
      airline: 'Qatar Airways',
      from: 'New York (JFK)',
      to: 'Doha (DOH)',
      departure: '2025-11-18 20:30',
      arrival: '2025-11-19 17:00',
      cabin: 'Business Class',
      price: 8500,
      available: true
    },
    {
      id: 'F4',
      airline: 'British Airways',
      from: 'New York (JFK)',
      to: 'London (LHR)',
      departure: '2025-11-22 19:00',
      arrival: '2025-11-23 07:00',
      cabin: 'Business Class',
      price: 7200,
      available: true
    },
    {
      id: 'F5',
      airline: 'Lufthansa',
      from: 'Frankfurt (FRA)',
      to: 'Tokyo (HND)',
      departure: '2025-11-25 13:00',
      arrival: '2025-11-26 08:30',
      cabin: 'Business Class',
      price: 9500,
      available: true
    }
  ]);

  const [hotels, setHotels] = useState<HotelRoom[]>([
    {
      id: 'H1',
      hotel: 'Four Seasons Dubai',
      location: 'Dubai, UAE',
      stars: 5,
      chain: 'Four Seasons',
      pricePerNight: 1200,
      available: true,
      amenities: ['Pool', 'Spa', 'Private Beach', 'Michelin Restaurant']
    },
    {
      id: 'H2',
      hotel: 'Ritz-Carlton Singapore',
      location: 'Singapore',
      stars: 5,
      chain: 'Ritz-Carlton',
      pricePerNight: 950,
      available: true,
      amenities: ['Infinity Pool', 'Club Lounge', 'Spa', 'Marina View']
    },
    {
      id: 'H3',
      hotel: 'St. Regis New York',
      location: 'New York, USA',
      stars: 5,
      chain: 'St. Regis',
      pricePerNight: 1500,
      available: true,
      amenities: ['Butler Service', 'Fine Dining', 'Central Park View']
    },
    {
      id: 'H4',
      hotel: 'Marriott Marquis',
      location: 'London, UK',
      stars: 5,
      chain: 'Marriott',
      pricePerNight: 800,
      available: true,
      amenities: ['Executive Lounge', 'Gym', 'Restaurant', 'Thames View']
    },
    {
      id: 'H5',
      hotel: 'Park Hyatt Tokyo',
      location: 'Tokyo, Japan',
      stars: 5,
      chain: 'Park Hyatt',
      pricePerNight: 1100,
      available: true,
      amenities: ['Sky Bar', 'Spa', 'City Views', 'Japanese Cuisine']
    },
    {
      id: 'H6',
      hotel: 'Peninsula Doha',
      location: 'Doha, Qatar',
      stars: 5,
      chain: 'Peninsula',
      pricePerNight: 980,
      available: true,
      amenities: ['Rooftop Pool', 'Spa', 'Fine Dining', 'Gulf Views']
    }
  ]);

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [selectedHotel, setSelectedHotelRoom] = useState<HotelRoom | null>(null);
  const [agentMessage, setAgentMessage] = useState<string>('');

  useEffect(() => {
    if (selectedClient) {
      setAgentMessage(`Hello! I'm your personal travel agent. I see you prefer ${selectedClient.preferences.cabin} travel and ${selectedClient.preferences.hotelStars}-star hotels. Let me find the best options for you.`);
    }
  }, [selectedClient]);

  const getMatchingFlights = () => {
    if (!selectedClient) return flights;
    return flights.filter(f =>
      selectedClient.preferences.airlines.includes(f.airline) &&
      f.cabin === selectedClient.preferences.cabin &&
      f.available
    );
  };

  const getMatchingHotels = () => {
    if (!selectedClient) return hotels;
    return hotels.filter(h =>
      selectedClient.preferences.hotelChain.includes(h.chain) &&
      h.stars >= selectedClient.preferences.hotelStars &&
      h.available
    );
  };

  const bookFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    setFlights(flights.map(f =>
      f.id === flight.id ? { ...f, available: false } : f
    ));
    setAgentMessage(`Excellent choice! I've reserved ${flight.airline} flight ${flight.id} from ${flight.from} to ${flight.to} in ${flight.cabin}. Now, let me show you matching hotels in ${flight.to.split('(')[0]}.`);
  };

  const bookHotel = (hotel: HotelRoom) => {
    setSelectedHotelRoom(hotel);
    setHotels(hotels.map(h =>
      h.id === hotel.id ? { ...h, available: false } : h
    ));
    setAgentMessage(`Perfect! I've secured your reservation at ${hotel.hotel}. Your complete itinerary is ready. Total investment: $${selectedFlight ? selectedFlight.price + hotel.pricePerNight * 3 : hotel.pricePerNight * 3} (flight + 3 nights).`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '10px', background: 'linear-gradient(90deg, #ffd700, #ffed4e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Elite Business Travel Agent
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Luxury Travel Solutions for Distinguished Clients</p>
        </header>

        {agentMessage && (
          <div style={{
            background: 'linear-gradient(135deg, #0f4c75, #1b6ca8)',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '30px',
            border: '2px solid #3282b8',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>🤵 Agent: {agentMessage}</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div style={{ background: '#0f3460', padding: '25px', borderRadius: '12px', border: '2px solid #16213e' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#ffd700' }}>
              <User size={24} /> Select Client
            </h2>
            {clients.map(client => (
              <button
                key={client.id}
                onClick={() => setSelectedClient(client)}
                style={{
                  width: '100%',
                  padding: '15px',
                  marginBottom: '10px',
                  background: selectedClient?.id === client.id ? 'linear-gradient(135deg, #ffd700, #ffed4e)' : '#16213e',
                  color: selectedClient?.id === client.id ? '#000' : '#fff',
                  border: '2px solid',
                  borderColor: selectedClient?.id === client.id ? '#ffd700' : '#3282b8',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  transition: 'all 0.3s'
                }}
              >
                <div>{client.name}</div>
                <div style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.8 }}>
                  Budget: {client.budget}
                </div>
              </button>
            ))}
          </div>

          {selectedClient && (
            <div style={{ background: '#0f3460', padding: '25px', borderRadius: '12px', border: '2px solid #16213e' }}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#ffd700' }}>
                <Star size={24} /> Client Preferences
              </h2>
              <div style={{ fontSize: '0.95rem', lineHeight: '2' }}>
                <p><strong>Cabin:</strong> {selectedClient.preferences.cabin}</p>
                <p><strong>Airlines:</strong> {selectedClient.preferences.airlines.join(', ')}</p>
                <p><strong>Hotel Stars:</strong> {selectedClient.preferences.hotelStars} ⭐</p>
                <p><strong>Hotel Chains:</strong> {selectedClient.preferences.hotelChain.join(', ')}</p>
              </div>
            </div>
          )}
        </div>

        {selectedClient && (
          <>
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '2rem', color: '#ffd700' }}>
                <Plane size={32} /> Available Flights
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                {getMatchingFlights().map(flight => (
                  <div
                    key={flight.id}
                    style={{
                      background: selectedFlight?.id === flight.id ? 'linear-gradient(135deg, #1b6ca8, #0f4c75)' : '#0f3460',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '2px solid',
                      borderColor: selectedFlight?.id === flight.id ? '#ffd700' : '#3282b8',
                      boxShadow: flight.available ? '0 4px 20px rgba(0,0,0,0.3)' : 'none',
                      opacity: flight.available ? 1 : 0.5
                    }}
                  >
                    <h3 style={{ color: '#ffd700', marginBottom: '15px' }}>{flight.airline}</h3>
                    <p style={{ marginBottom: '8px' }}>✈️ {flight.from} → {flight.to}</p>
                    <p style={{ marginBottom: '8px', fontSize: '0.9rem' }}>
                      <Clock size={16} style={{ display: 'inline', marginRight: '5px' }} />
                      {flight.departure}
                    </p>
                    <p style={{ marginBottom: '8px' }}>{flight.cabin}</p>
                    <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#4ade80', marginBottom: '15px' }}>
                      <DollarSign size={20} style={{ display: 'inline' }} />{flight.price.toLocaleString()}
                    </p>
                    {flight.available && !selectedFlight && (
                      <button
                        onClick={() => bookFlight(flight)}
                        style={{
                          width: '100%',
                          padding: '12px',
                          background: 'linear-gradient(135deg, #ffd700, #ffed4e)',
                          color: '#000',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '1rem'
                        }}
                      >
                        Book Flight
                      </button>
                    )}
                    {selectedFlight?.id === flight.id && (
                      <div style={{ textAlign: 'center', fontWeight: 'bold', color: '#4ade80' }}>
                        ✓ RESERVED
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', fontSize: '2rem', color: '#ffd700' }}>
                <Hotel size={32} /> Available Hotels
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                {getMatchingHotels().map(hotel => (
                  <div
                    key={hotel.id}
                    style={{
                      background: selectedHotel?.id === hotel.id ? 'linear-gradient(135deg, #1b6ca8, #0f4c75)' : '#0f3460',
                      padding: '20px',
                      borderRadius: '12px',
                      border: '2px solid',
                      borderColor: selectedHotel?.id === hotel.id ? '#ffd700' : '#3282b8',
                      boxShadow: hotel.available ? '0 4px 20px rgba(0,0,0,0.3)' : 'none',
                      opacity: hotel.available ? 1 : 0.5
                    }}
                  >
                    <h3 style={{ color: '#ffd700', marginBottom: '10px' }}>{hotel.hotel}</h3>
                    <p style={{ marginBottom: '8px' }}>📍 {hotel.location}</p>
                    <p style={{ marginBottom: '8px' }}>{'⭐'.repeat(hotel.stars)}</p>
                    <p style={{ marginBottom: '8px', fontSize: '0.9rem', color: '#94a3b8' }}>
                      {hotel.amenities.join(' • ')}
                    </p>
                    <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#4ade80', marginBottom: '15px' }}>
                      <DollarSign size={20} style={{ display: 'inline' }} />{hotel.pricePerNight.toLocaleString()}/night
                    </p>
                    {hotel.available && selectedFlight && !selectedHotel && (
                      <button
                        onClick={() => bookHotel(hotel)}
                        style={{
                          width: '100%',
                          padding: '12px',
                          background: 'linear-gradient(135deg, #ffd700, #ffed4e)',
                          color: '#000',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '1rem'
                        }}
                      >
                        Book Hotel
                      </button>
                    )}
                    {selectedHotel?.id === hotel.id && (
                      <div style={{ textAlign: 'center', fontWeight: 'bold', color: '#4ade80' }}>
                        ✓ RESERVED
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedClient && selectedFlight && selectedHotel && (
          <div style={{
            marginTop: '40px',
            background: 'linear-gradient(135deg, #16a34a, #15803d)',
            padding: '30px',
            borderRadius: '12px',
            border: '2px solid #22c55e',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>✓ Booking Complete!</h2>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8' }}>
              Dear {selectedClient.name}, your luxury travel arrangement is confirmed.<br />
              Flight: {selectedFlight.airline} {selectedFlight.from} → {selectedFlight.to}<br />
              Hotel: {selectedHotel.hotel} (3 nights)<br />
              Total: ${(selectedFlight.price + selectedHotel.pricePerNight * 3).toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
