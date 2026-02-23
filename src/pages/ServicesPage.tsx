import React from 'react';
import { motion } from 'framer-motion';
import {
  PaletteIcon,
  CodeIcon,
  TrendingUpIcon,
  VideoIcon,
  ArrowRightIcon,
  CheckIcon,
  SearchIcon,
  PenIcon,
  RocketIcon,
  HeartHandshakeIcon,
  PrinterIcon } from
'lucide-react';
import { PageType } from '../App';
interface ServicesPageProps {
  navigate: (page: PageType) => void;
}
const services = [
{
  icon: PaletteIcon,
  title: 'UI/UX Design',
  description:
  "Conception d'interfaces utilisateur intuitives et esthétiques qui convertissent et fidélisent.",
  features: [
  'Audit UX et recommandations',
  'Wireframes et prototypes interactifs',
  'Design system et guidelines',
  'Tests utilisateurs'],

  image:
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=80',
  accent: 'from-blue-500 to-indigo-600',
  lightBg: 'bg-blue-50',
  iconColor: 'text-blue-600'
},
{
  icon: CodeIcon,
  title: 'Développement Web',
  description:
  'Sites web et applications performants, modernes et évolutifs, du prototype à la mise en production.',
  features: [
  'Sites vitrines et e-commerce',
  'Applications web sur-mesure',
  'Intégration CMS (WordPress, etc.)',
  'Optimisation des performances'],

  image:
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80',
  accent: 'from-indigo-500 to-purple-600',
  lightBg: 'bg-indigo-50',
  iconColor: 'text-indigo-600'
},
{
  icon: TrendingUpIcon,
  title: 'Marketing Digital',
  description:
  'Stratégies digitales data-driven pour augmenter votre visibilité, votre audience et vos conversions.',
  features: [
  'Stratégie de contenu',
  'SEO et référencement',
  'Campagnes publicitaires',
  'Analytics et reporting'],

  image:
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80',
  accent: 'from-emerald-500 to-teal-600',
  lightBg: 'bg-emerald-50',
  iconColor: 'text-emerald-600'
},
{
  icon: VideoIcon,
  title: 'Motion Design & Vidéo',
  description:
  'Animations et contenus vidéo percutants pour captiver votre audience et renforcer votre image de marque.',
  features: [
  'Animations UI/UX',
  'Vidéos promotionnelles',
  'Motion graphics',
  'Montage vidéo'],

  image:
  'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=700&q=80',
  accent: 'from-purple-500 to-pink-600',
  lightBg: 'bg-purple-50',
  iconColor: 'text-purple-600'
},
{
  icon: PrinterIcon,
  title: 'Design Graphique & Impression',
  description:
  'Création visuelle et impression sur-mesure pour donner vie à votre identité de marque sur tous les supports physiques.',
  features: [
  "Création d'affiches et visuels publicitaires",
  'Logos et identités visuelles',
  'Impression vinyle & DTF',
  'Flocage sur polos, t-shirts et mugs'],

  image:
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80',
  accent: 'from-orange-500 to-amber-600',
  lightBg: 'bg-orange-50',
  iconColor: 'text-orange-600'
}];

const process = [
{
  step: '01',
  icon: SearchIcon,
  title: 'Découverte',
  description:
  'Compréhension approfondie de vos besoins, objectifs et contraintes.',
  color: 'text-blue-600',
  bg: 'bg-blue-50'
},
{
  step: '02',
  icon: PenIcon,
  title: 'Conception',
  description:
  'Définition de la stratégie, wireframes et maquettes validées ensemble.',
  color: 'text-indigo-600',
  bg: 'bg-indigo-50'
},
{
  step: '03',
  icon: RocketIcon,
  title: 'Réalisation',
  description:
  'Développement et design itératifs avec vos retours à chaque étape.',
  color: 'text-purple-600',
  bg: 'bg-purple-50'
},
{
  step: '04',
  icon: HeartHandshakeIcon,
  title: 'Livraison',
  description:
  'Mise en production, formation et accompagnement post-lancement.',
  color: 'text-emerald-600',
  bg: 'bg-emerald-50'
}];

const stats = [
{
  value: '20+',
  label: 'Projets livrés'
},
{
  value: '5+',
  label: "Années d'expérience"
},
{
  value: '100%',
  label: 'Clients satisfaits'
},
{
  value: '48h',
  label: 'Délai de réponse'
}];

export function ServicesPage({ navigate }: ServicesPageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-[#0F172A] py-24 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6
            }}>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm text-blue-200 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Disponible pour de nouveaux projets
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Des solutions digitales
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                sur-mesure
              </span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-10">
              De la conception à la mise en ligne, je vous accompagne à chaque
              étape pour transformer vos idées en expériences numériques
              mémorables.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#1D4ED8] text-white font-medium rounded-full hover:bg-[#1E40AF] transition-all shadow-lg shadow-blue-900/50">

              Discutons de votre projet
              <ArrowRightIcon size={18} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
            {stats.map((stat, index) =>
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: index * 0.1
              }}
              className="py-8 px-6 text-center">

                <div className="text-3xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-center mb-16">

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Ce que je propose
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Une offre complète pour couvrir tous vos besoins digitaux, de la
              stratégie à l'exécution.
            </p>
          </motion.div>

          <div className="space-y-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={service.title}
                  initial={{
                    opacity: 0,
                    y: 30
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
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">

                  <div
                    className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>

                    {/* Image */}
                    <div className="lg:w-2/5 relative overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-64 lg:h-full object-cover" />

                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-30`} />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${service.lightBg} mb-4 w-fit`}>

                        <Icon className={`w-4 h-4 ${service.iconColor}`} />
                        <span
                          className={`text-sm font-medium ${service.iconColor}`}>

                          {service.title}
                        </span>
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-slate-500 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-3">
                        {service.features.map((feature) =>
                        <li
                          key={feature}
                          className="flex items-center gap-3 text-slate-600">

                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                              <CheckIcon size={12} className="text-green-600" />
                            </div>
                            {feature}
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </motion.div>);

            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-center mb-16">

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Mon Processus
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Une approche structurée et transparente pour garantir le succès de
              chaque projet.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                  className="relative bg-slate-50 rounded-2xl p-6 border border-slate-100">

                  <div className="text-xs font-bold text-slate-300 mb-4">
                    {item.step}
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>

                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  {index < process.length - 1 &&
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-slate-200 z-10" />
                  }
                </motion.div>);

            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#1D4ED8] to-[#4F46E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à démarrer votre projet ?
            </h2>
            <p className="text-blue-100 mb-10 max-w-xl mx-auto text-lg">
              Discutons de vos besoins et trouvons ensemble la meilleure
              solution pour atteindre vos objectifs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1D4ED8] font-semibold rounded-full hover:bg-blue-50 transition-all shadow-lg">

                Contactez-moi
                <ArrowRightIcon size={18} />
              </button>
              <button
                onClick={() => navigate('projects')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all">

                Voir mes projets
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>);

}