import {
  BellRing,
  Bot,
  Boxes,
  Code2,
  Component,
  Fingerprint,
  HardDrive,
  KeyRound,
  ListChecks,
  Mail,
  MessageSquareCode,
  Network,
  Plug,
  Puzzle,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Waypoints,
  Webhook,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { logoFor } from "@/content/technologies";

/**
 * Drawn marks for the things that have no logo, because nobody owns them.
 *
 * "Prompt Engineering" has no brand behind it the way React does, and a
 * circle with the letters PE in it says nothing. A glyph at least carries the
 * idea, and keeps every tile the same weight as the ones beside it.
 */
const GLYPHS: Record<string, LucideIcon> = {
  "llm integration": Sparkles,
  "ai agents (react)": Bot,
  "rag (qdrant)": Search,
  "prompt engineering": MessageSquareCode,
  "openai / claude / grok apis": Plug,
  "workflow automation": Workflow,
  "chakra ui": Component,
  "rest apis": Webhook,
  "third-party integrations": Puzzle,
  jwt: KeyRound,
  oauth: ShieldCheck,
  microservices: Boxes,
  "system design": Network,

  // Devicon has no mark for these two.
  shopify: ShoppingBag,
  asana: ListChecks,

  // AWS services: what each one does, since they all share one brand mark.
  "aws ec2": Server,
  s3: HardDrive,
  lambda: Zap,
  "api gateway": Waypoints,
  cognito: Fingerprint,
  sns: BellRing,
  ses: Mail,
};

/**
 * The round plate behind a technology name.
 *
 * The plate is light in both themes and the glyph ink is dark, which is the
 * one place on the site that ignores the theme on purpose: brand logos are
 * fixed artwork, and half of them (Next.js, Express, AWS) are drawn in black,
 * so a plate that followed the dark theme would swallow them.
 */
export function TechMark({ name }: { name: string }) {
  const logo = logoFor(name);
  const Glyph = GLYPHS[name.toLowerCase()] ?? Code2;

  return (
    <span className="flex size-16 items-center justify-center rounded-full bg-[#eceef3] ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-1">
      {logo ? (
        <img
          src={logo}
          alt=""
          aria-hidden
          width={32}
          height={32}
          loading="lazy"
          decoding="async"
          className="size-8 object-contain"
        />
      ) : (
        <Glyph aria-hidden className="size-7 text-[#15151c]" strokeWidth={1.4} />
      )}
    </span>
  );
}
