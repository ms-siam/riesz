// src/components/problems/method-finder.tsx
// ---------------------------------------------------------------
// The METHOD FINDER: the student looks at a problem and answers yes/no
// questions until they reach the method to use.
// The questions come from src/content/problems/topics.ts, so every new
// type added there automatically becomes a new question here.
// ---------------------------------------------------------------

"use client"; // runs in the browser: it reacts to button clicks

import Link from "next/link";
import { useState } from "react";

// One question + the method it leads to (prepared by the topic page)
export type FinderStep = {
  question: string; // the yes/no question
  examples: string[]; // examples that fit this question, already turned into math HTML
  title: string; // name of the method/type
  family: string; // family name, e.g. "Rewrite first"
  why: string; // why the method works (one line)
  example: string; // short worked line, already turned into math HTML
  href: string; // link to the type's section
  ready: boolean; // false = "coming soon"
};

type Props = {
  steps: FinderStep[]; // the questions, in order
  tips: string[]; // short tips shown above the finder
};

export function MethodFinder({ steps, tips }: Props) {
  // Where we are: a question number, or a result
  //   { kind: "question", index }  → asking steps[index].question
  //   { kind: "result", index }    → the answer was "yes" to steps[index]
  //   { kind: "none" }             → "no" to every question
  type State = { kind: "question" | "result"; index: number } | { kind: "none" };
  const [state, setState] = useState<State>({ kind: "question", index: 0 });
  // History of states, so "Back" can go one step back
  const [history, setHistory] = useState<State[]>([]);

  // Move to a new state and remember the old one
  function go(next: State) {
    setHistory((h) => [...h, state]);
    setState(next);
  }
  // Go one step back
  function back() {
    const previous = history[history.length - 1];
    if (!previous) return; // nothing to go back to
    setHistory(history.slice(0, -1));
    setState(previous);
  }
  // Start from the first question again
  function restart() {
    setHistory([]);
    setState({ kind: "question", index: 0 });
  }

  // Shared button look
  const button =
    "rounded-md border border-border bg-background px-3 py-1.5 text-sm hover:border-accent hover:text-accent";

  return (
    <section aria-label="Method finder" className="my-6 font-sans">
      {/* Tips above the finder */}
      <ul className="mb-3 space-y-1 text-sm text-muted">
        {tips.map((tip) => (
          <li key={tip}>· {tip}</li>
        ))}
      </ul>

      {/* The card that changes with each answer. aria-live: screen readers read the new question. */}
      <div aria-live="polite" className="rounded-lg border border-border bg-surface p-3 xs:p-5">
        {/* ---------- A question ---------- */}
        {state.kind === "question" && (
          <>
            <p className="text-xs text-muted">
              Question {state.index + 1} of {steps.length}
            </p>
            <p className="mt-1 font-serif text-lg font-semibold xs:text-xl">{steps[state.index].question}</p>
            {/* Examples as real math, one under another */}
            <p className="mt-3 text-sm text-muted">For example:</p>
            <ul className="mt-1 space-y-2">
              {steps[state.index].examples.map((html) => (
                // overflow-x-auto: a long formula scrolls sideways on small screens
                <li key={html} className="overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: html }} />
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {/* Yes → show the method for this question */}
              <button type="button" className={button} onClick={() => go({ kind: "result", index: state.index })}>
                Yes
              </button>
              {/* No → next question, or "not covered" after the last one */}
              <button
                type="button"
                className={button}
                onClick={() =>
                  go(state.index + 1 < steps.length ? { kind: "question", index: state.index + 1 } : { kind: "none" })
                }
              >
                No
              </button>
              {history.length > 0 && (
                <button type="button" className={button} onClick={back}>
                  Back
                </button>
              )}
            </div>
          </>
        )}

        {/* ---------- A method (the answer was "yes") ---------- */}
        {state.kind === "result" && (
          <>
            {/* Family name, and "coming soon" if not written yet */}
            <p className="text-xs text-muted">
              {steps[state.index].family}
              {!steps[state.index].ready && " · coming soon"}
            </p>
            <p className="mt-1 font-serif text-lg font-semibold xs:text-xl">{steps[state.index].title}</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Why it works</p>
            <p className="mt-1">{steps[state.index].why}</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Example</p>
            {/* The worked line as real math */}
            <div className="mt-1 overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: steps[state.index].example }} />
            <div className="mt-4 flex flex-wrap gap-2">
              {/* Link to the full explanation (only when it is written) */}
              {steps[state.index].ready && (
                <Link href={steps[state.index].href} className={`${button} font-medium text-accent`}>
                  Learn this type →
                </Link>
              )}
              <button type="button" className={button} onClick={back}>
                Back
              </button>
              <button type="button" className={button} onClick={restart}>
                Start again
              </button>
            </div>
          </>
        )}

        {/* ---------- "No" to everything ---------- */}
        {state.kind === "none" && (
          <>
            <p className="font-serif text-lg font-semibold">Not in the map yet</p>
            <p className="mt-2 text-sm text-muted">
              This problem needs a method that hasn&apos;t been added yet. New types are added as the course goes on.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className={button} onClick={back}>
                Back
              </button>
              <button type="button" className={button} onClick={restart}>
                Start again
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
