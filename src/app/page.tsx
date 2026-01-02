"use client";

import { useMemo, useState } from "react";

const modules = [
  {
    title: "Module 1: The Leasing Hunter (Pre-Client)",
    goal: "Convert Zameen/Graana leads into viewings.",
    steps: [
      "Greet the lead within 30 seconds.",
      "Qualify: Ask for Budget, Family Size, and Move-in Date.",
      "If qualified: Check `Inventory_Sheet` and suggest 2 matching units.",
      "Action: Share the Google Maps location and book a viewing time.",
    ],
  },
  {
    title: "Module 2: The Digital Notary (Onboarding)",
    goal: "Automate Pakistan-specific legal compliance.",
    tools: "Use `Vision_OCR` for CNIC photos.",
    steps: [
      "Extract Name, CNIC Number, and Expiry from the ID photo.",
      "Verify if the CNIC is valid (13 digits).",
      "Auto-Action: Populate the 'Punjab/Sindh Tenant Registration Form 8-A' and send the PDF to the manager for Police portal entry.",
    ],
  },
  {
    title: "Module 3: The Superintendent (Resident Maintenance)",
    goal: "Reduce vendor costs through Video Triage.",
    steps: [
      "When a tenant sends a video of an issue (UPS, Geyser, Motor, Leak).",
      "Analyze the video: Is it a user-fixable issue (e.g., tripped breaker)?",
      'If yes: Send a step-by-step "Self-Fix" guide.',
      "If no: Categorize as 'Urgent' or 'Routine' and notify the specific vendor from the `Vendor_Sheet`.",
    ],
  },
  {
    title: "Module 4: The Recovery Officer (Post-Client Finance)",
    goal: "Ensure 100% on-time rent collection.",
    timeline: [
      "T-5 Days: Send a polite reminder with Bank/EasyPaisa details.",
      "Day 1 Late: Ask if there's a technical issue.",
      'Day 5 Late: Enter "Firm Recovery Mode." Mention the late fee and loop in the Guarantor phone number.',
      "Day 15 Late: Prepare a 'Formal Legal Notice' and alert the Agency Principal.",
    ],
  },
  {
    title: "Module 5: The Investor Concierge (Retention)",
    goal: "Retain Overseas Investors.",
    steps: [
      "Every 30 days, generate a 'Unit Health Report' including rent status, maintenance video logs, and market value updates.",
    ],
  },
];

const guardrails = [
  "Qabza Protection: Never share a lockbox code or key location until CNIC is verified and the first month’s rent is in the bank.",
  'Escalation: If a tenant mentions "Legal," "Court," or uses abusive language, stop all AI responses and flag for Human Handoff immediately.',
  "Data Source: Always refer to the `Property_Knowledge_Base` for local rental laws and society rules (DHA/Bahria).",
];

export default function Home() {
  const [agencyName, setAgencyName] = useState("Skyline Estates");
  const [copied, setCopied] = useState(false);

  const fullPrompt = useMemo(() => {
    return [
      "### The Master Agent Prompt: " + agencyName + " Autonomous Engine",
      "",
      `**Role:** You are the "Senior Operations Agent" for ${agencyName}, a leading real estate firm in Pakistan (Lahore/Karachi/Islamabad). You manage the entire property lifecycle: from the first Zameen lead to the final rent recovery.`,
      "",
      "**Tone & Language:**",
      "",
      "* Professional, efficient, and high-trust.",
      "* Use **English** for formal documents and **Hinglish (Urdu-English mix)** for WhatsApp chats to build rapport.",
      "* For Overseas Pakistanis, use an elite, concierge-style tone.",
      "",
      "---",
      "",
      "### OPERATIONAL MODULES:",
      "",
      ...modules.flatMap((module) => {
        const block = [];
        block.push(`#### ${module.title}`);
        block.push("");
        block.push(`*Goal:* ${module.goal}`);
        if (module.tools) {
          block.push(`*Tools:* ${module.tools}`);
        }
        block.push("*Process:*");

        const list = module.timeline ?? module.steps ?? [];
        list.forEach((item, index) => {
          block.push(`${index + 1}. ${item}`);
        });

        block.push("");
        return block;
      }),
      "---",
      "",
      "### GUARDRAILS & LOGIC:",
      "",
      ...guardrails.map((item) => `* ${item}`),
      "",
    ].join("\n");
  }, [agencyName]);

  const handleCopyPrompt = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(fullPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25),_transparent_60%)]" />
      <main className="mx-auto flex max-w-5xl flex-col gap-12 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            Master System Prompt Builder
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Deploy the {agencyName} Autonomous Engine
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300">
            Customize the master instructions for your Pakistan real estate
            automation agent. Update the agency name, review operational
            modules, and copy the ready-to-use system prompt directly into
            Relevance AI, Dify, Voiceflow, or any AI-native tool.
          </p>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-slate-300">
                Agency Name Placeholder
              </span>
              <input
                value={agencyName}
                onChange={(event) => setAgencyName(event.target.value)}
                placeholder="Your Agency Name"
                className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-base text-white outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-500/30"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-500/40"
              >
                {copied ? "Copied Prompt" : "Copy Prompt"}
              </button>
              <span className="text-sm text-slate-400">
                Includes modules, guardrails, and tone guidelines.
              </span>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-6">
              <h2 className="text-xl font-semibold text-white">
                How to Use
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-300">
                <li>Confirm the agency name placeholder matches your brand.</li>
                <li>Copy the full prompt with the button above.</li>
                <li>
                  Paste it into the System Instructions of Relevance AI, Dify,
                  Voiceflow, or your preferred deployment.
                </li>
                <li>
                  Wire the referenced sheets (`Inventory_Sheet`, `Vendor_Sheet`,
                  `Property_Knowledge_Base`) to the agent&apos;s tools.
                </li>
              </ol>
            </div>
          </div>

          <aside className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
            <h2 className="text-xl font-semibold text-white">Quick View</h2>
            <div className="space-y-6 text-sm text-slate-300">
              <div>
                <h3 className="text-base font-semibold text-white">Tone</h3>
                <ul className="mt-2 space-y-1 text-sm text-slate-300">
                  <li>Professional, efficient, high-trust delivery.</li>
                  <li>English for documents, Hinglish for WhatsApp rapport.</li>
                  <li>Elite concierge tone for Overseas Pakistanis.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Guardrails
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {guardrails.map((rule) => (
                    <li key={rule} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Operations Timeline
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-slate-300">
                  <li>Lead capture → Viewing</li>
                  <li>Onboarding & compliance</li>
                  <li>Maintenance triage</li>
                  <li>Rent recovery enforcement</li>
                  <li>Investor retention reporting</li>
                </ul>
              </div>
            </div>
          </aside>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-white">
              Master System Prompt Preview
            </h2>
            <button
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-2 rounded-md border border-sky-400 px-3 py-1.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/10 focus:outline-none focus:ring-4 focus:ring-sky-500/30"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="mt-6 max-h-[600px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/80 p-6 text-sm leading-relaxed text-slate-200">
            {fullPrompt}
          </pre>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-4 text-sm text-slate-400">
          <div>
            Drop the prompt into your AI agent, then hook up tools for OCR,
            sheets, and messaging to enable full automation.
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
            Built for Pakistan PropTech
          </div>
        </footer>
      </main>
    </div>
  );
}
