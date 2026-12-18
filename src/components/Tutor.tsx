"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import lessons from "@/content/lessons.json";
import terms from "@/content/terms.json";
import research from "@/content/research.json";
import type { Lesson, ResearchItem, Term } from "@/content/types";
import { EvidenceBadge } from "./EvidenceBadge";

type Source = {
  title: string;
  href: string;
  kind: string;
  text: string;
  evidence: string;
};

type Message = {
  role: "user" | "tutor";
  text: string;
  sources?: Source[];
  confidence?: string;
  disclaimer?: string;
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "by", "can", "could", "did", "do",
  "for", "from", "had", "has", "have", "how", "i", "if", "in", "is", "it", "its", "me",
  "my", "of", "on", "or", "should", "so", "than", "that", "the", "their", "them", "then",
  "there", "these", "they", "this", "to", "was", "we", "were", "what", "when", "where",
  "which", "who", "why", "will", "with", "would", "you", "your", "about", "explain",
  "please", "tell", "me", "does", "do", "difference", "between",
]);

const EXAMPLES = [
  "What is telomere shortening?",
  "How does CRISPR off-target editing happen?",
  "What is cellular senescence?",
  "How does DNA repair work?",
];

function clean(text: string, limit = 620) {
  const value = text.replace(/\s+/g, " ").trim();
  return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
}

function scoreText(text: string, title: string, query: string, terms: string[]) {
  const haystack = `${title}\n${text}`.toLowerCase();
  const words = haystack.split(/[^a-z0-9]+/);
  let score = 0;
  for (const term of terms) {
    score += words.filter((word) => word === term).length;
    if (title.toLowerCase().includes(term)) score += 2;
  }
  if (query) score += words.filter((word) => word === query).length * 2;
  return score;
}

function retrieve(query: string) {
  const normalized = query.trim().toLowerCase();
  const queryTerms = (normalized.match(/[a-z0-9][a-z0-9-]*/g) ?? []).filter(
    (term) => term.length > 1 && !STOP_WORDS.has(term),
  );

  const lessonHits = (lessons as Lesson[])
    .map((lesson) => {
      const text = `${lesson.simple}\n${lesson.theory.map((section) => section.body).join(" ")}`;
      return { lesson, score: scoreText(text, lesson.title, normalized, queryTerms) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ lesson, score }) => ({
      title: lesson.title,
      href: `/learn/${lesson.slug}/`,
      kind: "Lesson",
      text: clean(lesson.summary),
      evidence: lesson.evidence,
      score,
    }));

  const termHits = (terms as Term[])
    .map((term) => {
      const text = `${term.definition}\n${term.explanation}`;
      return { term, score: scoreText(text, term.term, normalized, queryTerms) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ term, score }) => ({
      title: term.term,
      href: `/encyclopedia/${term.slug}/`,
      kind: "Encyclopedia",
      text: clean(term.definition),
      evidence: term.evidence,
      score,
    }));

  const researchHits = (research as ResearchItem[])
    .map((item) => {
      const text = `${item.summary}\n${item.whatKnown}\n${item.whatUncertain}`;
      return { item, score: scoreText(text, item.title, normalized, queryTerms) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ item, score }) => ({
      title: item.title,
      href: `/research/${item.slug}/`,
      kind: "Research note",
      text: clean(item.summary),
      evidence: item.evidence,
      score,
    }));

  return [...lessonHits, ...termHits, ...researchHits]
    .sort((a, b) => b.score - a.score || b.title.localeCompare(a.title))
    .slice(0, 5)
    .map(({ title, href, kind, text, evidence }) => ({ title, href, kind, text, evidence }));
}

function answerQuery(query: string) {
  const sources = retrieve(query);
  const normalized = query.trim().toLowerCase();
  const medical = /(should i|my (health|body|doctor|treatment)|dosage|dose|prescri|diagnos|medication|drug)/i.test(normalized);

  if (sources.length === 0) {
    return {
      text:
        "I do not have a direct match in the platform's educational content. I do not invent answers outside that content. Try a broader term such as “DNA”, “cell”, “aging”, “CRISPR”, or “telomere”.",
      sources: [] as Source[],
      confidence: "none",
      disclaimer:
        "This is a retrieval fallback, not medical advice. If your question is about your health or a treatment decision, contact a qualified professional.",
    };
  }

  const top = sources.slice(0, 3);
  const confidence = sources.length >= 3 ? "high" : sources.length === 2 ? "medium" : "limited";
  const text =
    "Here is a grounded summary from the platform's educational content, ordered by the strongest matches.\n\n" +
    top
      .map((source, index) => `${index + 1}. ${source.title}: ${source.text}`)
      .join("\n\n") +
    "\n\nThis is a retrieval-grounded summary, not a new analysis or medical advice. Check the linked page for the full context and sources.";

  return {
    text,
    sources,
    confidence,
    disclaimer: medical
      ? "I cannot provide personalized medical advice, diagnosis, dosing, or a treatment recommendation. The educational context below is general information only."
      : "The excerpts may not cover your exact question. Verify the details on the linked page and seek professional advice for health decisions.",
  };
}

export function Tutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "tutor",
      text: "Ask a question about cell biology, DNA/RNA, genetics, CRISPR, stem cells, aging, or research evidence. I will search the platform's educational content and show the sources.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  function send(raw: string) {
    const question = raw.trim();
    if (!question || busy) return;
    setMessages((current) => [...current, { role: "user", text: question }]);
    setInput("");
    setBusy(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const answer = answerQuery(question);
      setMessages((current) => [...current, { role: "tutor", ...answer }]);
      setBusy(false);
      timer.current = null;
    }, 350);
  }

  function clear() {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setBusy(false);
    setInput("");
    setMessages([
      {
        role: "tutor",
        text: "Ask a question about cell biology, DNA/RNA, genetics, CRISPR, stem cells, aging, or research evidence. I will search the platform's educational content and show the sources.",
      },
    ]);
  }

  return (
    <div>
      <form
        className="control"
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
      >
        <span>Ask about biology, genetics, aging, or research evidence</span>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="search"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Try telomere, CRISPR, senescence, DNA repair…"
            className="input"
            aria-label="Ask the biology tutor a question"
          />
          <button type="submit" className="btn btn-primary" disabled={busy || input.trim().length === 0}>
            {busy ? "Searching…" : "Ask tutor"}
          </button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            className="btn btn-ghost"
            onClick={() => send(example)}
            disabled={busy}
          >
            {example}
          </button>
        ))}
        <button type="button" className="btn btn-ghost" onClick={clear}>
          Clear chat
        </button>
      </div>

      <div className="mt-4 grid gap-3" aria-live="polite">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={message.role === "user" ? "quick-answer p-4" : "card p-4"}
          >
            {message.role === "user" ? (
              <p className="text-[#08130f]">{message.text}</p>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-emerald">Tutor</span>
                  {message.confidence && message.confidence !== "none" && (
                    <span className="badge badge-muted">Match strength: {message.confidence}</span>
                  )}
                </div>
                <div className="prose mt-2 whitespace-pre-wrap">{message.text}</div>
                {message.disclaimer && <p className="tiny mt-2 text-[#d3ddd5]">{message.disclaimer}</p>}
                {message.sources && message.sources.length > 0 && (
                  <div className="mt-3 grid gap-2">
                    <p className="tiny uppercase tracking-[0.14em] text-emerald">Sources</p>
                    {message.sources.map((source) => (
                      <Link key={`${source.kind}-${source.title}`} href={source.href} className="rapid border-t border-white/10 pt-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="badge badge-muted">{source.kind}</span>
                          <EvidenceBadge level={source.evidence} />
                        </div>
                        <h3 className="mt-1 text-sm font-semibold text-cyan hover:text-emerald">{source.title}</h3>
                        <p className="text-xs text-[#b9c7c1]">{source.text}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="disclaimer-box mt-4">
        <strong>Not a medical advisor</strong>
        <p className="mt-1 text-sm">
          This tutor searches the site&apos;s own educational content. It returns excerpts and
          links for verification; it does not generate personalized medical advice or claim that
          a therapy is proven.
        </p>
      </div>
    </div>
  );
}