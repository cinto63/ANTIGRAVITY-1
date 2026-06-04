const Encabezado = () => {
  return (
    <header className="relative overflow-hidden border-b border-slate-900 bg-slate-950 px-6 py-24 text-center sm:py-32">
      {/* Luces de fondo decorativas mejoradas */}
      <div className="absolute top-0 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/10 via-indigo-600/15 to-cyan-600/10 blur-[120px]" />

      <div className="mx-auto max-w-4xl">
        {/* Badge superior */}
        <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5 text-xs font-medium tracking-wide text-violet-300 backdrop-blur-md animate-pulse">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
          Guía de Desarrollo
        </span>

        {/* Título Principal */}
        <h1 className="mb-6 text-5xl font-black tracking-tight text-white sm:text-7xl">
          La <span className="relative bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(167,139,250,0.15)]">Programación</span>
        </h1>

        {/* Descripción con texto real */}
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-400 sm:text-xl sm:leading-loose">
          Descubre los pilares fundamentales, las herramientas modernas y las metodologías esenciales para convertir el código en soluciones de alto impacto global.
        </p>
      </div>
    </header>
  );
};

export default Encabezado;