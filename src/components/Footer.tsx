import React from 'react';
import { GithubIcon, LinkedinIcon } from 'lucide-react';
import { PageType } from '../App';
function InstagramIcon({ size = 20 }: {size?: number;}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">

      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>);

}
function BehanceIcon({ size = 20 }: {size?: number;}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.726-3h3.543c-.073-1.255-.564-2.01-1.757-2.01-1.117 0-1.676.73-1.786 2.01zM7.33 7.339c1.488 0 2.457.74 2.457 2.208 0 1.047-.52 1.745-1.352 2.054 1.132.295 1.81 1.101 1.81 2.401 0 1.96-1.489 2.998-3.705 2.998H1V7.339h6.33zm-.73 3.925c.826 0 1.348-.395 1.348-1.149 0-.745-.522-1.124-1.348-1.124H3.5v2.273h3.1zm.21 4.028c.93 0 1.498-.44 1.498-1.298 0-.826-.568-1.267-1.498-1.267H3.5v2.565h3.31z" />
    </svg>);

}
interface FooterProps {
  navigate: (page: PageType) => void;
}
export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="py-12 bg-[#0F172A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/android-chrome-512x512.png"
                alt="Logo"
                className="w-10 h-10 object-contain invert" />

              <div>
                <h3 className="font-bold text-white">Thierno Amadou GUIRO</h3>
                <p className="text-sm text-slate-400">
                  Digital Lead & UI/UX Designer
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              Professionnel du digital basé à Dakar, je conçois des expériences
              numériques à forte valeur ajoutée pour startups et grands comptes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              {(['about', 'projects', 'services', 'blog'] as PageType[]).map(
                (page) => {
                  const labels: Record<string, string> = {
                    about: 'À propos',
                    projects: 'Projets',
                    services: 'Services',
                    blog: 'Blog'
                  };
                  return (
                    <li key={page}>
                      <button
                        onClick={() => navigate(page)}
                        className="text-sm text-slate-400 hover:text-white transition-colors">

                        {labels[page]}
                      </button>
                    </li>);

                }
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>+221 77 303 38 15</li>
              <li>thiernoamadouguiro@gmail.com</li>
              <li>Dakar, Sénégal</li>
              <li>
                <button
                  onClick={() => navigate('contact')}
                  className="text-[#60A5FA] hover:text-white transition-colors">

                  Me contacter →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Thierno Amadou GUIRO. Tous droits
            réservés.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/thierno23"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="GitHub">

              <GithubIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/thiernoguiro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="LinkedIn">

              <LinkedinIcon size={20} />
            </a>
            <a
              href="https://www.instagram.com/thiernoamadouguiro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="Instagram">

              <InstagramIcon size={20} />
            </a>
            <a
              href="https://www.behance.net/thiernoamadouguiro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors"
              aria-label="Behance">

              <BehanceIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>);

}