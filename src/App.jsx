import React, { useState } from 'react';
import Encabezado from "./components/Encabezado";
import PiePagina from "./components/PiePagina";

const TOPICS = [
  {
    id: 1,
    title: "Fundamentos de Programación",
    category: "Básico",
    description: "Domina los conceptos básicos como variables, control de flujo, funciones y algoritmos.",
    details: "Los fundamentos son el pilar de toda carrera en desarrollo. Aprenderás lógica de programación, pseudocódigo, variables de diferentes tipos de datos, condicionales (if/else), bucles (for/while) y cómo estructurar código de forma limpia y mantenible.",
    color: "from-violet-500 to-fuchsia-500",
    textColor: "text-violet-400",
    borderColor: "hover:border-violet-500/50",
    glowColor: "shadow-violet-500/10",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Estructuras de Datos y Algoritmos",
    category: "Avanzado",
    description: "Aprende a organizar la información eficientemente y a diseñar algoritmos veloces.",
    details: "El manejo óptimo de la memoria y la velocidad de ejecución son críticos. Aquí se estudian arrays, listas enlazadas, pilas, colas, árboles binarios y grafos, así como la complejidad algorítmica (Notación Big O), algoritmos de ordenamiento y búsqueda.",
    color: "from-indigo-500 to-blue-500",
    textColor: "text-indigo-400",
    borderColor: "hover:border-indigo-500/50",
    glowColor: "shadow-indigo-500/10",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Desarrollo Frontend con React",
    category: "Básico",
    description: "Construye interfaces de usuario interactivas, dinámicas y modernas usando componentes.",
    details: "El desarrollo frontend actual gira en torno a frameworks modernos. Aprenderás sobre el DOM virtual, creación de componentes reutilizables en React, gestión de estado con hooks (useState, useEffect, useContext), consumo de APIs externas y maquetación fluida con Tailwind CSS.",
    color: "from-cyan-500 to-blue-500",
    textColor: "text-cyan-400",
    borderColor: "hover:border-cyan-500/50",
    glowColor: "shadow-cyan-500/10",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Desarrollo Backend y APIs",
    category: "Avanzado",
    description: "Diseña servidores escalables, gestiona bases de datos y protege la información del usuario.",
    details: "El motor detrás de las aplicaciones. Cubriremos la creación de APIs REST y GraphQL robustas con Node.js y Express, modelado de bases de datos relacionales (PostgreSQL/MySQL) y no relacionales (MongoDB), autenticación con JWT y buenas prácticas de seguridad.",
    color: "from-emerald-500 to-teal-500",
    textColor: "text-emerald-400",
    borderColor: "hover:border-emerald-500/50",
    glowColor: "shadow-emerald-500/10",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 01-2 2v4a2 2 0 012 2h14a2 2 0 012-2v-4a2 2 0 01-2-2m-2-4h.01M17 16h.01" />
      </svg>
    )
  },
  {
    id: 5,
    title: "Herramientas de Desarrollo y CI/CD",
    category: "Herramientas",
    description: "Domina Git, automatiza tus despliegues y trabaja de manera eficiente en equipo.",
    details: "El flujo de trabajo profesional requiere automatización. Descubrirás el control de versiones con Git/GitHub, la integración continua y el despliegue continuo (CI/CD) mediante GitHub Actions, contenedorización con Docker y alojamiento en servicios cloud como AWS o Vercel.",
    color: "from-amber-500 to-orange-500",
    textColor: "text-amber-400",
    borderColor: "hover:border-amber-500/50",
    glowColor: "shadow-amber-500/10",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [activeTopic, setActiveTopic] = useState(TOPICS[0]);

  const categories = ["Todos", "Básico", "Avanzado", "Herramientas"];

  const filteredTopics = selectedCategory === "Todos"
    ? TOPICS
    : TOPICS.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
      <Encabezado />

      {/* Main Section */}
      <main className="mx-auto max-w-6xl px-6 py-16">
        
        {/* Navigation Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-lg shadow-indigo-600/20"
                  : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Topics List (2 cols on large screen) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold tracking-tight text-white mb-6">
              Rutas de Aprendizaje ({filteredTopics.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTopics.map(topic => {
                const isActive = activeTopic.id === topic.id;
                return (
                  <div
                    key={topic.id}
                    onClick={() => setActiveTopic(topic)}
                    className={`relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer shadow-lg backdrop-blur-sm ${
                      isActive
                        ? `bg-slate-900 border-indigo-500/80 shadow-indigo-500/5 translate-x-1`
                        : `bg-slate-900/40 border-slate-800/80 ${topic.borderColor} hover:-translate-y-1`
                    }`}
                  >
                    {/* Category tag */}
                    <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-slate-950 text-slate-400 border border-slate-800/80">
                      {topic.category}
                    </span>

                    {/* Icon container */}
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${topic.color} text-white shadow-lg ${topic.glowColor} mb-4`}>
                      {topic.icon}
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                      {topic.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                      {topic.description}
                    </p>

                    {/* Quick indicator */}
                    <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                      <span className={`${topic.textColor} inline-flex items-center gap-1`}>
                        Ver detalles
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Detail Panel (1 col) */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 bg-slate-900/50 border border-slate-800/80 rounded-3xl p-6 shadow-2xl backdrop-blur-md">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-6">
                Detalle del Módulo
              </h2>

              {activeTopic ? (
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${activeTopic.color} text-white shadow-xl ${activeTopic.glowColor}`}>
                      {activeTopic.icon}
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950 text-slate-400 border border-slate-800/80">
                        {activeTopic.category}
                      </span>
                      <h3 className="text-xl font-extrabold text-white mt-1">
                        {activeTopic.title}
                      </h3>
                    </div>
                  </div>

                  <hr className="border-slate-800/60 my-6" />

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Descripción General
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {activeTopic.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                        ¿Qué aprenderás?
                      </h4>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {activeTopic.details}
                      </p>
                    </div>

                    <div className="pt-4">
                      <a
                        href="#contacto"
                        className={`inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r ${activeTopic.color} px-4 py-3 text-sm font-semibold text-white shadow-lg ${activeTopic.glowColor} hover:brightness-110 transition-all duration-300`}
                      >
                        Inscribirse en este módulo
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-sm">Selecciona una ruta para ver los detalles.</p>
                </div>
              )}
            </div>
          </div>

        </div>

      </main>

      <PiePagina />
    </div>
  );
}

export default App;
