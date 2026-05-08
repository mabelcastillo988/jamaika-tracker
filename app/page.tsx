'use client'

import React, { useState } from 'react'
export default function JamaikaMuPredictor() {
  const [invasions, setInvasions] = useState([
    { date: '05/05', hour: '06:30', map: 'Tirgus', zone: 'T4' },
    { date: '05/05', hour: '10:30', map: 'Kanturu', zone: '2do Spot' },
    { date: '05/05', hour: '14:30', map: 'Raklion', zone: 'Fondo' },
    { date: '05/05/2026', hour: '18:30', map: 'Kanturu', zone: 'Medio Kantu' },
{ date: '05/05/2026', hour: '22:30', map: 'Tirgus', zone: 'T2' },
    { date: '06/05/2026', hour: '02:30', map: 'Raklion', zone: 'R3' },
{ date: '06/05/2026', hour: '06:30', map: 'Kanturu', zone: 'Medio Kantu' },
{ date: '06/05/2026', hour: '10:30', map: 'Tirgus', zone: 'T4' },
{ date: '06/05/2026', hour: '14:30', map: 'Tirgus', zone: 'T12' },
{ date: '06/05/2026', hour: '18:30', map: 'Kanturu', zone: '1er Spot' },
{ date: '06/05/2026', hour: '22:30', map: 'Kanturu', zone: 'Curva' },

{ date: '07/05/2026', hour: '02:30', map: 'Kanturu', zone: 'Porton' },
{ date: '07/05/2026', hour: '10:30', map: 'Kanturu', zone: '1er Spot' },
{ date: '07/05/2026', hour: '14:30', map: 'Kanturu', zone: 'Medio Kantu' },
{ date: '07/05/2026', hour: '18:30', map: 'Raklion', zone: 'R6' }
  ]);

  const [newMap, setNewMap] = React.useState('Kanturu');
  const [newZone, setNewZone] = React.useState('Fondo');
  const [newHour, setNewHour] = React.useState('02:30');

  const addInvasion = () => {
    const today = new Date().toLocaleDateString();

    setInvasions([
      {
        date: today,
        hour: newHour,
        map: newMap,
        zone: newZone,
      },
      ...invasions,
    ]);
  };

  const mapCount = {
    Kanturu: invasions.filter(i => i.map === 'Kanturu').length,
    Tirgus: invasions.filter(i => i.map === 'Tirgus').length,
    Raklion: invasions.filter(i => i.map === 'Raklion').length,
  };

  const total = invasions.length || 1;
const nextInvasion = () => {
  const now = new Date()

  const next = new Date()

  next.setHours(now.getHours() + (4 - (now.getHours() % 4)))
  next.setMinutes(30)
  next.setSeconds(0)

  return next.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}
  const predictions = [
    {
      map: 'Kanturu',
      chance: Math.round((mapCount.Kanturu / total) * 100) + '%',
      zones: ['Fondo', 'Arbol', '1er Spot'],
    },
    {
      map: 'Tirgus',
      chance: Math.round((mapCount.Tirgus / total) * 100) + '%',
      zones: ['T4', 'T2', 'T6'],
    },
    {
      map: 'Raklion',
      chance: Math.round((mapCount.Raklion / total) * 100) + '%',
      zones: ['Fondo', 'R6', 'Medio'],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-zinc-900 rounded-3xl p-8 shadow-2xl border border-zinc-700">
          <h1 className="text-4xl font-bold mb-2 text-center">
            Jamaika MU - Golden Tantalo Predictor
          </h1>

          <p className="text-center text-zinc-400 mb-8">
            Tracker inteligente de invasiones +5
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700">
              <h2 className="text-xl font-semibold mb-2">Próxima invasión</h2>
              <p className="text-3xl font-bold text-yellow-400">
                {nextInvasion()}
              </p>
            </div>

            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700">
              <h2 className="text-xl font-semibold mb-2">Mapa más caliente</h2>
              <p className="text-3xl font-bold text-green-400">
                Kanturu
              </p>
            </div>

            <div className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700">
              <h2 className="text-xl font-semibold mb-2">Zona top</h2>
              <p className="text-3xl font-bold text-red-400">
                MEDIO KANTU/ARBOL/PORTON
              </p>
            </div>
          </div>

          <div className="bg-zinc-800 rounded-3xl p-6 mb-8 border border-zinc-700">
            <h2 className="text-2xl font-bold mb-6">
              Cargar invasión
            </h2>

            <div className="grid md:grid-cols-4 gap-4 mb-4">
              <select
                value={newMap}
                onChange={(e) => setNewMap(e.target.value)}
                className="bg-zinc-900 p-3 rounded-xl"
              >
                <option>Kanturu</option>
                <option>Tirgus</option>
                <option>Raklion</option>
              </select>

              <input
                value={newZone}
                onChange={(e) => setNewZone(e.target.value)}
                placeholder="Zona"
                className="bg-zinc-900 p-3 rounded-xl"
              />

              <input
                value={newHour}
                onChange={(e) => setNewHour(e.target.value)}
                placeholder="Hora"
                className="bg-zinc-900 p-3 rounded-xl"
              />

              <button
                onClick={addInvasion}
                className="bg-yellow-500 text-black rounded-xl font-bold"
              >
                Guardar
              </button>
            </div>
          </div>

          <div className="bg-zinc-800 rounded-3xl p-6 mb-8 border border-zinc-700">
            <h2 className="text-2xl font-bold mb-6">
              Predicción próxima invasión
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {predictions.map((pred, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 rounded-2xl p-5 border border-zinc-700"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold">{pred.map}</h3>
                    <span className="text-yellow-400 text-xl font-bold">
                      {pred.chance}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {pred.zones.map((zone, i) => (
                      <div
                        key={i}
                        className="bg-zinc-800 px-4 py-2 rounded-xl"
                      >
                        {zone}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-800 rounded-3xl p-6 border border-zinc-700">
            <h2 className="text-2xl font-bold mb-6">
              Historial de invasiones
            </h2>

            <div className="overflow-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-700">
                    <th className="p-3">Fecha</th>
                    <th className="p-3">Hora</th>
                    <th className="p-3">Mapa</th>
                    <th className="p-3">Zona</th>
                    <th className="p-3">Acción</th>
                  </tr>
                </thead>

                <tbody>
                  {invasions.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-zinc-800 hover:bg-zinc-900"
                    >
                      <td className="p-3">{item.date}</td>
                      <td className="p-3">{item.hour}</td>
                      <td className="p-3">{item.map}</td>
                      <td className="p-3">{item.zone}</td>
                      <td className="p-3">
                        <button
                          onClick={() => {
                            const updated = invasions.filter((_, i) => i !== index)
                            setInvasions(updated)
                          }}
                          className="bg-red-500 px-3 py-1 rounded-lg font-bold"
                        >
                          X
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
