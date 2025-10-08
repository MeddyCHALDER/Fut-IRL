"use client";
import React, { useState } from "react";
import Image from "next/image";
import PlayerCard from "@/components/PlayerCard";

const POSITIONS = [
  "ATT", "BU", "MG", "MD", "MOC", "MC", "MDC", "DG", "DD", "DC", "G"
];

const RARITY_CONFIG = {
  or: { color: "from-yellow-500 to-orange-500", label: "Légende" },
  argent: { color: "from-gray-300 to-gray-400", label: "Élite" },
  bronze: { color: "from-orange-800 to-orange-600", label: "Standard" }
};

function clampStat(val: number) {
  return Math.max(1, Math.min(99, val));
}

export default function NewPlayerPage() {
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    position: POSITIONS[0],
    overall: 50,
    pac: 50,
    sho: 50,
    pas: 50,
    dri: 50,
    def: 50,
    phy: 50,
    strongFoot: "Droit",
    heightCm: 170,
    club: "",
    photoUrl: ""
  });

  const stats = [
    { key: "pac", label: "VIT", color: "bg-green-500" },
    { key: "sho", label: "TIR", color: "bg-red-500" },
    { key: "pas", label: "PAS", color: "bg-blue-500" },
    { key: "dri", label: "DRI", color: "bg-purple-500" },
    { key: "def", label: "DEF", color: "bg-orange-500" },
    { key: "phy", label: "PHY", color: "bg-yellow-500" }
  ];

  const rarity = form.overall >= 80 ? "or" : form.overall >= 70 ? "argent" : "bronze";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    let uploadedUrl = form.photoUrl;
    if (photoFile) {
      const fd = new FormData();
      fd.append("file", photoFile);
      const up = await fetch("/api/upload", { method: "POST", body: fd });
      if (!up.ok) {
        setLoading(false);
        return alert("Échec de l'upload de l'image");
      }
      const data = await up.json();
      uploadedUrl = data.url;
    }

    const body = { 
      ...form, 
      photoUrl: uploadedUrl,
      overall: clampStat(form.overall), 
      pac: clampStat(form.pac), 
      sho: clampStat(form.sho), 
      pas: clampStat(form.pas), 
      dri: clampStat(form.dri), 
      def: clampStat(form.def), 
      phy: clampStat(form.phy) 
    };
    
    const res = await fetch("/api/players", { 
      method: "POST", 
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body) 
    });
    
    setLoading(false);
    if (res.ok) {
      alert("Carte créée avec succès !");
      // Reset form
      setForm({
        fullName: "",
        position: POSITIONS[0],
        overall: 50,
        pac: 50,
        sho: 50,
        pas: 50,
        dri: 50,
        def: 50,
        phy: 50,
        strongFoot: "Droit",
        heightCm: 170,
        club: "",
        photoUrl: ""
      });
      setPreview(null);
      setPhotoFile(null);
    } else {
      alert("Erreur lors de la création de la carte");
    }
  }

  function StatInput({ statKey, label }: { statKey: keyof typeof form, label: string }) {
    return (
      <div className="space-y-2">
        <label className="flex justify-between text-sm font-medium text-gray-300">
          <span>{label}</span>
          <span className="text-blue-400">{form[statKey] as number}</span>
        </label>
        <input
          type="range"
          min="1"
          max="99"
          value={form[statKey] as number}
          onChange={(e) => setForm({ ...form, [statKey]: Number(e.target.value) })}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
          title={`Valeur de ${label} (1-99)`}
          placeholder={`Valeur de ${label} (1-99)`}
        />
        <div className="flex justify-between text-xs text-gray-400">
          <span>1</span>
          <span>50</span>
          <span>99</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 mt">
          <h1 className="text-4xl font-bold text-white mb-4 pt-8">
            Créer une <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Nouvelle Carte</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Personnalisez une carte de joueur unique avec ses statistiques et photo
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulaire */}
          <div className="space-y-6">
            <form onSubmit={submit} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6 space-y-6">
              {/* Informations de base */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white border-b border-slate-700 pb-2">
                  Informations du Joueur
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Lionel Messi"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Poste
                    </label>
                    <select
                      value={form.position}
                      onChange={(e) => setForm({ ...form, position: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      aria-label="Poste"
                      title="Poste"
                    >
                      {POSITIONS.map(p => (
                        <option key={p} value={p} className="bg-slate-800">{p}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Pied fort
                    </label>
                    <select
                      value={form.strongFoot}
                      onChange={(e) => setForm({ ...form, strongFoot: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      title="Pied fort"
                    >
                      <option value="Droit" className="bg-slate-800">Droit</option>
                      <option value="Gauche" className="bg-slate-800">Gauche</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Taille (cm)
                    </label>
                    <input
                      type="number"
                      value={form.heightCm}
                      onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="170"
                      title="Taille en centimètres"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Club
                    </label>
                    <input
                      type="text"
                      value={form.club}
                      onChange={(e) => setForm({ ...form, club: e.target.value })}
                      placeholder="PSG"
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Statistiques */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white border-b border-slate-700 pb-2">
                  Statistiques
                </h3>

                <div>
                  <label className="flex justify-between text-sm font-medium text-gray-300 mb-2">
                    <span>OVR (Overall)</span>
                    <span className="text-blue-400">{form.overall}</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="99"
                    value={form.overall}
                    onChange={(e) => setForm({ ...form, overall: Number(e.target.value) })}
                    className="w-full h-3 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-lg appearance-none cursor-pointer slider"
                    title="Note globale du joueur (OVR)"
                    placeholder="Note globale du joueur (1-99)"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>1</span>
                    <span>50</span>
                    <span>99</span>
                  </div>
                </div>

                <div className="grid gap-4">
                  {stats.map(({ key, label, color }) => (
                    <StatInput 
                      key={key} 
                      statKey={key as keyof typeof form} 
                      label={label} 
                    />
                  ))}
                </div>
              </div>

              {/* Photo */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white border-b border-slate-700 pb-2">
                  Photo
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Uploader une photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    title="Uploader une photo du joueur"
                    placeholder="Sélectionnez une image"
                    onChange={(e) => {
                      const f = e.target.files?.[0] || null;
                      setPhotoFile(f);
                      setPreview(f ? URL.createObjectURL(f) : null);
                    }}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 transition-all"
                  />
                </div>

                {preview && (
                  <div>
                    <Image
                      src={preview}
                      alt="Aperçu"
                      width={80}
                      height={80}
                      className="h-20 w-20 rounded-xl object-cover border-2 border-slate-600"
                      style={{ objectFit: "cover" }}
                    />
                    <div>
                      <p className="text-white font-medium">Aperçu de la photo</p>
                      <p className="text-gray-400 text-sm">La photo sera utilisée sur la carte</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bouton de soumission */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Création en cours...
                  </div>
                ) : (
                  "Créer la carte"
                )}
              </button>
            </form>
          </div>

          {/* Aperçu de la carte */}
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-white mb-4 border-b border-slate-700 pb-2">
                Aperçu Live
              </h3>
              
              <div className="flex justify-center">
                <div className="transform scale-110">
                  <PlayerCard
                    fullName={form.fullName || "Nom Joueur"}
                    position={form.position}
                    overall={form.overall}
                    photoUrl={preview || form.photoUrl}
                    rarity={rarity}
                    pac={form.pac}
                    sho={form.sho}
                    pas={form.pas}
                    dri={form.dri}
                    def={form.def}
                    phy={form.phy}
					strongFoot={form.strongFoot}
  					heightCm={form.heightCm}    
                  />
                </div>
              </div>

              {/* Indicateur de rareté */}
              <div className="mt-6 p-4 bg-slate-700/50 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Rareté:</span>
                  <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${RARITY_CONFIG[rarity].color} text-white text-sm font-semibold`}>
                    {RARITY_CONFIG[rarity].label}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-2">
                  {form.overall >= 80 
                    ? "⭐ Carte légendaire - Performance exceptionnelle"
                    : form.overall >= 70
                    ? "⚪ Carte élite - Joueur de classe mondiale"
                    : "🟤 Carte standard - Solide joueur professionnel"
                  }
                </p>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-6">
              <h4 className="text-lg font-semibold text-white mb-3">💡 Conseils de création</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li>• Utilisez une photo portrait de bonne qualité</li>
                <li>• Les cartes +80 OVR deviennent légendaires (or)</li>
                <li>• Les statistiques doivent refléter le poste du joueur</li>
                <li>• L&apos;aperçu se met à jour en temps réel</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Styles pour les sliders */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
}