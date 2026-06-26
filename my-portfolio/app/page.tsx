import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans p-4 md:p-8 flex items-center justify-center">
      
      {/* BENTO GRID CONTAINER */}
      <main className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 auto-rows-[minmax(180px,_auto)]">
        
        {/* 1. HERO / ACCROCHE (Prend 2 colonnes, 2 lignes) */}
        <section className="col-span-1 md:col-span-2 md:row-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between group hover:border-zinc-600 transition-colors">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest">En recherche d'alternance</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4 leading-tight">
              Bernis.<br />Dev Full Stack.
            </h1>
            <p className="text-lg text-zinc-400 max-w-md">
              Du C bas niveau aux architectures web modernes. Je ne me contente pas de coder des interfaces, je construis les moteurs qui tournent derrière.
            </p>
          </div>
          <div className="mt-8">
            <p className="text-sm font-mono text-zinc-500">📍 Basé en Île-de-France</p>
          </div>
        </section>

        {/* 2. OBJECTIF DIGITAL CAMPUS (1 colonne, 1 ligne) */}
        <section className="col-span-1 md:col-span-1 md:row-span-1 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden group hover:border-blue-500/50 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-6xl font-black">RNCP6</div>
          <h2 className="text-xl font-bold text-white mb-2 z-10">Target : Digital Campus</h2>
          <p className="text-sm text-zinc-400 z-10">
            Objectif : Intégrer un cycle d'ingénierie web en alternance pour propulser mes acquis Holberton au niveau supérieur.
          </p>
        </section>

        {/* 3. STACK TECHNIQUE (1 colonne, 1 ligne) */}
        <section className="col-span-1 md:col-span-1 md:row-span-1 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center">
          <h2 className="text-sm font-mono text-zinc-500 mb-4 uppercase tracking-wider">Arsenal Technique</h2>
          <div className="flex flex-wrap gap-2">
            {['Python', 'C', 'JavaScript', 'React', 'Next.js', 'MySQL', 'Linux', 'Git'].map((skill) => (
              <span key={skill} className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-lg text-xs font-medium text-zinc-300">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* 4. PROJET 1 : SIMPLE SHELL (1 colonne, 2 lignes) */}
        <section className="col-span-1 md:col-span-1 md:row-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-zinc-600 transition-colors">
          <div>
            <div className="text-3xl mb-4">🐚</div>
            <h3 className="text-lg font-bold text-white mb-2">Simple Shell</h3>
            <p className="text-sm text-zinc-400 mb-4">
              Création d'un interpréteur de commandes UNIX en C. Manipulation des appels système (fork, execve), gestion mémoire stricte et parsing.
            </p>
          </div>
          <a href="https://github.com/Niber236/holbertonschool-simple_shell" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-center text-sm font-medium hover:text-white hover:border-zinc-600 transition-all">
            Voir le code source ↗
          </a>
        </section>

        {/* 5. PROJET 2 : HBNB CLONE (1 colonne, 2 lignes) */}
        <section className="col-span-1 md:col-span-1 md:row-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-zinc-600 transition-colors">
          <div>
            <div className="text-3xl mb-4">🏠</div>
            <h3 className="text-lg font-bold text-white mb-2">HBnB Clone</h3>
            <p className="text-sm text-zinc-400 mb-4">
              Architecture d'une plateforme type Airbnb. Création de l'API REST en Python/MySQL et déploiement de l'interface client dynamique.
            </p>
          </div>
          <a href="https://github.com/Niber236/holbertonschool-hbnb" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-center text-sm font-medium hover:text-white hover:border-zinc-600 transition-all">
            Voir le code source ↗
          </a>
        </section>

        {/* 6. TIMELINE / PARCOURS (2 colonnes, 1 ligne) */}
        <section className="col-span-1 md:col-span-2 md:row-span-1 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center">
          <h2 className="text-sm font-mono text-zinc-500 mb-4 uppercase tracking-wider">Progression</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border-l-2 border-zinc-800 pl-3">
              <p className="text-xs text-zinc-500 font-mono mb-1">Mars - Juil 2025</p>
              <p className="text-sm font-bold text-white">La Toile (EM-Lyon)</p>
              <p className="text-xs text-zinc-400">Certificat Dev Web</p>
            </div>
            <div className="border-l-2 border-emerald-500 pl-3">
              <p className="text-xs text-emerald-500 font-mono mb-1">Nov 2025 - Juil 2026</p>
              <p className="text-sm font-bold text-white">Holberton School</p>
              <p className="text-xs text-zinc-400">Cursus Full Stack</p>
            </div>
            <div className="border-l-2 border-zinc-800 pl-3">
              <p className="text-xs text-zinc-500 font-mono mb-1">Nov 2026</p>
              <p className="text-sm font-bold text-white">Examen Final</p>
              <p className="text-xs text-zinc-400">Passage du Titre RNCP 5</p>
            </div>
          </div>
        </section>

        {/* 7. CONTACT (Prend 4 colonnes sur la dernière ligne virtuelle, ici on le place en dessous) */}
        <section className="col-span-1 md:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between">
          <div className="mb-4 sm:mb-0 text-center sm:text-left">
            <h2 className="text-lg font-bold text-white">Prêt à coder la suite.</h2>
            <p className="text-sm text-zinc-400">Disponible pour un entretien technique.</p>
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/Niber236" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-medium hover:bg-white hover:text-black transition-colors">
              GitHub
            </a>
            <a href="mailto:berniskouzou5@gmail.com" className="px-6 py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-zinc-200 transition-colors">
              berniskouzou5@gmail.com
            </a>
          </div>
        </section>

      </main>
    </div>
    
  );
}