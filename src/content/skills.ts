/**
 * The tech stack, as tabs rather than as cards.
 *
 * One tab, one flat list of technologies — the section reads as a shelf of
 * marks you recognise, not as eleven boxes of text. The old shape grouped the
 * same items under labels like "Architecture" and "Authentication", which the
 * tile layout has no room for and the tab name already implies.
 *
 * Two rules hold this file together:
 *   - The first tab is what the section shows on arrival.
 *   - No tab goes past eight items, because the grid is eight wide and every
 *     tab is meant to land on a single row.
 */
export type SkillTab = {
  id: string;
  label: string;
  items: string[];
};

export const SKILL_TABS: SkillTab[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
      "Chakra UI",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "REST APIs",
      "Third-party integrations",
      "JWT",
      "OAuth",
    ],
  },
  {
    id: "database",
    label: "Database",
    items: ["MySQL", "MSSQL", "MongoDB"],
  },
  {
    id: "ai",
    label: "AI",
    items: [
      "LLM Integration",
      "AI Agents (ReAct)",
      "RAG (Qdrant)",
      "Prompt Engineering",
      "OpenAI / Claude / Grok APIs",
      "Workflow Automation",
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    items: ["AWS EC2", "S3", "Lambda", "API Gateway", "Cognito", "SNS", "SES"],
  },
  {
    id: "cms",
    label: "CMS/Ecommerce",
    items: ["WordPress", "Shopify"],
  },
  {
    id: "pm",
    label: "Project Management",
    items: ["Jira", "Slack", "Asana", "Trello"],
  },
  {
    id: "practice",
    label: "Practice",
    items: ["Microservices", "System Design"],
  },
];

// A "Tools" group is still sitting out of this list, carried over from the
// card version: Git, Postman, VS Code, DBeaver, Azure DevOps, GitHub Actions.
// It was cut when the section was cards and there were too many of them.
