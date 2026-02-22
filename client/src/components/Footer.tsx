import { Github, Twitter, Linkedin, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-bold font-display mb-4">Md. Sadikul Islam <span className="text-primary">(Shopnil)</span>.</h3>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Professional Video Editor & Creative Designer specializing in high-impact visual storytelling and AI-powered content creation.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Navigation</h4>
            <ul className="space-y-3">
              {['About', 'Expertise', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <a href="mailto:islamshopnil69@gmail.com" className="inline-flex items-center gap-2 mt-6 text-gray-400 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              islamshopnil69@gmail.com
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Md. Sadikul Islam (Shopnil). All rights reserved.</p>
          <div className="flex gap-4">
            <a href="/admin" className="hover:text-primary transition-colors">Admin</a>
            <span>|</span>
            <p>Designed & Built with passion.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
