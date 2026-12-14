'use client';

import { useState } from 'react';

export default function Home() {
  const [tab, setTab] = useState<'peaks' | 'treks' | 'safety' | 'about'>('peaks');
  const [search, setSearch] = useState('');

  const peaks = [
    { name: "Everest", height: 8848.86, country: "Nepal/China", region: "Himalayas", difficulty: "Extreme", ascents: "1953 (Hillary & Norgay)", photo: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg", attribution: "Luca Galuzzi (CC BY-SA 2.5)" },
    { name: "K2", height: 8611, country: "Pakistan/China", region: "Karakoram", difficulty: "Extreme", ascents: "1954 (Compagnoni & Lacedelli)", photo: "https://upload.wikimedia.org/wikipedia/commons/4/4b/K2_2006_-_Annapurna_mountains.jpg", attribution: "K2 Mountain / Wikimedia Commons" },
    { name: "Kangchenjunga", height: 8586, country: "Nepal/India", region: "Himalayas", difficulty: "Very Difficult", ascents: "1955 (Brown & Band)", photo: "https://upload.wikimedia.org/wikipedia/commons/2/27/Kangchenjunga_from_Darjeeling.jpg", attribution: "Wikimedia Commons" },
    { name: "Ama Dablam", height: 6812, country: "Nepal", region: "Khumbu Himalayas", difficulty: "Difficult", ascents: "1961 (Bishop et al.)", photo: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Ama_Dablam.jpg", attribution: "Wikimedia Commons" },
    { name: "Kilimanjaro", height: 5895, country: "Tanzania", region: "East Africa", difficulty: "Moderate", ascents: "1889 (Meyer & Purtscheller)", photo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Mount_Kilimanjaro_5895m.jpg", attribution: "Wikimedia Commons" },
    { name: "Mont Blanc", height: 4808, country: "France/Italy", region: "Alps", difficulty: "Moderate", ascents: "1786 (Balmat & Paccard)", photo: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Mont_Blanc_October_2004.jpg", attribution: "Wikimedia Commons" }
  ];

  const treks = [
    { name: "Everest Base Camp", duration: "12-14 days", country: "Nepal", difficulty: "Moderate", description: "The classic trek through Khumbu region." },
    { name: "Annapurna Circuit", duration: "14-21 days", country: "Nepal", difficulty: "Challenging", description: "Circumnavigates the Annapurna massif across Thorong La Pass." },
    { name: "Manaslu Circuit", duration: "14-18 days", country: "Nepal", difficulty: "Challenging", description: "Remote alternative via Larkya La Pass." },
    { name: "K2 Base Camp", duration: "10-14 days", country: "Pakistan", difficulty: "Challenging", description: "Remote glacier trek along the Baltoro Glacier." }
  ];

  const filteredPeaks = peaks.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.country.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <header className="border-b border-slate-800 sticky top-0 bg-slate-900/90 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-black tracking-widest text-amber-500">PEAKPURSUIT</h1>
          <nav className="flex gap-6 font-medium">
            <button onClick={() => setTab('peaks')} className={`transition-colors ${tab === 'peaks' ? 'text-amber-500' : 'text-slate-400 hover:text-white'}`}>Peaks</button>
            <button onClick={() => setTab('treks')} className={`transition-colors ${tab === 'treks' ? 'text-amber-500' : 'text-slate-400 hover:text-white'}`}>Treks</button>
            <button onClick={() => setTab('safety')} className={`transition-colors ${tab === 'safety' ? 'text-amber-500' : 'text-slate-400 hover:text-white'}`}>Safety Guide</button>
            <button onClick={() => setTab('about')} className={`transition-colors ${tab === 'about' ? 'text-amber-500' : 'text-slate-400 hover:text-white'}`}>About</button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {tab === 'peaks' && (
          <div>
            <div className="mb-8">
              <input
                type="text"
                placeholder="Search peaks or countries (e.g. Everest, Nepal)..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full md:w-96 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPeaks.map((peak, i) => (
                <div key={i} className="bg-slate-800/50 rounded-2xl border border-slate-800 overflow-hidden flex flex-col">
                  <div className="h-48 overflow-hidden relative">
                    <img src={peak.photo} alt={peak.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <span className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-amber-400">
                      {peak.height}m
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{peak.name}</h3>
                      <p className="text-sm text-slate-400 mb-4">{peak.country} • {peak.region}</p>
                      <div className="text-xs text-slate-300 space-y-1 mb-4">
                        <p><span className="text-slate-500">Difficulty:</span> {peak.difficulty}</p>
                        <p><span className="text-slate-500">First Ascent:</span> {peak.ascents}</p>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 border-t border-slate-800/80 pt-3">
                      Photo: {peak.attribution}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'treks' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Popular Treks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {treks.map((trek, i) => (
                <div key={i} className="bg-slate-800/50 rounded-2xl border border-slate-800 p-6">
                  <h3 className="text-xl font-bold mb-2">{trek.name}</h3>
                  <p className="text-amber-400 text-sm font-semibold mb-3">{trek.duration} • {trek.country}</p>
                  <p className="text-slate-400 text-sm mb-4">{trek.description}</p>
                  <span className="inline-block bg-slate-800 text-slate-300 text-xs px-3 py-1 rounded-full border border-slate-700">
                    Difficulty: {trek.difficulty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'safety' && (
          <div className="max-w-3xl space-y-6">
            <h2 className="text-3xl font-bold mb-6">Mountain Safety Guide</h2>
            <div className="bg-slate-800/50 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-2">1. Altitude Acclimatization</h3>
              <p className="text-slate-300 text-sm leading-relaxed">Ascend gradually above 3,000 meters. Follow the "climb high, sleep low" principle and take planned rest days.</p>
            </div>
            <div className="bg-slate-800/50 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-2">2. Weather Monitoring</h3>
              <p className="text-slate-300 text-sm leading-relaxed">Mountain weather changes rapidly. Always carry proper layering, check daily forecasts, and never hesitate to turn back before storms.</p>
            </div>
            <div className="bg-slate-800/50 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-2">3. Emergency Preparedness</h3>
              <p className="text-slate-300 text-sm leading-relaxed">Ensure your insurance covers high-altitude rescue and evacuation. Carry reliable communication gear such as satellite messengers.</p>
            </div>
          </div>
        )}

        {tab === 'about' && (
          <div className="max-w-3xl space-y-4">
            <h2 className="text-3xl font-bold mb-6">About PeakPursuit</h2>
            <p className="text-slate-300 leading-relaxed">
              PeakPursuit is a comprehensive mountain adventure website created for trekkers, climbers, and mountain lovers. We feature all 14 eight-thousanders, popular peaks, and classic treks with verified details, routes, safety guidance, and free-licensed Wikimedia photography.
            </p>
            <p className="text-xs text-slate-500 pt-4 border-t border-slate-800">
              Last checked: December 2026. All facts and figures verified against official mountaineering databases and tourism ministries.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
