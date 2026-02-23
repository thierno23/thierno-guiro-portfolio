import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPinIcon, GithubIcon, LinkedinIcon, MailIcon } from 'lucide-react';
// Instagram SVG icon
function InstagramIcon({ size = 16 }: {size?: number;}) {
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
// Behance SVG icon
function BehanceIcon({ size = 16 }: {size?: number;}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.726-3h3.543c-.073-1.255-.564-2.01-1.757-2.01-1.117 0-1.676.73-1.786 2.01zM7.33 7.339c1.488 0 2.457.74 2.457 2.208 0 1.047-.52 1.745-1.352 2.054 1.132.295 1.81 1.101 1.81 2.401 0 1.96-1.489 2.998-3.705 2.998H1V7.339h6.33zm-.73 3.925c.826 0 1.348-.395 1.348-1.149 0-.745-.522-1.124-1.348-1.124H3.5v2.273h3.1zm.21 4.028c.93 0 1.498-.44 1.498-1.298 0-.826-.568-1.267-1.498-1.267H3.5v2.565h3.31z" />
    </svg>);

}
const sections = [
{
  label: 'Introduction',
  id: 'section-intro'
},
{
  label: 'Expérience',
  id: 'section-experience'
},
{
  label: 'Formation',
  id: 'section-formation'
},
{
  label: 'Compétences',
  id: 'section-competences'
},
{
  label: 'Certifications',
  id: 'section-certifications'
},
{
  label: 'Langues',
  id: 'section-langues'
}];

const workExperience = [
{
  company: 'INENI',
  role: 'Digital Marketing Manager & UX/Graphic Designer',
  period: "Septembre 2024 — Aujourd'hui",
  type: 'Temps plein',
  description: [
  'Définition et déploiement de la stratégie marketing digitale',
  'Conception et développement de plateformes web et applications internes',
  "Création d'identités visuelles, systèmes UI et supports marketing",
  'Refonte du site corporate (UX, SEO, performance)',
  'Production de contenus multimédias pour les campagnes'],

  tags: ['Stratégie Digitale', 'UI/UX', 'Branding', 'SEO'],
  color: 'bg-blue-500',
  lightColor: 'bg-blue-50',
  textColor: 'text-blue-600'
},
{
  company: 'Foundever',
  role: 'Digital Referent — Compte Orange',
  period: 'Novembre 2022 — Août 2024',
  type: 'Temps plein',
  description: [
  'Gestion de la plateforme digitale Orange et supervision des opérations',
  'Traitement de cas complexes et contrôle qualité',
  "Coordination et accompagnement de l'équipe digitale"],

  tags: ['Gestion de plateforme', 'Qualité', 'Coordination'],
  color: 'bg-violet-500',
  lightColor: 'bg-violet-50',
  textColor: 'text-violet-600'
},
{
  company: 'Orange Sonatel',
  role: 'Social Media Manager & Graphic Designer',
  period: 'Août 2022 — Octobre 2022',
  type: 'Mission',
  description: [
  "Gestion de l'e-réputation via Talkwalker",
  'Audits digitaux et reporting de performance',
  "Contribution aux campagnes d'influence et productions multimédias"],

  tags: ['Social Media', 'Talkwalker', 'Graphic Design'],
  color: 'bg-orange-500',
  lightColor: 'bg-orange-50',
  textColor: 'text-orange-600'
},
{
  company: 'Orange Sonatel',
  role: 'Développeur Web & Mobile / UI/UX Designer',
  period: 'Avril 2021 — Avril 2022',
  type: 'Stage / Mission',
  description: [
  'Conception des maquettes UI pour Orange Media Store',
  'Participation à la migration Symfony et développement de landing pages',
  'Contribution à la plateforme CDI avec Angular & Symfony'],

  tags: ['Figma', 'Angular', 'Symfony', 'UI Design'],
  color: 'bg-orange-500',
  lightColor: 'bg-orange-50',
  textColor: 'text-orange-600'
},
{
  company: 'Auxilium',
  role: 'Formateur Adobe Illustrator & Photoshop',
  period: 'Janvier 2021 — Avril 2021',
  type: 'Freelance',
  description: [
  'Formation certifiante en ligne',
  'Création de supports pédagogiques et suivi des apprenants'],

  tags: ['Formation', 'Illustrator', 'Photoshop', 'E-learning'],
  color: 'bg-teal-500',
  lightColor: 'bg-teal-50',
  textColor: 'text-teal-600'
},
{
  company: '3S Group',
  role: 'Graphic Designer',
  period: 'Mai 2020 — Mars 2021',
  type: 'Temps plein',
  description: [
  'Création de supports print et digitaux',
  'Gestion de projets graphiques de la conception à la production'],

  tags: ['Print', 'Design Graphique', 'Production'],
  color: 'bg-slate-500',
  lightColor: 'bg-slate-100',
  textColor: 'text-slate-600'
}];

const education = [
{
  school: 'ESP — École Supérieure Polytechnique 221',
  degree: 'Licence en Design Digital',
  period: '',
  description:
  'Formation en design numérique, interfaces et expériences utilisateur'
},
{
  school: 'FASEG — Faculté des Sciences Économiques et de Gestion',
  degree: 'Licence en Économie',
  period: '',
  description: 'Fondamentaux en économie, gestion et analyse de données'
},
{
  school: 'HEMI',
  degree: 'Diplôme Développement Web & Mobile',
  period: '',
  description: 'Développement front-end, back-end et applications mobiles'
},
{
  school: 'Sonatel Academy',
  degree: 'Certification Web & Mobile',
  period: '',
  description: 'Programme intensif de développement web et mobile'
},
{
  school: 'Lycée Mame Cheikh Mbaye',
  degree: 'BAC Scientifique Série S2',
  period: '',
  description:
  'Baccalauréat scientifique avec spécialisation en sciences physiques et mathématiques'
}];

const certifications = [
{
  name: 'Professional Certification in Web & Mobile Development',
  issuer: 'Sonatel Academy (2021)',
  icon: '🎓'
},
{
  name: 'SoloLearn Certificates: HTML, CSS3 & Bootstrap, JavaScript, Responsive Web Design',
  issuer: 'SoloLearn (2021)',
  icon: '📱'
},
{
  name: 'SoloLearn Certificate: Generative AI in Practice',
  issuer: 'SoloLearn (2024)',
  icon: '🤖'
},
{
  name: 'Certificate of Appreciation',
  issuer: 'Sonatel Digital (2022)',
  icon: '🏆'
},
{
  name: 'ServiceNow Fundamentals Micro-Certification',
  issuer: 'ServiceNow (2025)',
  icon: '🏅'
}];

const technicalSkills = [
{
  category: 'Design',
  skills: [
  'Figma',
  'Adobe XD',
  'Illustrator',
  'Photoshop',
  'After Effects',
  'Premiere Pro']

},
{
  category: 'Développement',
  skills: [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'PHP',
  'MySQL',
  'Angular',
  'Symfony']

},
{
  category: 'Marketing',
  skills: [
  'SEO',
  'Social Media',
  'Analytics',
  'Content Strategy',
  'Talkwalker']

},
{
  category: 'Gestion de projet',
  skills: [
  'Agile',
  "Coordination d'équipe",
  'Assurance qualité',
  'Notion',
  'Jira']

}];

const languages = [
{
  name: 'Français',
  level: 'Natif',
  percent: 100
},
{
  name: 'Anglais',
  level: 'Professionnel',
  percent: 75
}];

export function AboutPage() {
  const [activeSection, setActiveSection] = useState('section-intro');
  useEffect(() => {
    const sectionIds = sections.map((s) => s.id);
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-30% 0px -60% 0px',
          threshold: 0
        }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32 space-y-6">
              {/* Photo */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                transition={{
                  duration: 0.5
                }}
                className="flex justify-center lg:justify-start">

                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden shadow-xl border-4 border-white ring-2 ring-slate-100">
                  <img
                    src="/guiro.png"
                    alt="Amadou Guiro"
                    className="w-full h-full object-cover object-top" />

                </div>
              </motion.div>

              {/* Location */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-slate-500">
                <MapPinIcon size={16} className="text-red-500" />
                <span className="text-sm">Dakar, Sénégal</span>
              </div>

              {/* Section Nav */}
              <nav className="hidden lg:block space-y-1">
                {sections.map((section) =>
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeSection === section.id ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>

                    <span className="flex items-center gap-2">
                      <span
                      className={`w-1.5 h-1.5 rounded-full ${activeSection === section.id ? 'bg-[#1D4ED8]' : 'bg-slate-300'}`} />

                      {section.label}
                    </span>
                  </button>
                )}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9">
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
                duration: 0.5
              }}
              className="space-y-16">

              {/* Introduction */}
              <header id="section-intro">
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-2">
                  Thierno Amadou GUIRO
                </h1>
                <p className="text-2xl text-slate-400 mb-6">
                  Digital Lead & UI/UX Designer
                </p>

                {/* Social Links */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <a
                    href="https://github.com/thierno23"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all">

                    <GithubIcon size={16} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/thiernoguiro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all">

                    <LinkedinIcon size={16} /> LinkedIn
                  </a>
                  <a
                    href="mailto:thiernoamadouguiro@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all">

                    <MailIcon size={16} /> Email
                  </a>
                  <a
                    href="https://www.instagram.com/thiernoamadouguiro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all">

                    <InstagramIcon size={16} /> Instagram
                  </a>
                  <a
                    href="https://www.behance.net/thiernoamadouguiro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-all">

                    <BehanceIcon size={16} /> Behance
                  </a>
                </div>

                {/* Bio */}
                <div className="space-y-4">
                  <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">
                    Professionnel du digital avec plus de 5 ans d'expérience à
                    l'intersection du design UI/UX, développement web & mobile,
                    design graphique et marketing digital. Je conçois des
                    expériences digitales à forte valeur ajoutée, transforme des
                    idées en interfaces intuitives et accompagne les
                    organisations dans leur transformation digitale.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">
                    J'allie créativité, expertise technique et vision marketing
                    afin de concevoir des solutions performantes, centrées
                    utilisateur, tout en transmettant mes connaissances à
                    travers la formation certifiante.
                  </p>
                </div>

                {/* What I do */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                  'Design UI/UX & Product Experience',
                  'Développement Web & Mobile',
                  'Stratégie Marketing Digital',
                  'Identité visuelle & Brand Design',
                  'SEO & optimisation des performances',
                  'Création de contenu & production multimédia',
                  'Formation & e-learning certifiant'].
                  map((item) =>
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-slate-600 text-sm">

                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8] flex-shrink-0" />
                      {item}
                    </div>
                  )}
                </div>
              </header>

              {/* Work Experience */}
              <section id="section-experience">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">
                  Expérience Professionnelle
                </h2>
                <div className="relative">
                  {/* Vertical timeline line */}
                  <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200 hidden sm:block" />
                  <div className="space-y-6">
                    {workExperience.map((job, index) =>
                    <motion.div
                      key={`${job.company}-${index}`}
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
                        delay: index * 0.08
                      }}
                      className="relative sm:pl-16">

                        {/* Timeline dot */}
                        <div
                        className={`hidden sm:flex absolute left-0 top-6 w-12 h-12 rounded-full ${job.lightColor} border-4 border-white shadow-sm items-center justify-center`}>

                          <div
                          className={`w-3 h-3 rounded-full ${job.color}`} />

                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md hover:border-slate-300 transition-all duration-200">
                          {/* Header row */}
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                            <div className="flex items-start gap-3">
                              <div
                              className={`sm:hidden mt-1 w-3 h-3 rounded-full ${job.color} flex-shrink-0`} />

                              <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <h3 className="text-xl font-bold text-slate-900">
                                    {job.company}
                                  </h3>
                                  <span
                                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${job.lightColor} ${job.textColor}`}>

                                    {job.type}
                                  </span>
                                </div>
                                <p className={`font-semibold ${job.textColor}`}>
                                  {job.role}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm text-slate-400 whitespace-nowrap sm:mt-1">
                              <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2">

                                <rect
                                x="3"
                                y="4"
                                width="18"
                                height="18"
                                rx="2" />

                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                              </svg>
                              {job.period}
                            </div>
                          </div>

                          {/* Bullet points */}
                          <ul className="space-y-2 mb-4">
                            {job.description.map((item, i) =>
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-slate-600 text-sm">

                                <span
                              className={`w-1.5 h-1.5 rounded-full ${job.color} mt-1.5 flex-shrink-0`} />

                                {item}
                              </li>
                          )}
                          </ul>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                            {job.tags.map((tag) =>
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-500">

                                {tag}
                              </span>
                          )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </section>

              {/* Education */}
              <section id="section-formation">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">
                  Formation
                </h2>
                <div className="space-y-4">
                  {education.map((edu, index) =>
                  <motion.div
                    key={edu.school + index}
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
                      delay: index * 0.1
                    }}
                    className="bg-white rounded-xl border border-slate-200 p-6">

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            {edu.school}
                          </h3>
                          <p className="text-[#1D4ED8] font-medium">
                            {edu.degree}
                          </p>
                          <p className="text-slate-500 text-sm mt-1">
                            {edu.description}
                          </p>
                        </div>
                        {edu.period &&
                      <span className="text-sm text-slate-400 whitespace-nowrap">
                            {edu.period}
                          </span>
                      }
                      </div>
                    </motion.div>
                  )}
                </div>
              </section>

              {/* Technical Skills */}
              <section id="section-competences">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">
                  Compétences & Outils
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {technicalSkills.map((category, index) =>
                  <motion.div
                    key={category.category}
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
                      delay: index * 0.1
                    }}
                    className="bg-white rounded-xl border border-slate-200 p-6">

                      <h3 className="text-lg font-bold text-slate-900 mb-4">
                        {category.category}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) =>
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-full bg-slate-100 text-sm text-slate-600 hover:bg-blue-50 hover:text-[#1D4ED8] transition-colors">

                            {skill}
                          </span>
                      )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </section>

              {/* Certifications */}
              <section id="section-certifications">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">
                  Certifications
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {certifications.map((cert, index) =>
                  <motion.div
                    key={cert.name}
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
                      delay: index * 0.1
                    }}
                    className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4">

                      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-2xl flex-shrink-0">
                        {cert.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm leading-snug">
                          {cert.name}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {cert.issuer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </section>

              {/* Languages */}
              <section id="section-langues">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">
                  Langues
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {languages.map((lang, index) =>
                  <motion.div
                    key={lang.name}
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
                      delay: index * 0.1
                    }}
                    className="bg-white rounded-xl border border-slate-200 p-5">

                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-slate-900">
                          {lang.name}
                        </span>
                        <span className="text-sm text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          {lang.level}
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                        initial={{
                          width: 0
                        }}
                        whileInView={{
                          width: `${lang.percent}%`
                        }}
                        viewport={{
                          once: true
                        }}
                        transition={{
                          duration: 0.8,
                          delay: index * 0.1 + 0.2,
                          ease: 'easeOut'
                        }}
                        className="h-full bg-[#1D4ED8] rounded-full" />

                      </div>
                    </motion.div>
                  )}
                </div>
              </section>
            </motion.div>
          </main>
        </div>
      </div>
    </div>);

}