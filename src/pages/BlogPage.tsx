import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarIcon, ClockIcon, ArrowRightIcon } from 'lucide-react';
const blogPosts = [
{
  id: 1,
  title: 'Les tendances UI/UX à suivre en 2024',
  excerpt:
  "Découvrez les principales tendances en matière de design d'interface et d'expérience utilisateur qui façonneront le web cette année.",
  category: 'Design',
  date: '15 Jan 2024',
  readTime: '5 min',
  image:
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80'
},
{
  id: 2,
  title: 'Comment optimiser les performances de votre site React',
  excerpt:
  "Guide pratique pour améliorer les temps de chargement et l'expérience utilisateur de vos applications React.",
  category: 'Développement',
  date: '10 Jan 2024',
  readTime: '8 min',
  image:
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80'
},
{
  id: 3,
  title: 'Stratégie de contenu : les clés du succès',
  excerpt:
  'Apprenez à créer une stratégie de contenu efficace pour augmenter votre visibilité et engager votre audience.',
  category: 'Marketing',
  date: '5 Jan 2024',
  readTime: '6 min',
  image:
  'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80'
},
{
  id: 4,
  title: 'Design System : pourquoi et comment en créer un',
  excerpt:
  'Un design system bien conçu peut transformer la façon dont votre équipe travaille. Voici comment démarrer.',
  category: 'Design',
  date: '28 Déc 2023',
  readTime: '7 min',
  image:
  'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80'
},
{
  id: 5,
  title: 'SEO en 2024 : ce qui change vraiment',
  excerpt:
  'Les algorithmes évoluent constamment. Découvrez les nouvelles pratiques SEO à adopter cette année.',
  category: 'Marketing',
  date: '20 Déc 2023',
  readTime: '5 min',
  image:
  'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80'
},
{
  id: 6,
  title: 'TypeScript : le guide du débutant',
  excerpt:
  "Pourquoi TypeScript est devenu incontournable et comment commencer à l'utiliser dans vos projets.",
  category: 'Développement',
  date: '15 Déc 2023',
  readTime: '10 min',
  image:
  'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80'
},
{
  id: 7,
  title: 'Impression vinyle vs DTF : quel procédé choisir ?',
  excerpt:
  "Comparatif détaillé des techniques d'impression moderne pour textile et supports rigides. Avantages, coûts et cas d'usage.",
  category: 'Print',
  date: '12 Jan 2024',
  readTime: '6 min',
  image:
  'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80'
},
{
  id: 8,
  title: "Créer une identité visuelle percutante pour l'impression",
  excerpt:
  "Les règles d'or du design print : gestion des couleurs CMJN, résolution, fonds perdus et préparation des fichiers pour l'imprimeur.",
  category: 'Print',
  date: '8 Jan 2024',
  readTime: '7 min',
  image:
  'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80'
},
{
  id: 9,
  title: 'Flocage textile : techniques et applications',
  excerpt:
  'Du t-shirt personnalisé au polo corporate, découvrez les différentes méthodes de flocage et leurs spécificités techniques.',
  category: 'Print',
  date: '2 Jan 2024',
  readTime: '5 min',
  image:
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80'
},
{
  id: 10,
  title: "Supports publicitaires : de l'affiche au kakemono",
  excerpt:
  'Guide complet des supports print pour vos campagnes : formats standards, matériaux, finitions et conseils de conception pour un impact maximal.',
  category: 'Print',
  date: '28 Déc 2023',
  readTime: '8 min',
  image:
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
}];

const categories = ['Tous', 'Design', 'Développement', 'Marketing', 'Print'];
export function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const filteredPosts = blogPosts.filter((post) => {
    if (activeFilter === 'Tous') return true;
    return post.category === activeFilter;
  });
  return (
    <div className="min-h-screen bg-white">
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
              Écrits
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Blog
            </h1>
            <p className="text-slate-500 max-w-xl text-lg">
              Réflexions, tutoriels et insights sur le design, le développement
              et le marketing digital.
            </p>
          </div>
          <div className="flex-shrink-0 flex flex-col items-start lg:items-end gap-2">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
              <span className="text-sm font-medium text-[#1D4ED8]">
                6 articles publiés
              </span>
            </div>
            <p className="text-sm text-slate-400">Design · Dev · Marketing</p>
          </div>
        </motion.div>

        {/* Category Tabs */}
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

        {/* Featured Post */}
        <motion.article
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
            delay: 0.2
          }}
          className="mb-12 bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-shadow cursor-pointer group">

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="aspect-[4/3] lg:aspect-auto relative overflow-hidden">
              <img
                src={filteredPosts[0]?.image}
                alt={filteredPosts[0]?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-xs font-medium text-[#1D4ED8]">
                  {filteredPosts[0]?.category}
                </span>
                <span className="flex items-center gap-1 text-sm text-slate-400">
                  <CalendarIcon size={14} />
                  {filteredPosts[0]?.date}
                </span>
                <span className="flex items-center gap-1 text-sm text-slate-400">
                  <ClockIcon size={14} />
                  {filteredPosts[0]?.readTime}
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4 group-hover:text-[#1D4ED8] transition-colors">
                {filteredPosts[0]?.title}
              </h2>
              <p className="text-slate-500 mb-6 leading-relaxed">
                {filteredPosts[0]?.excerpt}
              </p>
              <div className="flex items-center gap-2 text-[#1D4ED8] font-medium group-hover:gap-3 transition-all">
                Lire l'article <ArrowRightIcon size={18} />
              </div>
            </div>
          </div>
        </motion.article>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post, index) =>
          <motion.article
            key={post.id}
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
              delay: 0.3 + index * 0.1
            }}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group">

              <div className="aspect-[16/10] relative overflow-hidden">
                <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-xs font-medium text-slate-700">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <CalendarIcon size={14} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <ClockIcon size={14} />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#1D4ED8] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </div>);

}