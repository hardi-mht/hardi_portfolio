import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

/**
 * Evidence first.
 *
 * Projects lead because a shipped thing is the only claim on this page that
 * cannot be written by anyone. Services read as scope once you believe the
 * work is real, and Skills read as the stack behind the proof rather than a
 * list to take on faith. About closes the argument — who built it, and the
 * names it was built for — and hands over to Contact.
 *
 * About used to open the page. It was asking a stranger to care who I am
 * before they had any reason to, and it pushed the only hard evidence on
 * the page below three screens of preamble.
 */
export default function Home() {
  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-on-accent"
      >
        Skip to content
      </a>

      <main>
        <Hero />
        <Projects />
        <Services />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
