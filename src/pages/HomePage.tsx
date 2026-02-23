import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, ArrowDownIcon } from 'lucide-react';
import { PageType } from '../App';
interface HomePageProps {
  navigate: (page: PageType) => void;
}
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};
const featuredProjects = [
{
  id: 1,
  title: 'Orange Média Store',
  category: 'UI/UX Design',
  year: '2023',
  image:
  'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=85'
},
{
  id: 2,
  title: 'INENI Corporate',
  category: 'Web Design & Stratégie',
  year: '2022',
  image:
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85'
},
{
  id: 3,
  title: 'WIDO Landing Page',
  category: 'Intégration & Design',
  year: '2023',
  image:
  'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&q=85'
}];

export function HomePage({ navigate }: HomePageProps) {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        {/* Animated mesh gradient blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="mesh-blob-1 absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-blue-200/50 blur-[80px]" />
          <div className="mesh-blob-2 absolute top-[10%] right-[-10%] w-[420px] h-[420px] rounded-full bg-indigo-200/45 blur-[90px]" />
          <div className="mesh-blob-3 absolute bottom-[5%] left-[20%] w-[380px] h-[380px] rounded-full bg-cyan-200/40 blur-[70px]" />
          <div
            className="mesh-blob-1 absolute bottom-[-5%] right-[10%] w-[300px] h-[300px] rounded-full bg-blue-100/50 blur-[60px]"
            style={{
              animationDelay: '4s'
            }} />

        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto text-center">

          {/* Availability dot */}
          <motion.div variants={itemVariants} className="mb-10">
            <span className="inline-flex items-center gap-2 text-sm text-slate-500">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              Disponible pour missions
            </span>
          </motion.div>

          {/* Main headline — magic-portfolio style: large, light weight first line */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-8">

            <span className="text-slate-900">Concevoir des</span>
            <br />
            <span className="text-slate-900">expériences</span>
            <br />
            <span className="bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
              mémorables
            </span>
          </motion.h1>

          {/* Avatar + name pill — magic-portfolio style */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-8">

            <button
              onClick={() => navigate('about')}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 transition-all group">

              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-slate-200">
                <img
                  src="/guiro.png"
                  alt="Amadou Guiro"
                  className="w-full h-full object-cover object-top" />

              </div>
              <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                À propos — Amadou Guiro
              </span>
              <ArrowRightIcon
                size={14}
                className="text-slate-400 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />

            </button>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">

            Digital Lead & UI/UX Designer basé à Dakar — je conçois des
            expériences numériques à forte valeur ajoutée pour startups, grands
            comptes et institutions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 mb-16">

            <button
              onClick={() => navigate('projects')}
              className="px-6 py-3 bg-[#1D4ED8] text-white text-sm font-semibold rounded-full hover:bg-[#1E40AF] transition-all shadow-lg shadow-blue-200/60 hover:-translate-y-0.5 flex items-center gap-2">

              Voir mes projets
              <ArrowRightIcon size={16} />
            </button>
            <button
              onClick={() => navigate('contact')}
              className="px-6 py-3 bg-white text-slate-700 text-sm font-semibold rounded-full border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all">

              Me contacter
            </button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-2 text-slate-300">

            <motion.div
              animate={{
                y: [0, 6, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: 'easeInOut'
              }}>

              <ArrowDownIcon size={18} />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Work */}
      <section className="bg-[#F8F9FA] py-24 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section label */}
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
            }}
            className="flex items-center justify-between mb-10">

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
                Portfolio
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Travaux récents
              </h2>
            </div>
            <button
              onClick={() => navigate('projects')}
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors">

              Tous les projets
              <ArrowRightIcon size={16} />
            </button>
          </motion.div>

          {/* Featured large card */}
          <motion.div
            initial={{
              opacity: 0,
              y: 24
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.7
            }}
            onClick={() => navigate('projects')}
            className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200 hover:shadow-2xl hover:border-slate-300 transition-all duration-500 mb-6">

            <div className="relative aspect-[16/7] overflow-hidden">
              <img
                src={featuredProjects[0].image}
                alt={featuredProjects[0].title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white text-xs font-medium mb-2">
                    {featuredProjects[0].category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {featuredProjects[0].title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-white/40 transition-colors">
                  <ArrowRightIcon size={18} className="text-white -rotate-45" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Two smaller cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredProjects.slice(1).map((project, index) =>
            <motion.div
              key={project.id}
              initial={{
                opacity: 0,
                y: 24
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1
              }}
              onClick={() => navigate('projects')}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-500">

                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-white text-xs font-medium mb-1.5">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Mobile: see all */}
          <div className="sm:hidden mt-8 text-center">
            <button
              onClick={() => navigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8]">

              Voir tous les projets <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-white border-t border-slate-100 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
            {
              value: '5+',
              label: "années d'expérience"
            },
            {
              value: '20+',
              label: 'projets réalisés'
            },
            {
              value: '10+',
              label: 'clients satisfaits'
            }].
            map((stat, i) =>
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 12
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}>

                <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>);

}