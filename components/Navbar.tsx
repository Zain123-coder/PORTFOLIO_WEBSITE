import Link from 'next/link';
import { Button } from './ui/button'; // Shadcn button

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          Zain<span className="text-cyan-500">.dev</span>
        </Link>
        
        <div className="hidden md:flex gap-6 text-sm font-medium text-slate-300">
          <Link href="#about" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link href="#projects" className="hover:text-cyan-400 transition-colors">Projects</Link>
          <Link href="#contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
        </div>

        <Button variant="default" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
          Hire Me
        </Button>
      </div>
    </nav>
  );
}