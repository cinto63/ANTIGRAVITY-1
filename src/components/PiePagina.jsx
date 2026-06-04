
const PiePagina = () => {
    return (
        <footer className="border-t border-slate-900 bg-slate-950 px-6 py-12 text-slate-400">
            <div className="mx-auto max-w-5xl">
                {/* Contenedor Principal */}
                <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

                    {/* Lado Izquierdo: Branding / Título */}
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md shadow-indigo-500/10">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <span className="text-sm font-semibold tracking-wide text-white">
                            Guía de <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Desarrollo</span>
                        </span>
                    </div>

                    {/* Centro: Enlaces Rápidos */}
                    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium">
                        <a href="#inicio" className="transition-colors hover:text-violet-400">Inicio</a>
                        <a href="#fundamentos" className="transition-colors hover:text-violet-400">Fundamentos</a>
                        <a href="#tecnologias" className="transition-colors hover:text-violet-400">Tecnologías</a>
                        <a href="#contacto" className="transition-colors hover:text-violet-400">Contacto</a>
                    </nav>

                    {/* Lado Derecho: Iconos de Redes Sociales */}
                    <div className="flex items-center gap-4">
                        {/* GitHub */}
                        <a href="#" aria-label="GitHub" className="transition-colors hover:text-white">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.061.069-.061 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                        </a>
                        {/* Twitter / X */}
                        <a href="#" aria-label="Twitter" className="transition-colors hover:text-white">
                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Divisor Inferior y Copyright */}
                <div className="mt-8 border-t border-slate-900/60 pt-6 text-center text-xs text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Guía de Desarrollo. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default PiePagina;