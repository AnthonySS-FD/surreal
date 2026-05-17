"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
} from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const word = "HABLEMOS.";

const BUDGETS = ["< $2K", "$2K — $5K", "$5K — $10K", "$10K+", "No tengo idea"];
const SERVICES = [
  "Identidad de Marca",
  "Diseño Editorial",
  "Estrategia Creativa",
  "Contenido Visual",
  "Algo más",
];

const FAQS = [
  {
    q: "¿Cuánto demora un proyecto?",
    a: "Una identidad completa toma 6–10 semanas. Editorial 4–8. Estrategia 3–5. Si tienes un deadline ajustado, díganoslo — a veces aceleramos.",
  },
  {
    q: "¿Trabajan con marcas fuera de Perú?",
    a: "Sí. La mitad de nuestros clientes están en otros países. Todo nuestro proceso es remoto-first.",
  },
  {
    q: "¿Hacen un solo logo o todo el sistema?",
    a: "Hacemos sistemas. Un logo aislado es un trabajo sin contexto — preferimos no hacerlos por separado.",
  },
  {
    q: "¿Aceptan revisiones infinitas?",
    a: "No. Cobramos por resultado, no por horas de pulido. Definimos rondas claras en el contrato — y rara vez se necesita más de 2.",
  },
];

export default function ContactoPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budget: BUDGETS[2],
    service: SERVICES[0],
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setForm({
        name: "",
        email: "",
        company: "",
        budget: BUDGETS[2],
        service: SERVICES[0],
        message: "",
      });
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <main className="relative min-h-screen bg-surreal-navy text-white pt-32 md:pt-40 pb-32 overflow-hidden grain-overlay">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.08, 0.16, 0.08] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[90vw] h-[40vw] bg-surreal-orange blur-3xl rounded-full"
        />
        <p className="absolute bottom-0 left-0 right-0 font-poppins font-black text-[22vw] leading-[0.85] tracking-tighter text-white/[0.025] whitespace-nowrap text-center select-none">
          CONTACTO
        </p>
      </div>

      <div className="relative max-w-[1500px] mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="mb-8 font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/60">
          <Link
            href="/"
            className="hover:text-surreal-orange transition-colors"
          >
            Inicio
          </Link>
          <span className="mx-2 text-surreal-orange">/</span>
          <span className="text-surreal-orange">Contacto</span>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-6 text-center">
            · Conversemos en serio ·
          </p>

          <h1
            aria-label={word}
            className="font-poppins font-black tracking-tighter text-surreal-orange text-center leading-[0.82]"
            style={{ fontSize: "clamp(4.5rem, 17vw, 19rem)" }}
          >
            {word.split("").map((letter, i) => (
              <motion.span
                key={i}
                whileHover={{ y: -25, color: "#ffffff", rotate: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="inline-block cursor-pointer"
                data-cursor-expand
                aria-hidden
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <p className="mt-10 text-center text-lg md:text-2xl text-surreal-beige max-w-3xl mx-auto italic font-light leading-snug">
            Cuéntanos qué tienes en mente — sin importar si es una marca,
            un manifiesto, o una idea que aún no sabes cómo explicar.
          </p>
        </motion.div>

        <div className="mt-20 md:mt-28 grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Sidebar info */}
          <aside className="md:col-span-4 space-y-10">
            <ContactBlock
              icon={<Mail size={20} strokeWidth={1.5} />}
              label="Email"
              value="asaavedra@gexus.pro"
              href="mailto:asaavedra@gexus.pro"
            />
            <ContactBlock
              icon={<MessageCircle size={20} strokeWidth={1.5} />}
              label="WhatsApp"
              value="+51 980 958 122"
              href="https://wa.me/51980958122"
              accent
            />
            <ContactBlock
              icon={<MapPin size={20} strokeWidth={1.5} />}
              label="Estudio"
              value="Lima, Perú"
              subvalue="Av. Paseo de la República 1936 · Lince"
            />
            <ContactBlock
              icon={<Clock size={20} strokeWidth={1.5} />}
              label="Horario"
              value="Lun — Vie · 9:00 a 19:00"
              subvalue="GMT-5 · Respondemos en menos de 24h"
            />

            <div className="pt-8 border-t border-surreal-beige/15">
              <p className="font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange mb-4">
                · Síguenos ·
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, href: "#", label: "Instagram" },
                  { Icon: Linkedin, href: "#", label: "LinkedIn" },
                ].map(({ Icon, href, label }, i) => (
                  <a
                    key={i}
                    href={href}
                    aria-label={label}
                    className="w-12 h-12 rounded-full border border-surreal-beige/20 flex items-center justify-center text-surreal-beige hover:border-surreal-orange hover:text-surreal-orange hover:-translate-y-1 transition-all duration-400"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </a>
                ))}
                <a
                  href="#"
                  aria-label="Behance"
                  className="w-12 h-12 rounded-full border border-surreal-beige/20 flex items-center justify-center text-xs font-bold text-surreal-beige hover:border-surreal-orange hover:text-surreal-orange hover:-translate-y-1 transition-all duration-400"
                >
                  Bē
                </a>
              </div>
            </div>

            <div className="border border-surreal-orange/30 rounded-2xl p-6 bg-surreal-dark/50">
              <p className="flex items-center gap-2 font-mono text-xs tracking-[0.3em] uppercase text-surreal-orange mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Disponibilidad actual
              </p>
              <p className="text-base md:text-lg text-white leading-snug">
                Aceptando <strong>3 proyectos</strong> entre julio y septiembre
                2026.
              </p>
              <p className="mt-2 text-sm text-surreal-beige/80">
                Si tu deadline es antes, escríbenos igual — a veces hacemos
                espacio.
              </p>
            </div>
          </aside>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-8 bg-surreal-dark/40 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
          >
            <p className="font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange mb-3">
              · Brief inicial ·
            </p>
            <h2 className="font-poppins font-black text-3xl md:text-4xl mb-10 leading-tight">
              Cuéntanos lo importante.
            </h2>

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-2">
              <FloatingField
                name="name"
                label="Nombre"
                type="text"
                value={form.name}
                onChange={(v) => setForm((p) => ({ ...p, name: v }))}
              />
              <FloatingField
                name="email"
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm((p) => ({ ...p, email: v }))}
              />
              <FloatingField
                name="company"
                label="Empresa o marca"
                type="text"
                value={form.company}
                onChange={(v) => setForm((p) => ({ ...p, company: v }))}
              />
              <div className="relative pt-7 pb-3">
                <label className="absolute top-0 left-0 font-mono text-[10px] tracking-[0.2em] uppercase text-surreal-orange">
                  Presupuesto estimado
                </label>
                <select
                  value={form.budget}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, budget: e.target.value }))
                  }
                  className="block w-full bg-transparent border-b-2 border-surreal-beige/25 focus:border-surreal-orange text-base md:text-lg font-light text-surreal-beige outline-none transition-colors duration-300 cursor-pointer appearance-none pr-6"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M6 8L0 0h12z' fill='%23ff4e0e'/></svg>\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 4px center",
                  }}
                >
                  {BUDGETS.map((b) => (
                    <option key={b} value={b} className="bg-surreal-navy">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-surreal-orange mb-4">
                ¿Qué necesitas?
              </label>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setForm((p) => ({ ...p, service: s }))}
                    data-cursor-expand
                    className={`font-mono text-xs tracking-[0.2em] uppercase rounded-full px-4 py-2.5 border transition-all duration-400 ${
                      form.service === s
                        ? "bg-surreal-orange border-surreal-orange text-white"
                        : "border-white/15 text-surreal-beige hover:border-surreal-orange"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <FloatingField
                name="message"
                label="Cuéntanos más — qué problema quieres resolver, qué te inspira, qué te frustra"
                type="textarea"
                value={form.message}
                onChange={(v) => setForm((p) => ({ ...p, message: v }))}
              />
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-white/10">
              <MagneticButton>
                <button
                  type="submit"
                  disabled={status !== "idle"}
                  className="relative inline-flex items-center gap-3 rounded-full bg-surreal-orange px-10 py-5 text-white font-bold tracking-[0.2em] text-xs uppercase overflow-hidden hover:bg-white hover:text-surreal-orange transition-colors duration-500 disabled:opacity-90 min-w-[240px] justify-center"
                  data-cursor-expand
                >
                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-3"
                      >
                        Enviar Brief
                        <span className="text-base">→</span>
                      </motion.span>
                    )}
                    {status === "loading" && (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1.5"
                      >
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-current"
                            animate={{
                              scale: [1, 1.6, 1],
                              opacity: [1, 0.4, 1],
                            }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              delay: i * 0.15,
                            }}
                          />
                        ))}
                      </motion.span>
                    )}
                    {status === "success" && (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check size={16} strokeWidth={2.5} />
                        ¡Enviado!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </MagneticButton>

              <p className="font-mono text-xs tracking-[0.3em] uppercase text-surreal-beige/60 max-w-xs">
                Respondemos en menos de 24h hábiles.
              </p>
            </div>
          </form>
        </div>

        {/* FAQ */}
        <section className="mt-32 md:mt-44">
          <div className="text-center mb-16">
            <p className="font-mono text-xs md:text-sm tracking-[0.5em] uppercase text-surreal-orange mb-5">
              · Preguntas frecuentes ·
            </p>
            <h2 className="font-poppins font-black text-4xl md:text-7xl tracking-tight">
              Antes de escribir,
              <br />
              <span className="italic font-light text-surreal-beige">
                quizá esto ayude.
              </span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function ContactBlock({
  icon,
  label,
  value,
  subvalue,
  href,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subvalue?: string;
  href?: string;
  accent?: boolean;
}) {
  const inner = (
    <>
      <div className="flex items-center gap-3 mb-2">
        <span
          className={`w-9 h-9 rounded-full flex items-center justify-center ${
            accent
              ? "bg-surreal-orange text-white"
              : "border border-surreal-beige/20 text-surreal-orange"
          }`}
        >
          {icon}
        </span>
        <p className="font-mono text-xs tracking-[0.4em] uppercase text-surreal-orange">
          {label}
        </p>
      </div>
      <p className="text-xl md:text-2xl font-light text-white leading-snug">
        {value}
      </p>
      {subvalue && (
        <p className="mt-1 text-sm text-surreal-beige/70">{subvalue}</p>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="block group"
      >
        <div className="group-hover:[&_p.text-xl]:text-surreal-orange transition-colors">
          {inner}
        </div>
      </a>
    );
  }
  return <div>{inner}</div>;
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border border-white/10 rounded-2xl overflow-hidden bg-surreal-dark/40 hover:border-surreal-orange/40 transition-colors"
    >
      <button
        onClick={() => setOpen((s) => !s)}
        data-cursor-expand
        className="w-full flex items-center justify-between text-left px-6 md:px-8 py-5 md:py-6 gap-6"
      >
        <span className="font-poppins font-bold text-lg md:text-xl text-white">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-10 h-10 rounded-full border border-surreal-orange flex items-center justify-center text-surreal-orange text-2xl leading-none"
          aria-hidden
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="px-6 md:px-8 pb-6 md:pb-7 text-base md:text-lg text-surreal-beige leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FloatingField({
  name,
  label,
  type,
  value,
  onChange,
}: {
  name: string;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const fieldClasses =
    "block w-full bg-transparent border-b-2 border-surreal-beige/25 focus:border-surreal-orange text-surreal-beige placeholder-transparent text-base md:text-lg font-light pt-7 pb-3 outline-none transition-colors duration-300";

  return (
    <div className="relative">
      <label
        htmlFor={name}
        className={`absolute left-0 pointer-events-none font-mono uppercase tracking-[0.2em] transition-all duration-300 ${
          active
            ? "top-0 text-[10px] text-surreal-orange"
            : "top-7 text-sm text-surreal-beige/60"
        }`}
      >
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          rows={5}
          className={`${fieldClasses} resize-none`}
          required
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={fieldClasses}
          required={type !== "text" || name === "name"}
        />
      )}
    </div>
  );
}
