import Head from "next/head";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-white">
      {/* Navbar yahan ayega */}
      
      <div className="max-w-5xl mx-auto px-6 py-20">
        
        {/* 1. Hero Section */}
        <section className="min-h-[70vh] flex flex-col justify-center items-start">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Hi, I'm <span className="text-cyan-400">Zain</span>.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            I build exceptional and accessible digital experiences for the web. 
            Currently focused on building responsive full-stack applications.
          </p>
          <div className="flex gap-4">
            <button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold px-6 py-3 rounded-lg transition-colors">
              Check out my work
            </button>
            <button className="border border-slate-700 hover:border-cyan-500 text-white px-6 py-3 rounded-lg transition-colors">
              Contact Me
            </button>
          </div>
        </section>

        {/* 2. Projects Section Placeholder */}
        <section className="py-20">
          <h2 className="text-3xl font-bold mb-10 border-b border-slate-800 pb-4">Featured Projects</h2>
          {/* Projects Component yahan ayega */}
        </section>

      </div>
      
      {/* Footer yahan ayega */}
    </main>
  );
}