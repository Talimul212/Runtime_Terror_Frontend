"use client";

import { useT } from "@/lib/i18n/client";
import {
  AcademicCapIcon,
  ArrowPathIcon,
  ArrowRightIcon,
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  BriefcaseIcon,
  LanguageIcon,
  PaperAirplaneIcon,
  RocketLaunchIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { askCareerBot, errorMessage } from "@/lib/api";
import type { BotAnswer } from "@/lib/types";
import { useAppSelector } from "@/store";
import BotFace from "./BotFace";

interface Message {
  from: "user" | "bot";
  text: string;
  links?: BotAnswer["links"];
}

const STARTERS = [
  {
    question: "Which jobs fit me best?",
    icon: BriefcaseIcon,
    look: "bg-brand-soft text-brand-strong",
  },
  {
    question: "What should I learn next?",
    icon: AcademicCapIcon,
    look: "bg-leaf-soft text-leaf",
  },
  {
    question: "How can I get an internship?",
    icon: RocketLaunchIcon,
    look: "bg-sun-soft text-[#7a4f00]",
  },
  {
    question: "আমার জন্য কোন কাজ ভালো?",
    icon: LanguageIcon,
    look: "bg-violet-soft text-violet",
  },
];
// The backend accepts 12 messages. An odd number starts with a question of the user.
const REMEMBERED = 11;

const Chat = () => {
  const t = useT();
  const name = useAppSelector(
    (state) => state.auth.user?.fullName.split(" ")[0],
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [next, setNext] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState("");
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({
      top: list.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, waiting, error]);

  const ask = async (question: string) => {
    const asked: Message[] = [...messages, { from: "user", text: question }];
    setMessages(asked);
    setText("");
    setError("");
    setWaiting(true);
    try {
      const answer = await askCareerBot(
        asked.slice(-REMEMBERED).map(({ from, text: said }) => ({
          from,
          text: said.slice(0, 2000),
        })),
      );
      setMessages([
        ...asked,
        { from: "bot", text: answer.reply, links: answer.links },
      ]);
      setNext(answer.next);
    } catch (reason) {
      // Take the question back, so the user can send it again.
      setMessages(messages);
      setText(question);
      setError(errorMessage(reason));
    }
    setWaiting(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim() && !waiting) void ask(text.trim());
  };

  return (
    <>
      <div
        ref={list}
        aria-live="polite"
        className="flex-1 space-y-4 overflow-y-auto bg-canvas p-4"
      >
        {messages.length === 0 && (
          <div className="animate-pop pt-2 text-center">
            <BotFace className="mx-auto size-20" />
            <p className="mt-3 font-display text-2xl font-extrabold">
              {t("Hi {name}!", { name: name ?? "" })}
            </p>
            <p className="mx-auto mt-1 mb-5 max-w-72 text-muted">
              {t(
                "I know your skills, your matches and your roadmap. Ask me anything, also in Bangla.",
              )}
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-left">
              {STARTERS.map(({ question, icon: Icon, look }) => (
                <button
                  key={question}
                  onClick={() => void ask(t(question))}
                  className={`flex min-h-28 flex-col justify-between gap-3 rounded-2xl p-3.5 text-left leading-snug font-bold transition hover:-translate-y-0.5 hover:shadow-card ${look}`}
                >
                  <Icon className="size-6" aria-hidden />
                  {t(question)}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map(({ from, text: said, links = [] }, index) =>
          from === "user" ? (
            <p
              key={index}
              className="ml-auto w-fit max-w-[85%] animate-pop rounded-3xl rounded-br-md bg-brand px-4 py-3 wrap-anywhere whitespace-pre-line text-white"
            >
              {said}
            </p>
          ) : (
            <div key={index} className="flex animate-pop gap-2.5">
              <BotFace className="size-9" />
              <div className="min-w-0 flex-1 space-y-2">
                <p className="w-fit rounded-3xl rounded-tl-md bg-surface px-4 py-3 shadow-card wrap-anywhere whitespace-pre-line">
                  {said}
                </p>
                {links.map(({ title, note, path }) => (
                  <Link
                    key={path}
                    href={path}
                    className="group flex items-center gap-3 rounded-2xl border-2 border-transparent bg-surface px-3.5 py-3 shadow-card transition hover:border-brand"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block leading-snug font-bold">
                        {title}
                      </span>
                      <span className="text-sm text-muted">{note}</span>
                    </span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun text-night transition-transform group-hover:translate-x-0.5">
                      <ArrowRightIcon className="size-4" aria-hidden />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ),
        )}
        {waiting ? (
          <div className="flex items-center gap-2.5">
            <BotFace className="size-9" />
            <p className="flex w-fit gap-1.5 rounded-3xl rounded-tl-md bg-surface p-4 shadow-card">
              <span className="sr-only">{t("CareerBot is writing")}</span>
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  aria-hidden
                  style={{ animationDelay: `${dot * 150}ms` }}
                  className="size-2.5 animate-bounce rounded-full bg-brand"
                />
              ))}
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2 pl-11.5 empty:hidden">
            {next.map((question) => (
              <button
                key={question}
                onClick={() => void ask(t(question))}
                className="min-h-10 rounded-2xl border-2 border-brand/30 bg-surface px-3.5 py-1.5 text-left text-sm font-bold text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
              >
                {t(question)}
              </button>
            ))}
          </div>
        )}
        {error && (
          <p
            role="alert"
            className="rounded-xl bg-coral-soft p-3 text-sm font-bold text-coral"
          >
            {t(error)}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-line bg-surface p-3"
      >
        <div className="flex gap-1.5 rounded-2xl border-2 border-line p-1 transition-colors focus-within:border-brand">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={1000}
            aria-label={t("Your question")}
            placeholder={t("Ask about your career")}
            autoFocus
            className="min-h-11 min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-muted"
          />
          <button
            type="submit"
            disabled={waiting || !text.trim()}
            aria-label={t("Send")}
            className="btn btn-sun size-11 shrink-0 px-0"
          >
            <PaperAirplaneIcon className="size-5" />
          </button>
        </div>
        <p className="mt-2 px-1 text-xs text-muted">
          {t(
            "AI suggestions, not a promise of a job. Your question and profile facts go to Google Gemini.",
          )}
        </p>
      </form>
    </>
  );
};

const GuestInvite = () => {
  const t = useT();
  return (
    <div className="flex flex-1 flex-col justify-center overflow-y-auto bg-linear-to-b from-brand-deep to-night p-7 text-white">
      <BotFace className="mb-5 size-24" />
      <p className="font-display text-2xl leading-tight font-extrabold">
        {t("Which job fits you? What should you learn next?")}
      </p>
      <p className="mt-3 mb-6 text-white/85">
        {t(
          "CareerBot answers with your own skills and matches, in English or Bangla. For that you need a free account.",
        )}
      </p>
      <Link href="/register" className="btn btn-sun">
        {t("Create a free account")}
      </Link>
      <Link href="/login" className="btn btn-quiet mt-2.5">
        {t("Log in")}
      </Link>
    </div>
  );
};

/** The chat button and window. It is in the root layout, so the chat stays open between pages. */
const CareerBot = () => {
  const t = useT();
  const pathname = usePathname();
  const { user, ready } = useAppSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  /** A new number starts an empty chat */
  const [round, setRound] = useState(0);
  const iconButton =
    "grid size-11 place-items-center rounded-xl transition-colors hover:bg-white/15";
  if (!ready || /^\/(login|register|admin)(\/|$)/.test(pathname)) return null;

  return (
    <div
      className="print:hidden"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="group fixed right-4 bottom-4 z-40 flex h-16 items-center gap-2.5 rounded-full border-2 border-white bg-brand-deep px-2.5 font-bold text-white shadow-lift transition-colors hover:bg-brand sm:pr-5"
        >
          <BotFace className="size-11 transition-transform group-hover:-rotate-6 group-hover:scale-110" />
          <span className="max-sm:sr-only">{t("Ask CareerBot")}</span>
        </button>
      )}
      {/* Closed means hidden, not removed: the conversation stays */}
      <section
        role="dialog"
        aria-label={t("CareerBot")}
        className={`fixed inset-x-2 bottom-2 z-60 flex-col overflow-hidden rounded-3xl bg-surface shadow-lift transition-[width,height] duration-300 sm:inset-x-auto sm:right-4 sm:bottom-4 ${
          wide
            ? "h-[calc(100dvh-1rem)] sm:h-[calc(100dvh-2rem)] sm:w-[min(44rem,calc(100vw-2rem))]"
            : "h-[min(42rem,calc(100dvh-1rem))] sm:w-[26rem]"
        } ${open ? "flex animate-pop" : "hidden"}`}
      >
        <header className="relative isolate flex items-center gap-1 overflow-hidden bg-linear-to-r from-brand-deep to-brand p-3 pl-4 text-white">
          <span
            aria-hidden
            className="absolute right-0 bottom-0 -z-10 size-16 rounded-tl-full bg-leaf-bright/40"
          />
          <BotFace className="mr-2 size-12" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl leading-tight font-extrabold">
              {t("CareerBot")}
            </p>
            <p className="truncate text-sm text-white/90">
              {t("Your AI career guide")}
            </p>
          </div>
          {user && (
            <button
              onClick={() => setRound(round + 1)}
              aria-label={t("Start a new chat")}
              title={t("Start a new chat")}
              className={iconButton}
            >
              <ArrowPathIcon className="size-5" />
            </button>
          )}
          <button
            onClick={() => setWide(!wide)}
            aria-label={t(wide ? "Make smaller" : "Make larger")}
            title={t(wide ? "Make smaller" : "Make larger")}
            className={`${iconButton} max-sm:hidden`}
          >
            {wide ? (
              <ArrowsPointingInIcon className="size-5" />
            ) : (
              <ArrowsPointingOutIcon className="size-5" />
            )}
          </button>
          <button
            onClick={() => setOpen(false)}
            aria-label={t("Close CareerBot")}
            className={iconButton}
          >
            <XMarkIcon className="size-6" />
          </button>
        </header>
        {/* Another user starts with an empty chat */}
        {open || user ? (
          user ? (
            <Chat key={`${user._id}-${round}`} />
          ) : (
            <GuestInvite />
          )
        ) : null}
      </section>
    </div>
  );
};

export default CareerBot;
