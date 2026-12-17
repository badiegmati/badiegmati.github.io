import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle, Mail, MessageCircle, Send, Shield, User, Zap } from 'lucide-react'
import { useT } from '../../context/SettingsContext'
import { EASE_EXPO } from '../../lib/easing'
import FormField from './FormField'

export default function ContactForm() {
  const t = useT()
  const [form,   setForm]   = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [result, setResult] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = t('Nom requis');
    if (!form.email.trim())   e.email   = t('Email requis');
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = t('Email invalide');
    if (!form.message.trim()) e.message = t('Message requis');
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('sending');
    try {
      const fd = new FormData();
      fd.append('access_key', '9576e73c-52be-44a8-936a-038a1163937a');
      fd.append('name',       form.name);
      fd.append('email',      form.email);
      fd.append('message',    form.message);
      fd.append('from_name',  'Portfolio Contact');
      fd.append('subject',    'Nouveau message depuis le portfolio');
      const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.success) {
        setStatus('ok');
        setResult(t('Message envoyé avec succès !'));
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => { setStatus(null); setResult(''); }, 5000);
      } else {
        setStatus('error'); setResult(`${t('Erreur :')} ${data.message}`);
      }
    } catch {
      setStatus('error'); setResult(t('Erreur réseau. Réessayez.'));
    }
  };

  const inputCls = `w-full pl-11 pr-4 py-3.5 border rounded-xl text-white
                    placeholder-gray-600 text-sm focus:outline-none
                    transition-all duration-200 backdrop-blur-sm`;

  return (
    <>
            {/* ── RIGHT COL — form ── */}
            <motion.div
              initial={{ opacity: 0, x: 36, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.75, ease: EASE_EXPO }}
              className="lg:col-span-3"
            >
              <div
                className="relative p-8 rounded-2xl border border-white/[0.07] shadow-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(150deg,rgb(var(--s-1)/0.97),rgb(var(--s-2)/0.99))',
                  backdropFilter: 'blur(28px)',
                  boxShadow: '0 40px 120px rgb(var(--sh)/calc(0.6*var(--sk))), inset 0 1px 0 rgb(var(--fg)/calc(.018*var(--fk)))',
                }}
              >
                {/* Top accent — indigo→violet→cyan (identique Skills accentGradient) */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 1.1, ease: EASE_EXPO }}
                  style={{ originX: 0.5 }}
                  className="absolute top-0 left-0 right-0 h-[1.5px] rounded-full
                             bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 opacity-90"
                />

                {/* Corner ambient glow — identique SkillCategory */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none
                              blur-3xl opacity-[0.038] bg-indigo-400"
                  style={{ transform: 'translate(36%,-36%)' }}
                  aria-hidden="true"
                />

                {/* Inner glow top */}
                <div
                  className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 0%,rgba(99,102,241,0.06) 0%,transparent 70%)',
                  }}
                />

                {/* Form header */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="relative flex-shrink-0">
                    <div
                      className="absolute inset-0 rounded-xl blur-md opacity-40
                                 bg-gradient-to-br from-blue-500 to-indigo-600"
                    />
                    <div
                      className="relative p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600
                                 shadow-lg ring-1 ring-white/15"
                    >
                      <MessageCircle className="text-white" size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">
                      {t('Envoyer un message')}
                    </h3>
                    <p className="text-gray-600 text-xs mt-0.5">
                      {t('Réponse dans les plus brefs délais')}
                    </p>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400
                               bg-emerald-500/10 border border-emerald-500/20
                               px-2.5 py-1 rounded-full cursor-default"
                  >
                    <Shield size={11} />
                    {t('Sécurisé')}
                  </motion.div>
                </div>

                <form onSubmit={onSubmit} noValidate className="space-y-5">

                  {/* name + email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField icon={User} label={t('Nom complet')} error={errors.name}>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder={t('Votre nom')}
                        className={inputCls}
                        style={{
                          paddingLeft: '2.75rem',
                          background: 'rgb(var(--fg)/calc(0.04*var(--fk)))',
                          borderColor: errors.name
                            ? 'rgba(248,113,113,0.5)'
                            : 'rgb(var(--fg)/calc(0.08*var(--fk)))',
                        }}
                      />
                    </FormField>
                    <FormField icon={Mail} label="Email" error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder={t('votre@email.com')}
                        className={inputCls}
                        style={{
                          paddingLeft: '2.75rem',
                          background: 'rgb(var(--fg)/calc(0.04*var(--fk)))',
                          borderColor: errors.email
                            ? 'rgba(248,113,113,0.5)'
                            : 'rgb(var(--fg)/calc(0.08*var(--fk)))',
                        }}
                      />
                    </FormField>
                  </div>

                  {/* message */}
                  <FormField icon={MessageCircle} label="Message" error={errors.message}>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder={t('Décrivez votre projet, opportunité ou question…')}
                      rows={6}
                      className={`${inputCls} resize-none`}
                      style={{
                        paddingLeft: '2.75rem',
                        paddingTop: '1rem',
                        background: 'rgb(var(--fg)/calc(0.04*var(--fk)))',
                        borderColor: errors.message
                          ? 'rgba(248,113,113,0.5)'
                          : 'rgb(var(--fg)/calc(0.08*var(--fk)))',
                      }}
                    />
                  </FormField>

                  {/* char count */}
                  <div className="flex justify-end">
                    <span
                      className={`text-xs ${
                        form.message.length > 500 ? 'text-amber-400' : 'text-gray-700'
                      }`}
                    >
                      {form.message.length}/500
                    </span>
                  </div>

                  {/* submit */}
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={status === 'sending' ? {} : { scale: 1.02, y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className={`on-dark w-full py-4 rounded-xl font-bold text-sm tracking-wide
                                flex items-center justify-center gap-3 overflow-hidden
                                relative transition-all duration-300
                                ${status === 'sending'
                                  ? 'cursor-not-allowed'
                                  : 'shadow-xl hover:shadow-indigo-500/30'
                                }`}
                    style={{
                      background: status === 'sending'
                        ? 'rgb(var(--fg)/calc(0.05*var(--fk)))'
                        : 'linear-gradient(135deg,#2563eb,#6366f1,#0891b2)',
                      color: status === 'sending' ? 'rgb(var(--fg)/calc(0.3*var(--fk)))' : 'white',
                      boxShadow: status === 'sending'
                        ? 'none'
                        : '0 20px 60px rgba(99,102,241,0.28)',
                    }}
                  >
                    {/* Shimmer — identique StatCard */}
                    {status !== 'sending' && (
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(90deg,transparent,rgb(var(--fg)/calc(0.10*var(--fk))),transparent)',
                        }}
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          repeatDelay: 1,
                        }}
                      />
                    )}

                    <AnimatePresence mode="wait">
                      {status === 'sending' ? (
                        <motion.div
                          key="spin"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-3 text-gray-400"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-gray-600 border-t-gray-400 rounded-full"
                          />
                          <span>{t('Envoi en cours…')}</span>
                        </motion.div>
                      ) : status === 'ok' ? (
                        <motion.div
                          key="ok"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-green-300"
                        >
                          <CheckCircle size={18} />
                          <span>{t('Message envoyé !')}</span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="send"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Send size={18} />
                          <span>{t('Envoyer le message')}</span>
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            <ArrowRight size={16} />
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </form>

                {/* Result toast */}
                <AnimatePresence>
                  {result && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.35, ease: EASE_EXPO }}
                      className={`mt-5 p-4 rounded-xl flex items-center gap-3 text-sm border
                                  ${status === 'ok'
                                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                                    : 'bg-red-500/10 border-red-500/20 text-red-300'
                                  }`}
                    >
                      {status === 'ok'
                        ? <CheckCircle size={18} className="flex-shrink-0" />
                        : <AlertCircle size={18} className="flex-shrink-0" />
                      }
                      {result}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer note */}
                <div
                  className="mt-6 pt-5 border-t border-white/[0.05] flex items-center gap-2.5
                             text-gray-600 text-xs"
                >
                  <Zap size={13} className="text-yellow-400 flex-shrink-0" />
                  <span>{t('Traitement sous 24h maximum · Données protégées Web3Forms')}</span>
                </div>
              </div>
            </motion.div>
    </>
  )
}
