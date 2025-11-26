"use client";
import { useState, useEffect } from "react";

type Creator = {
    id: number;
    username: string;
    category: string | null;
    level: number;
    xp: number;
    followers: number;
    earnings_coins: number;
};

export default function CreatorsPage() {
    const [creators, setCreators] = useState<Creator[]>([]);
    useEffect(() => {
        async function fetchCreators() {
            const response = await fetch("http://localhost:4000/api/creators");
            const data = await response.json();
            setCreators(data); // <-- Met à jour l’état avec les vrais créateurs
        }

        fetchCreators();
    }, []);
    return (
        <main className="min-h-screen p-8 max-w-5xl mx-auto space-y-8">
            <header className="flex items-baseline justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">uplift</h1>
                    <p className="text-sm text-gray-400">
                        Créateurs guidés par leur communauté
                    </p>
                </div>
                <span className="text-xs text-gray-500">
                    {creators.length} créateur(s)
                </span>
            </header>

            {creators.length === 0 ? (
                <p className="text-gray-400">Aucun créateur pour le moment.</p>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {creators.map((creator) => (
                        <CreatorCard key={creator.id} creator={creator} />
                    ))}
                </div>
            )}

        </main>
    );
    function CreatorCard({ creator }: { creator: Creator }) {
        const initial =
            creator.username && creator.username.length > 0
                ? creator.username[0].toUpperCase()
                : "?";

        // juste un calcul bidon pour avoir une barre d’XP visuelle
        const xpPercent = Math.min(100, (creator.xp || 0) / 20);
        const buttonLabel =
            creator.level >= 5 ? "Top Creator" : "Voir le profil";
        return (
            <article className="bg-[#0B0D1A] border border-[#1b1f3b] rounded-2xl p-5 flex flex-col gap-4 hover:border-violet-500/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] transition">
                {/* Ligne du haut : avatar + nom + level */}
                <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center text-lg font-bold">
                        {initial}
                    </div>
                    <div>
                        <h2 className="font-semibold text-lg">{creator.username}</h2>
                        <p className="text-xs text-gray-400">
                            Level {creator.level} · {creator.category || "No category"}
                        </p>
                        <p className="text-[10px] text-gray-500">
                            ID: {creator.id}
                        </p>
                    </div>
                </div>

                {/* Barre d’XP */}
                <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>XP</span>
                        <span>{creator.xp} XP</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#171A2C] overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                            style={{ width: `${xpPercent}%` }}
                        />
                    </div>
                </div>

                {/* Stats followers + coins */}
                <div className="flex justify-between text-xs text-gray-400">
                    <span>{creator.followers} followers</span>
                    <span>{creator.earnings_coins} uplift coins</span>
                </div>

                {/* Bouton CTA */}
                <button className="mt-2 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium bg-violet-600 hover:bg-violet-500 transition">
                    {buttonLabel}
                </button>
            </article>
        );
    }
}