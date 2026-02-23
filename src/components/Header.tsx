import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  HomeIcon,
  UserIcon,
  BriefcaseIcon,
  PenToolIcon,
  MailIcon,
  MenuIcon,
  XIcon,
  NewspaperIcon } from
'lucide-react';
import { PageType } from '../App';
interface HeaderProps {
  currentPage: PageType;
  navigate: (page: PageType) => void;
}
const navItems: {
  id: PageType;
  label: string;
  icon: typeof HomeIcon;
}[] = [
{
  id: 'home',
  label: 'Accueil',
  icon: HomeIcon
},
{
  id: 'about',
  label: 'À propos',
  icon: UserIcon
},
{
  id: 'projects',
  label: 'Projets',
  icon: BriefcaseIcon
},
{
  id: 'blog',
  label: 'Blog',
  icon: NewspaperIcon
},
{
  id: 'services',
  label: 'Services',
  icon: PenToolIcon
},
{
  id: 'contact',
  label: 'Contact',
  icon: MailIcon
}];

export function Header({ currentPage, navigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 80) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY + 4) {
        setVisible(false);
        setMobileMenuOpen(false);
      } else if (currentScrollY < lastScrollY - 4) {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);
  const handleNavigate = (page: PageType) => {
    navigate(page);
    setMobileMenuOpen(false);
  };
  return (
    <>
      {/* Fixed centered pill nav */}
      <div
        style={{
          position: 'fixed',
          top: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          transition: 'opacity 0.3s ease, transform 0.3s ease',
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? 'auto' : 'none',
          transform: visible ?
          'translateX(-50%) translateY(0)' :
          'translateX(-50%) translateY(-16px)'
        }}>

        <motion.div
          initial={{
            y: -80,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            duration: 0.5,
            ease: 'easeOut'
          }}>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 px-2 py-2 rounded-full bg-gradient-to-r from-blue-50/95 via-purple-50/95 to-pink-50/95 backdrop-blur-xl border border-white/40 shadow-lg shadow-black/[0.08]">
            <button
              onClick={() => handleNavigate('home')}
              className={`p-2 rounded-full transition-all duration-200 ${currentPage === 'home' ? 'bg-white/80' : 'hover:bg-white/60'}`}
              aria-label="Accueil">

              <img
                src="/android-chrome-512x512.png"
                alt="Logo"
                className="w-7 h-7 object-contain" />

            </button>

            <div className="w-px h-5 bg-black/10 mx-1" />

            {navItems.slice(1).map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive ? 'bg-white/80 text-slate-900' : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'}`}>

                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>);

            })}
          </nav>

          {/* Mobile pill */}
          <div className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-blue-50/95 via-purple-50/95 to-pink-50/95 backdrop-blur-xl border border-white/40 shadow-lg shadow-black/[0.08]">
            <button
              onClick={() => handleNavigate('home')}
              className="p-1.5 rounded-full hover:bg-white/60 transition-colors">

              <img
                src="/android-chrome-512x512.png"
                alt="Logo"
                className="w-7 h-7 object-contain" />

            </button>
            <span className="text-sm font-medium text-slate-700 px-1">
              {navItems.find((n) => n.id === currentPage)?.label ?? 'Accueil'}
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-600 hover:text-slate-900 transition-colors rounded-full hover:bg-white/60"
              aria-label="Menu">

              {mobileMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.2
          }}
          className="fixed inset-0 z-40 bg-white/97 backdrop-blur-xl lg:hidden">

            <motion.nav
            initial={{
              opacity: 0,
              y: 16
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: 16
            }}
            transition={{
              delay: 0.05,
              duration: 0.25
            }}
            className="flex flex-col items-center justify-center h-full gap-3">

              {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  initial={{
                    opacity: 0,
                    y: 12
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  transition={{
                    delay: 0.08 + index * 0.04
                  }}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-3 px-8 py-3.5 rounded-full text-lg font-medium transition-all ${currentPage === item.id ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}>

                    <Icon size={20} />
                    <span>{item.label}</span>
                  </motion.button>);

            })}
            </motion.nav>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}