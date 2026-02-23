import React, { useState, Component } from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, SendIcon } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageType } from '../App';
interface LayoutProps {
  children: ReactNode;
  currentPage: PageType;
  navigate: (page: PageType) => void;
}
function InstagramIcon({ size = 18 }: {size?: number;}) {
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
function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      const subject = encodeURIComponent('Inscription Newsletter — Portfolio');
      const body = encodeURIComponent(
        `Bonjour,\n\nJe souhaite m'inscrire à votre newsletter.\n\nEmail: ${email}`
      );
      window.location.href = `mailto:thiernoamadouguiro@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
      setEmail('');
    }
  };
  return (
    <section className="bg-[#F8F9FA] border-t border-slate-100 py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 16
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">
            Newsletter
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Restons en contact
          </h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Recevez mes derniers articles, projets et réflexions sur le design
            et le digital directement dans votre boîte mail.
          </p>

          {submitted ?
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-50 border border-green-200 text-green-700 font-medium">

              <span className="w-2 h-2 rounded-full bg-green-500" />
              Merci ! Vous êtes inscrit.
            </motion.div> :

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">

              <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
              className="flex-1 px-5 py-3 rounded-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 outline-none transition-all text-sm" />

              <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1D4ED8] text-white text-sm font-semibold rounded-full hover:bg-[#1E40AF] transition-all shadow-lg shadow-blue-200/50 whitespace-nowrap">

                S'inscrire
                <SendIcon size={15} />
              </button>
            </form>
          }

          {/* Social icons */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/thierno23"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 hover:shadow-md transition-all"
              aria-label="GitHub">

              <GithubIcon size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/thiernoguiro"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 hover:shadow-md transition-all"
              aria-label="LinkedIn">

              <LinkedinIcon size={18} />
            </a>
            <a
              href="https://www.instagram.com/thiernoamadouguiro"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 hover:shadow-md transition-all"
              aria-label="Instagram">

              <InstagramIcon size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>);

}
export function Layout({ children, currentPage, navigate }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Header currentPage={currentPage} navigate={navigate} />
      <main className="flex-1 pt-24">{children}</main>
      <NewsletterSection />
      <Footer navigate={navigate} />
    </div>);

}