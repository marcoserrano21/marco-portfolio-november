"use client";

import Link from "next/link";
import { FormEvent, useEffect, useReducer, useRef, useState } from "react";
import { composerSuggestions, conversation, type Choice, type Message, type NodeId, socialLinks, uiCopy } from "@/content/conversation";
import { getProject, type Project } from "@/content/projects";
import { matchGonQuery, type GonAnswer } from "@/lib/gonMatcher";
import { useTheme } from "@/lib/theme";
import { track } from "@/lib/tracking";
import { ContactForm } from "./ContactForm";
import { SocialIcon } from "./Icons";
import { MusicPlayer } from "./MusicPlayer";
import { ResumeView } from "./ResumeView";

type TranscriptTurn = {
  key: string;
  userPrompt?: string;
  typing?: boolean;
  nodeId?: NodeId;
  messages: Message[];
  choices: Choice[];
  followUps?: Choice[];
  showResume?: boolean;
};

type State = {
  ready: boolean;
  turns: TranscriptTurn[];
  audience: string;
  lastProject?: string;
  lastSeen?: string;
};

const storageKey = "marco-portfolio-v1";

function turnFromNode(id: NodeId, key: string, userPrompt?: string): TranscriptTurn {
  const node = conversation[id];
  return {
    key,
    userPrompt,
    nodeId: id,
    messages: node.messages,
    choices: node.choices,
    followUps: node.followUps,
    showResume: id === "resume",
  };
}

const initial: State = {
  ready: false,
  turns: [turnFromNode("start", "start")],
  audience: "unknown",
};

type Action =
  | { type: "load"; state: Partial<State> }
  | { type: "append"; turn: TranscriptTurn }
  | { type: "resolve"; key: string; answer: GonAnswer };

function reducer(state: State, action: Action): State {
  if (action.type === "load") return { ...state, ...action.state, ready: true };
  if (action.type === "resolve") {
    return {
      ...state,
      turns: state.turns.map((turn) =>
        turn.key === action.key
          ? {
              ...turn,
              typing: false,
              nodeId: action.answer.nodeId,
              messages: action.answer.messages,
              choices: action.answer.choices,
              followUps: action.answer.followUps,
              showResume: action.answer.showResume,
            }
          : turn,
      ),
      lastProject: action.answer.nodeId ? getProject(action.answer.nodeId)?.title ?? state.lastProject : state.lastProject,
      lastSeen: new Date().toISOString(),
    };
  }
  const project = action.turn.nodeId ? getProject(action.turn.nodeId) : undefined;
  return {
    ...state,
    turns: [...state.turns, action.turn].slice(-24),
    lastProject: project?.title ?? state.lastProject,
    lastSeen: new Date().toISOString(),
  };
}

export function Chat({
  onOpenProject,
  onOpenResume,
  desktopFrame = false,
}: {
  onOpenProject?: (slug: Project["slug"]) => void;
  onOpenResume?: () => void;
  desktopFrame?: boolean;
} = {}) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [theme, toggle] = useTheme();
  const [menu, setMenu] = useState(false);
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLElement>(null);
  const latestTurnRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const turnCount = useRef(1);

  useEffect(() => {
    dispatch({ type: "load", state: { turns: [turnFromNode("start", "start")] } });
    track("chat_start");
  }, []);

  useEffect(() => {
    if (!state.ready) return;
    try {
      const existing = JSON.parse(localStorage.getItem(storageKey) || "{}");
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          ...existing,
          v: 1,
          audience: state.audience,
          lastProject: state.lastProject,
          lastSeen: state.lastSeen,
        }),
      );
    } catch {}
  }, [state]);

  useEffect(() => {
    if (!menu) return;
    const dialog = dialogRef.current;
    const focusables = dialog?.querySelectorAll<HTMLElement>(
      'button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false);
        return;
      }
      if (event.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      menuTriggerRef.current?.focus();
    };
  }, [menu]);

  function scrollToLatestTurn() {
    requestAnimationFrame(() => {
      latestTurnRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function pushAnswer(userPrompt: string | undefined, answer: GonAnswer, delay = 0) {
    const id = `turn-${turnCount.current++}`;
    if (answer.triggerTheme) {
      toggle();
      track("theme_changed");
    }
    if (answer.openResumeWindow && onOpenResume) onOpenResume();
    if (delay <= 0) {
      dispatch({
        type: "append",
        turn: {
          key: id,
          userPrompt,
          nodeId: answer.nodeId,
          messages: answer.messages,
          choices: answer.choices,
          followUps: answer.followUps,
          showResume: answer.showResume,
        },
      });
      if (answer.nodeId) history.replaceState(null, "", `#${answer.nodeId}`);
      scrollToLatestTurn();
      return;
    }
    dispatch({
      type: "append",
      turn: { key: id, userPrompt, typing: true, messages: [], choices: [] },
    });
    scrollToLatestTurn();
    window.setTimeout(() => {
      dispatch({ type: "resolve", key: id, answer });
      if (answer.nodeId) history.replaceState(null, "", `#${answer.nodeId}`);
      scrollToLatestTurn();
    }, delay);
  }

  function visit(next: NodeId, userPrompt?: string) {
    if (next === "resume" && onOpenResume) onOpenResume();
    const node = conversation[next];
    pushAnswer(
      userPrompt,
      {
        nodeId: next,
        messages: node.messages,
        choices: node.choices,
        followUps: node.followUps,
        showResume: next === "resume",
        openResumeWindow: next === "resume",
      },
      userPrompt ? 520 : 0,
    );
    track("choice_selected", { node: next });
  }

  function send(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setText("");
    const answer = matchGonQuery(trimmed);
    pushAnswer(trimmed, answer, 680);
    track("choice_selected", { node: answer.nodeId ?? "custom_query" });
  }

  const navLinks: [string, NodeId][] = [
    ["About me", "about"],
    ["Projects", "work"],
    ["Resume", "resume"],
    ["Message me", "contact"],
  ];

  const showSuggestions = !text.trim();

  return (
    <div className={`gon-chat relative flex h-full min-h-0 flex-col overflow-hidden ${desktopFrame ? "" : "mesh"}`}>
      <header className="gon-header flex h-14 shrink-0 items-center justify-between border-b px-4">
        <div className="flex items-center gap-3">
          <span className="gon-avatar" aria-hidden="true">
            G
          </span>
          <div>
            {desktopFrame ? (
              <strong className="block text-sm font-semibold leading-tight">Gon</strong>
            ) : (
              <h1 className="block text-sm font-semibold leading-tight">Marco Serrano · Gon</h1>
            )}
            <span className="text-xs text-[var(--app-muted)]">Online · portfolio answers only</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!desktopFrame && (
            <button
              type="button"
              onClick={() => {
                toggle();
                track("theme_changed");
              }}
              className="gon-ghost-btn"
            >
              {theme === "ios" ? "Dark" : "Light"}
            </button>
          )}
          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => {
              setMenu(true);
              track("everything_opened");
            }}
            className="lime-chip-btn"
          >
            {uiCopy.everything}
          </button>
        </div>
      </header>

      <section
        ref={scrollRef}
        className="chat-scroll chat-column mx-auto flex min-h-0 w-full flex-1 flex-col gap-3 overflow-y-auto px-4 py-5 lg:px-6"
        aria-live="polite"
      >
        {state.turns.map((turn, index) => {
          const isLatest = index === state.turns.length - 1;
          return (
            <div
              key={turn.key}
              ref={isLatest && state.turns.length > 1 ? latestTurnRef : undefined}
              className="chat-turn flex flex-col gap-2"
            >
              {turn.userPrompt ? <p className="bubble outgoing">{turn.userPrompt}</p> : null}
              {turn.typing ? (
                <p className="bubble incoming" aria-label="Gon is typing">
                  <span className="gon-typing" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </p>
              ) : null}
              {turn.messages.map((message, i) => {
                if (message.kind === "text")
                  return (
                    <p key={i} className="bubble incoming">
                      {message.text}
                    </p>
                  );
                if (message.kind === "form") return <ContactForm key={i} onSuccess={() => visit("thanks", "Sent")} />;
                if (message.kind === "link")
                  return (
                    <a
                      key={i}
                      href={message.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bubble incoming inline-flex min-h-11 items-center font-semibold underline"
                    >
                      {message.label}
                    </a>
                  );
                const project = getProject(message.slug)!;
                const caseAction = onOpenProject ? (
                  <button
                    type="button"
                    onClick={() => {
                      track("project_card_opened", { slug: project.slug });
                      onOpenProject(project.slug);
                    }}
                    className="lime-chip-btn flex-1"
                  >
                    Read case study
                  </button>
                ) : (
                  <Link
                    onClick={() => track("project_card_opened", { slug: project.slug })}
                    href={`/work/${project.slug}/`}
                    className="lime-chip-btn flex flex-1 items-center justify-center"
                  >
                    Read case study
                  </Link>
                );
                return (
                  <article key={i} className="chat-project-card my-1 w-full rounded-[20px] p-5">
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--app-muted)]">
                      Project
                    </p>
                    <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
                    <p className="mt-2 text-sm text-[var(--app-muted)]">{project.summary}</p>
                    <p className="mt-2.5 text-xs font-semibold text-[var(--accent-text)]">{project.metric}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {caseAction}
                      {project.href ? (
                        <a href={project.href} target="_blank" rel="noopener noreferrer" className="case-secondary-btn">
                          {project.hrefLabel ?? "View live"}
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
              {turn.showResume && !onOpenResume ? <ResumeView /> : null}
              {isLatest && !turn.typing && turn.choices.length > 0 ? (
                <div className="choice-sheet mt-2 overflow-hidden rounded-[18px] border">
                  {turn.choices.map((choice) => (
                    <button
                      type="button"
                      key={choice.label}
                      onClick={() => visit(choice.next, choice.label)}
                      className="choice-row flex min-h-12 w-full items-center justify-between border-b px-4 text-left text-sm font-medium last:border-b-0"
                    >
                      <span>{choice.label}</span>
                      <span aria-hidden="true">›</span>
                    </button>
                  ))}
                  {turn.followUps?.map((choice) => (
                    <button
                      type="button"
                      key={choice.label}
                      onClick={() => visit(choice.next, choice.label)}
                      className="choice-row flex min-h-12 w-full items-center justify-between border-b px-4 text-left text-sm font-medium text-[var(--app-muted)] last:border-b-0"
                    >
                      <span>{choice.label}</span>
                      <span aria-hidden="true">›</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
        <div id="latest" aria-hidden="true" />
      </section>

      <footer className="composer-dock safe-bottom shrink-0 border-t px-3 py-3">
        <div className="chat-column mx-auto">
          {!desktopFrame && (
            <details className="music-mobile">
              <summary>On rotation</summary>
              <MusicPlayer />
            </details>
          )}
          {showSuggestions && (
            <div className="suggest-row flex gap-2 overflow-x-auto pb-1" aria-label={uiCopy.suggestionsLabel}>
              {composerSuggestions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="suggest-chip"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setText("");
                    visit(item.next, item.label);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={send} className="composer-bar flex gap-2 rounded-[22px] border p-1.5">
            <label className="sr-only" htmlFor="composer">
              {uiCopy.composerPlaceholder}
            </label>
            <input
              id="composer"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={uiCopy.composerPlaceholder}
              className="min-h-11 min-w-0 flex-1 rounded-full border-0 bg-transparent px-3.5 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="lime-chip-btn disabled:cursor-not-allowed disabled:opacity-45"
            >
              {uiCopy.send}
            </button>
          </form>
        </div>
      </footer>

      {menu && (
        <div className="everything-scrim absolute inset-0 z-50 flex items-end bg-black/50" onClick={() => setMenu(false)}>
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={uiCopy.menuTitle}
            onClick={(e) => e.stopPropagation()}
            className="everything-sheet safe-bottom w-full"
          >
            <div className="everything-grabber" aria-hidden="true" />
            <div className="mb-4 flex items-center justify-between px-1">
              <h2 className="text-xl font-bold tracking-tight">{uiCopy.menuTitle}</h2>
              <button
                type="button"
                onClick={() => setMenu(false)}
                className="min-h-11 rounded-full px-4 text-sm font-medium text-[var(--app-muted)]"
              >
                {uiCopy.close}
              </button>
            </div>

            <p className="everything-label">{uiCopy.navHeading}</p>
            <div className="everything-group mb-4">
              {navLinks.map(([label, id]) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => {
                    setMenu(false);
                    visit(id, label);
                  }}
                  className="everything-row"
                >
                  <span>{label}</span>
                  <span aria-hidden="true">›</span>
                </button>
              ))}
            </div>

            <p className="everything-label">{uiCopy.socialsHeading}</p>
            <div className="everything-socials mb-4">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="everything-social"
                  aria-label={link.label}
                >
                  <SocialIcon name={link.id} className="size-5" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <div className="everything-group mb-3">
              <button
                type="button"
                className="everything-row"
                onClick={() => {
                  toggle();
                  track("theme_changed");
                }}
              >
                <span>Appearance</span>
                <span>{theme === "ios" ? "Light" : "Dark"}</span>
              </button>
            </div>
            <p className="px-1 text-xs leading-5 text-[var(--app-muted)]">{uiCopy.privacy}</p>
          </section>
        </div>
      )}
    </div>
  );
}
