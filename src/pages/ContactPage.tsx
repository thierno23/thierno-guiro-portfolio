import React, { useState, Component } from 'react';
import { motion } from 'framer-motion';
import {
  PhoneIcon,
  MapPinIcon,
  MailIcon,
  GithubIcon,
  LinkedinIcon,
  SendIcon,
  CheckCircleIcon,
  MessageSquareIcon } from
'lucide-react';
function InstagramIcon({ size = 22 }: {size?: number;}) {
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
function BehanceIcon({ size = 22 }: {size?: number;}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.726-3h3.543c-.073-1.255-.564-2.01-1.757-2.01-1.117 0-1.676.73-1.786 2.01zM7.33 7.339c1.488 0 2.457.74 2.457 2.208 0 1.047-.52 1.745-1.352 2.054 1.132.295 1.81 1.101 1.81 2.401 0 1.96-1.489 2.998-3.705 2.998H1V7.339h6.33zm-.73 3.925c.826 0 1.348-.395 1.348-1.149 0-.745-.522-1.124-1.348-1.124H3.5v2.273h3.1zm.21 4.028c.93 0 1.498-.44 1.498-1.298 0-.826-.568-1.267-1.498-1.267H3.5v2.565h3.31z" />
    </svg>);

}
export function ContactPage() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>(
    'idle'
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    const subject = encodeURIComponent(
      formData.subject ?
      `[Portfolio] ${formData.subject} — ${formData.name}` :
      `[Portfolio] Message de ${formData.name}`
    );
    const body = encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\nSujet: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    setTimeout(() => {
      window.location.href = `mailto:thiernoamadouguiro@gmail.com?subject=${subject}&body=${body}`;
      setFormState('success');
    }, 800);
  };
  const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>

  {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Split Header */}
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
          className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">

          <div>
            <span className="text-sm font-medium text-[#1D4ED8] uppercase tracking-widest mb-3 block">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Travaillons ensemble
            </h1>
            <p className="text-slate-500 max-w-xl text-lg">
              Vous avez un projet en tête ? Discutons-en et trouvons ensemble la
              meilleure solution.
            </p>
          </div>
          <div className="flex-shrink-0 bg-white rounded-2xl border border-slate-200 p-6 flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <MessageSquareIcon size={22} className="text-green-600" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  Disponible
                </span>
              </div>
              <p className="text-sm text-slate-500">Réponse sous 24h</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.1
            }}
            className="lg:col-span-2 space-y-6">

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <PhoneIcon size={22} className="text-[#1D4ED8]" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Téléphone</p>
                    <p className="font-semibold text-slate-900">
                      +221 77 303 38 15
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <MailIcon size={22} className="text-[#1D4ED8]" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-semibold text-slate-900">
                      thiernoamadouguiro@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <MapPinIcon size={22} className="text-[#1D4ED8]" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Localisation</p>
                    <p className="font-semibold text-slate-900">
                      Dakar, Sénégal
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm font-medium text-slate-500 mb-4">
                Retrouvez-moi sur
              </p>
              <div className="flex gap-3 flex-wrap">
                <a
                  href="https://github.com/thierno23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 transition-all"
                  aria-label="GitHub">

                  <GithubIcon size={22} />
                </a>
                <a
                  href="https://www.linkedin.com/in/thiernoguiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 transition-all"
                  aria-label="LinkedIn">

                  <LinkedinIcon size={22} />
                </a>
                <a
                  href="https://www.instagram.com/thiernoamadouguiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 transition-all"
                  aria-label="Instagram">

                  <InstagramIcon size={22} />
                </a>
                <a
                  href="https://www.behance.net/thiernoamadouguiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#1D4ED8] hover:border-[#1D4ED8]/30 transition-all"
                  aria-label="Behance">

                  <BehanceIcon size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="lg:col-span-3">

            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              {formState === 'success' ?
              <div className="text-center py-16">
                  <motion.div
                  initial={{
                    scale: 0
                  }}
                  animate={{
                    scale: 1
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 15
                  }}
                  className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">

                    <CheckCircleIcon size={40} className="text-green-600" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-slate-500 mb-8">
                    Merci de m'avoir contacté. Je vous répondrai dans les plus
                    brefs délais.
                  </p>
                  <button
                  onClick={() => {
                    setFormState('idle');
                    setFormData({
                      name: '',
                      email: '',
                      subject: '',
                      message: ''
                    });
                  }}
                  className="text-[#1D4ED8] font-medium hover:underline">

                    Envoyer un autre message
                  </button>
                </div> :

              <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                      htmlFor="name"
                      className="block text-sm font-medium text-slate-700 mb-2">

                        Nom complet
                      </label>
                      <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 outline-none transition-all"
                      placeholder="Votre nom" />

                    </div>
                    <div>
                      <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700 mb-2">

                        Email
                      </label>
                      <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 outline-none transition-all"
                      placeholder="votre@email.com" />

                    </div>
                  </div>

                  <div>
                    <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-slate-700 mb-2">

                      Sujet
                    </label>
                    <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 outline-none transition-all">

                      <option value="">Sélectionnez un sujet</option>
                      <option value="project">Nouveau projet</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="job">Opportunité d'emploi</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700 mb-2">

                      Message
                    </label>
                    <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 outline-none transition-all resize-none"
                    placeholder="Décrivez votre projet ou votre demande..." />

                  </div>

                  <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full py-4 px-6 bg-[#1D4ED8] text-white font-medium rounded-xl hover:bg-[#1E40AF] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-200/50">

                    {formState === 'submitting' ?
                  <>
                        <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24">

                          <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none" />

                          <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />

                        </svg>
                        Envoi en cours...
                      </> :

                  <>
                        Envoyer le message <SendIcon size={18} />
                      </>
                  }
                  </button>
                </form>
              }
            </div>
          </motion.div>
        </div>
      </div>
    </div>);

}