"use client";
import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Instagram, Linkedin, Mail } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const word = "HABLEMOS.";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 1400);
  };

  return (
    <section
      id="contact"
      className="relative bg-surreal-navy text-white py-32 md:py-44 overflow-hidden grain-overlay"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[80vw] h-[40vw] bg-surreal-orange/10 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <p className="font-mono text-[10px] tracking-[0.5em] uppercase text-surreal-orange mb-6 text-center">
          · Conversemos ·
        </p>

        <h2
          aria-label={word}
          className="font-poppins font-black tracking-tighter text-surreal-orange text-center leading-[0.85]"
          style={{ fontSize: "clamp(4rem, 16vw, 18rem)" }}
        >
          {word.split("").map((letter, i) => (
            <motion.span
              key={i}
              whileHover={{ y: -20, color: "#ffffff" }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="inline-block cursor-pointer"
              data-cursor-expand
              aria-hidden
            >
              {letter}
            </motion.span>
          ))}
        </h2>

        <p className="mt-8 text-center text-lg md:text-xl text-surreal-beige/85 max-w-2xl mx-auto italic font-light">
          Si llegaste hasta aquí, ya tenemos algo en común. Cuéntanos qué tienes
          en mente — respondemos en menos de 24 horas.
        </p>

        <div className="mt-20 grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Info lateral */}
          <aside className="md:col-span-4 space-y-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-2">
                Email
              </p>
              <a
                href="mailto:asaavedra@gexus.pro"
                className="text-2xl md:text-3xl font-light text-white hover:text-surreal-orange transition-colors break-all"
              >
                asaavedra@gexus.pro
              </a>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-2">
                WhatsApp
              </p>
              <a
                href="https://wa.me/51980958122"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl md:text-3xl font-light text-white hover:text-surreal-orange transition-colors"
              >
                +51 980 958 122
              </a>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-2">
                Estudio
              </p>
              <p className="text-base md:text-lg text-surreal-beige/85">
                Av. Paseo de la República 1936
                <br />
                Lince, Lima — Perú
                <br />
                <span className="text-surreal-beige/60 text-sm">
                  Trabajando con marcas en todo el mundo
                </span>
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-3">
                Síguenos
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, href: "#", label: "Instagram" },
                  { Icon: Linkedin, href: "#", label: "LinkedIn" },
                  { Icon: Mail, href: "mailto:asaavedra@gexus.pro", label: "Email" },
                ].map(({ Icon, href, label }, i) => (
                  <a
                    key={i}
                    href={href}
                    aria-label={label}
                    className="w-12 h-12 rounded-full border border-surreal-beige/20 flex items-center justify-center hover:border-surreal-orange hover:text-surreal-orange hover:-translate-y-1 transition-all duration-400"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-surreal-beige/10">
              <p className="font-mono text-[10px] tracking-[0.4em] uppercase text-surreal-orange mb-2">
                Disponibilidad
              </p>
              <p className="flex items-center gap-2 text-sm text-surreal-beige/80">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Aceptando proyectos Q3 — Q4 2026
              </p>
            </div>
          </aside>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-8 space-y-2"
          >
            {[
              { name: "name", label: "Nombre", type: "text" },
              { name: "email", label: "Email", type: "email" },
            ].map((field) => (
              <FloatingField
                key={field.name}
                {...field}
                value={form[field.name as keyof typeof form]}
                onChange={(v) =>
                  setForm((p) => ({ ...p, [field.name]: v }))
                }
              />
            ))}
            <FloatingField
              name="message"
              label="¿Qué necesitas?"
              type="textarea"
              value={form.message}
              onChange={(v) => setForm((p) => ({ ...p, message: v }))}
            />

            <div className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <MagneticButton>
                <button
                  type="submit"
                  disabled={status !== "idle"}
                  className="relative inline-flex items-center gap-3 rounded-full bg-surreal-orange px-10 py-5 text-white font-bold tracking-[0.2em] text-xs uppercase overflow-hidden hover:bg-white hover:text-surreal-orange transition-colors duration-500 disabled:opacity-90 min-w-[230px] justify-center"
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
                        Enviar Mensaje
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
                            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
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

              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-surreal-beige/50 max-w-xs">
                Al enviar, aceptas que nos pongamos en contacto para conocer
                mejor tu proyecto.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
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
            : "top-7 text-sm text-surreal-beige/50"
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
          rows={4}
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
          required
        />
      )}
    </div>
  );
}
