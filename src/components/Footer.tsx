import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 sm:py-24 border-t border-white/5">
      <div className="container px-6 max-w-7xl mx-auto flex flex-col items-center justify-between">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full mb-16">
          <div className="space-y-6">
            <Link href="/" className="text-3xl font-bold tracking-tighter text-white">
              BLJ<span className="text-gray-400">SERVICES</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              We are a creative digital agency dedicated to elevating brands through cutting-edge design and strategic marketing.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Services</h4>
            <ul className="space-y-4">
              <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">Website Development</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">Meta & TikTok Advertising</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">SEO Optimization</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">Reels Video Editing</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-white transition-colors">Branding</Link></li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">Instagram <ArrowUpRight size={16} /></a></li>
              <li><a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">LinkedIn <ArrowUpRight size={16} /></a></li>
              <li><a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">Twitter <ArrowUpRight size={16} /></a></li>
              <li><a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">Behance <ArrowUpRight size={16} /></a></li>
            </ul>
          </div>
        </div>
        
        <div className="w-full flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-white/10 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} BLJ Services. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
