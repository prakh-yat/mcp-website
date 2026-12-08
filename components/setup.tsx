import { Code, Tabs } from "./interactive";
import { Mark } from "./ui";
import { aiClient } from "@/lib/data";

type Step = { title: string; text: string; code?: { label: string; value: string } };

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          {s.code && <Code label={s.code.label} value={s.code.value} />}
        </li>
      ))}
    </ol>
  );
}

const CLIENTS = [
  { slug: "claude-desktop", tab: "Claude" },
  { slug: "chatgpt", tab: "ChatGPT" },
  { slug: "claude-code", tab: "Claude Code" },
  { slug: "cursor", tab: "Cursor" }
];

/** Setup for one tool in each main AI client, as click tabs. */
export function SetupTabs({ first }: { first?: Step }) {
  const items = CLIENTS.map(({ slug, tab }) => {
    const c = aiClient(slug);
    if (!c) return null;
    const steps = [...(first ? [first] : [c.steps[0]]), ...c.steps.slice(1)];
    return {
      id: slug,
      tab: (
        <>
          <Mark src={c.logo} size={26} /> {tab}
        </>
      ),
      panel: <Steps steps={steps} />
    };
  }).filter(Boolean) as { id: string; tab: React.ReactNode; panel: React.ReactNode }[];
  return (
    <div className="panel">
      <Tabs items={items} label="Choose your AI client" />
    </div>
  );
}
