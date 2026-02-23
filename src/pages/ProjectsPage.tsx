import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRightIcon,
  XIcon,
  ExternalLinkIcon,
  CalendarIcon } from
'lucide-react';
interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  tags: string[];
  imageUrl: string;
  videoUrl?: string;
  description: string;
  context: string;
  results: string;
}
const projects: Project[] = [
{
  id: 1,
  title: 'Orange Money Motion Design',
  category: 'Animation & Motion Design',
  year: '2024',
  tags: ['After Effects', 'Motion Design', 'Animation', 'Branding'],
  imageUrl:
  'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
  videoUrl:
  'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&playlist=dQw4w9WgXcQ&controls=0',
  description:
  "Création d'animations motion design pour Orange Money, mettant en valeur les différents services de paiement mobile à travers des vidéos dynamiques et engageantes.",
  context:
  'Orange Money souhaitait promouvoir ses services de manière moderne et attractive. Mission : créer des animations explicatives pour chaque service (transfert, paiement, recharge) avec un style visuel cohérent et impactant.',
  results:
  "Série de 5 animations livrées, adoption sur tous les canaux digitaux, augmentation de 45% de l'engagement sur les réseaux sociaux, identité visuelle animée devenue référence interne."
},
{
  id: 2,
  title: 'Orange Média Store',
  category: 'UI/UX Design',
  year: '2023',
  tags: ['Figma', 'Prototypage', 'Design System', 'Mobile First'],
  imageUrl:
  'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80',
  description:
  "Design complet de l'interface utilisateur pour la plateforme média d'Orange Sénégal, avec une approche mobile-first et un focus sur l'expérience utilisateur.",
  context:
  "Orange Sénégal souhaitait moderniser sa plateforme de distribution de contenus médias. Mission : concevoir une expérience intuitive pour des millions d'utilisateurs.",
  results:
  'Prototype haute-fidélité livré en 3 semaines, taux de satisfaction utilisateur amélioré de 35% lors des tests, design system documenté et réutilisable.'
},
{
  id: 3,
  title: 'Plateforme CDI',
  category: 'Développement Web',
  year: '2022',
  tags: ['Angular', 'Symfony', 'PHP', 'PostgreSQL', 'REST API'],
  imageUrl:
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  description:
  "Développement d'une application web métier complexe pour la gestion de la plateforme CDI, avec un backend Symfony robuste et un frontend Angular réactif.",
  context:
  'Le CDI nécessitait une solution sur-mesure pour centraliser la gestion de ses processus internes. Architecture full-stack avec API REST.',
  results:
  'Application déployée avec succès, réduction de 60% du temps de traitement des dossiers, interface utilisée quotidiennement par 50+ agents.'
},
{
  id: 4,
  title: 'WIDO Landing Page',
  category: 'Intégration & Design',
  year: '2023',
  tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Responsive'],
  imageUrl: "/wido_image.png",

  description:
  "Conception et intégration d'une landing page haute conversion pour WIDO, service de streaming, avec des animations fluides et un design moderne.",
  context:
  "WIDO lançait son service et avait besoin d'une page d'atterrissage percutante pour convertir les visiteurs en abonnés.",
  results:
  'Taux de conversion de 8.5% (vs 3% industrie), temps de chargement < 1.5s, 100% responsive sur tous les devices.'
},
{
  id: 5,
  title: 'INENI CORPORATE',
  category: 'Web Design & Stratégie',
  year: '2022',
  tags: ['Web Design', 'WordPress', 'Stratégie Digitale', 'SEO', 'Branding'],
  imageUrl:
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  description:
  "Refonte complète du site corporate d'INENI, alignant l'identité numérique avec la nouvelle stratégie de communication de l'institution.",
  context:
  'INENI souhaitait moderniser son image digitale et améliorer sa visibilité en ligne. Mission globale incluant stratégie, design et développement.',
  results:
  'Nouveau site livré en 6 semaines, +120% de trafic organique en 3 mois, image de marque cohérente sur tous les supports.'
},
{
  id: 6,
  title: "Logo & Charte Graphique Drepa'help",
  category: 'Branding & Identité Visuelle',
  year: '2026',
  tags: [
  'Illustrator',
  'Photoshop',
  'Brand Identity',
  'Logo Design',
  'Charte Graphique'],

  imageUrl: "/drepahelp.png",

  description:
  "Création complète de l'identité visuelle de Drepa'help, incluant le logo, la charte graphique et les déclinaisons sur différents supports.",
  context:
  "Drepa'help, initiative de sensibilisation sur la drépanocytose, avait besoin d'une identité visuelle forte et mémorable pour porter son message de solidarité et d'espoir.",
  results:
  'Identité visuelle adoptée sur tous les supports de communication, reconnaissance immédiate de la marque, déclinaisons réussies sur print et digital.'
}];

const categories = ['Tous', 'Design', 'Développement', 'Branding'];
export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'Tous') return true;
    if (activeFilter === 'Design')
    return (
      project.category.toLowerCase().includes('design') ||
      project.category.toLowerCase().includes('ui/ux'));

    if (activeFilter === 'Développement')
    return (
      project.category.toLowerCase().includes('développement') ||
      project.category.toLowerCase().includes('intégration'));

    if (activeFilter === 'Branding')
    return (
      project.category.toLowerCase().includes('branding') ||
      project.category.toLowerCase().includes('packaging'));

    return true;
  });
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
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
          }}
          className="mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">

          <div>
            <span className="text-sm font-medium text-[#1D4ED8] uppercase tracking-widest mb-3 block">
              Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Projets Sélectionnés
            </h1>
            <p className="text-slate-500 max-w-xl text-lg">
              Une sélection de travaux récents illustrant mon expertise en
              design, développement et stratégie digitale.
            </p>
          </div>
          <div className="flex-shrink-0 grid grid-cols-2 gap-4 lg:gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
              <div className="text-3xl font-bold text-slate-900">20+</div>
              <div className="text-sm text-slate-500 mt-1">Projets livrés</div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 text-center">
              <div className="text-3xl font-bold text-[#1D4ED8]">5+</div>
              <div className="text-sm text-slate-500 mt-1">Années d'exp.</div>
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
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
            duration: 0.6,
            delay: 0.1
          }}
          className="flex flex-wrap justify-center gap-2 mb-12">

          {categories.map((category) =>
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${activeFilter === category ? 'bg-[#1D4ED8] text-white shadow-lg shadow-blue-200/50' : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900'}`}>

              {category}
            </button>
          )}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) =>
          <motion.div
            key={project.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            onClick={() => setSelectedProject(project)}
            className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#1D4ED8]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">

              {/* Image or Video */}
              <div className="aspect-[4/3] relative overflow-hidden">
                {project.videoUrl ?
              <iframe
                src={project.videoUrl}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                allow="autoplay; encrypted-media"
                allowFullScreen /> :


              <>
                    <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="inline-flex items-center gap-1 text-white text-sm font-medium">
                        Voir le projet <ArrowUpRightIcon size={14} />
                      </span>
                    </div>
                  </>
              }
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-xs font-medium text-[#1D4ED8]">
                    {project.category}
                  </span>
                  <span className="text-xs text-slate-400">{project.year}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#1D4ED8] transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject &&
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
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

            <motion.div
            initial={{
              scale: 0.95,
              opacity: 0
            }}
            animate={{
              scale: 1,
              opacity: 1
            }}
            exit={{
              scale: 0.95,
              opacity: 0
            }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">

              {/* Modal Header Image or Video */}
              <div className="aspect-video relative">
                {selectedProject.videoUrl ?
              <iframe
                src={selectedProject.videoUrl}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen /> :


              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                className="w-full h-full object-cover" />

              }
                <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-slate-700 hover:bg-white transition-colors shadow-lg">

                  <XIcon size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-sm font-medium text-[#1D4ED8]">
                    {selectedProject.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-slate-400">
                    <CalendarIcon size={14} />
                    {selectedProject.year}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {selectedProject.title}
                </h2>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Contexte & Objectifs
                    </h3>
                    <p className="text-slate-500 leading-relaxed">
                      {selectedProject.context}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">
                      Technologies utilisées
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) =>
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-sm text-slate-600">

                          {tag}
                        </span>
                    )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Résultats & Impact
                    </h3>
                    <p className="text-slate-500 leading-relaxed">
                      {selectedProject.results}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100"></div>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}