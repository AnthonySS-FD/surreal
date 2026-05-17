import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Works from "@/components/sections/Works";
import Impact from "@/components/sections/Impact";
import Contact from "@/components/sections/Contact";
import StackReveal from "@/components/ui/StackReveal";

/**
 * Card-stacking layout:
 *   - Hero queda como fondo sticky en z:0.
 *   - El resto de las secciones viven en un contenedor z:10 con background
 *     opaco, así cubren naturalmente al Hero al scrollear.
 *   - Cada sección entra con un reveal dramático desde abajo (`StackReveal`),
 *     reforzando la sensación de "card que se monta encima de la anterior".
 *   - Process queda sin StackReveal porque tiene su propio pin horizontal
 *     (la animación de entrada del reveal interferiría con el ScrollTrigger).
 */
export default function Home() {
  return (
    <main className="relative bg-surreal-navy">
      <div className="sticky top-0 z-0">
        <Hero />
      </div>
      <div className="relative z-10">
        <Ticker />
        <StackReveal>
          <Manifesto />
        </StackReveal>
        <StackReveal>
          <Services />
        </StackReveal>
        <Process />
        <StackReveal>
          <Works />
        </StackReveal>
        <StackReveal>
          <Impact />
        </StackReveal>
        <StackReveal>
          <Contact />
        </StackReveal>
      </div>
    </main>
  );
}
