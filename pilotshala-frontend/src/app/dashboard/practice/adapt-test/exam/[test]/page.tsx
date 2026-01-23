"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getAdaptTestContent } from "@/lib/adapt-tests";

function DotOption({ dots }: { dots: string[] }) {
  const dotClass = (c: string) => {
    switch (c.toLowerCase()) {
      case "red":
        return "bg-red-500";
      case "blue":
        return "bg-blue-500";
      case "green":
        return "bg-green-500";
      case "yellow":
        return "bg-yellow-400";
      case "purple":
        return "bg-purple-500";
      case "orange":
        return "bg-orange-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      {dots.map((c, i) => (
        <span
          key={`${c}-${i}`}
          className={`inline-block size-5 rounded-full ${dotClass(c)}`}
        />
      ))}
    </span>
  );
}

type RunnerTab =
  | { kind: "overview" }
  | { kind: "session"; session: number }
  | { kind: "example"; session: number }
  | { kind: "start" }
  | { kind: "question"; session: number; question: number };

export default function AdaptTestRunnerPage() {
  const params = useParams<{ test: string }>();
  const content = useMemo(() => getAdaptTestContent(params.test), [params.test]);
  const [tab, setTab] = useState<RunnerTab>({ kind: "overview" });

  if (!content) {
    return (
      <div className="px-12 pt-6">
        <div className="text-[18px] text-black">Invalid test.</div>
        <Button asChild className="mt-4">
          <Link href="/dashboard/practice/adapt-test/exam">Back</Link>
        </Button>
      </div>
    );
  }

  const renderCenter = () => {
    if (tab.kind === "overview") {
      return (
        <div>
          <div className="text-[22px] font-bold text-black">{content.title}</div>
          <div className="mt-6 text-[18px] leading-7 text-black">{content.intro}</div>

          <div className="mt-6 text-[18px] font-semibold text-black">
            {content.measuresTitle}
          </div>
          <ul className="mt-2 list-disc pl-6 text-[18px] leading-7 text-black">
            {content.measures.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      );
    }

    if (tab.kind === "start") {
      return (
        <div className="text-[18px] text-black">
          Start test page (dynamic questions will load here).
        </div>
      );
    }

    if (tab.kind === "question") {
      return (
        <div className="min-h-[520px] flex flex-col">
          <div className="text-[18px] font-semibold text-black">
            Session {tab.session} (Question {tab.question})
          </div>

          <div className="mt-auto flex items-center justify-center gap-10 pb-8">
            <Button
              variant="outline"
              className="h-12 w-[160px] rounded-xl border-black text-black"
            >
              Previous
            </Button>
            <Button className="h-12 w-[160px] rounded-xl bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold">
              NEXT
            </Button>
          </div>
        </div>
      );
    }

    if (tab.kind === "session") {
      const session = content.sessions.find((s) => s.id === tab.session);
      const sessionIds = content.sessions.map((s) => s.id);
      const sessionIndex = sessionIds.indexOf(tab.session);
      const prevSessionId = sessionIndex > 0 ? sessionIds[sessionIndex - 1] : null;
      const nextSessionId =
        sessionIndex >= 0 && sessionIndex < sessionIds.length - 1
          ? sessionIds[sessionIndex + 1]
          : null;

      if (!session) {
        return <div className="text-[18px] text-black">Invalid session.</div>;
      }

      return (
        <div className="text-black min-h-[520px] flex flex-col">
          <div className="text-[18px] font-semibold">{session.label}</div>

          {session.content?.title ? (
            <div className="mt-4 text-[22px] font-bold">{session.content.title}</div>
          ) : null}

          {session.content?.intro ? (
            <div className="mt-4 text-[18px] leading-7">{session.content.intro}</div>
          ) : null}

          {session.content?.sectionTitle ? (
            <div className="mt-6 text-[18px] font-semibold">{session.content.sectionTitle}</div>
          ) : null}

          {session.content?.bullets?.length ? (
            <ul className="mt-2 list-disc pl-6 text-[18px] leading-7">
              {session.content.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 text-[18px]">Session {tab.session} content.</div>
          )}

          <div className="mt-auto flex items-center justify-center gap-10 pb-8">
            <Button
              variant="outline"
              className="h-12 w-[160px] rounded-xl border-black text-black"
              disabled={!prevSessionId}
              onClick={() =>
                prevSessionId ? setTab({ kind: "session", session: prevSessionId }) : null
              }
            >
              Previous
            </Button>
            <Button
              className="h-12 w-[160px] rounded-xl bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold"
              disabled={!nextSessionId}
              onClick={() =>
                nextSessionId ? setTab({ kind: "session", session: nextSessionId }) : null
              }
            >
              NEXT
            </Button>
          </div>
        </div>
      );
    }

    if (tab.kind === "example") {
      const session = content.sessions.find((s) => s.id === tab.session);
      const sessionIds = content.sessions.map((s) => s.id);
      const sessionIndex = sessionIds.indexOf(tab.session);
      const prevSessionId = sessionIndex > 0 ? sessionIds[sessionIndex - 1] : null;
      const nextSessionId =
        sessionIndex >= 0 && sessionIndex < sessionIds.length - 1
          ? sessionIds[sessionIndex + 1]
          : null;

      if (!session) {
        return <div className="text-[18px] text-black">Invalid session.</div>;
      }

      if (!session.example) {
        return <div className="text-[18px] text-black">Example for Session {tab.session}.</div>;
      }

      const ex = session.example;

      return (
        <div className="text-black min-h-[520px] flex flex-col">
          <div className="text-[18px] font-semibold">Example ({session.label})</div>

          <div className="mt-6 text-[18px] leading-7">
            <span className="font-semibold">Question:</span> {ex.question}
          </div>

          <div className="mt-6 text-[18px] leading-7">
            <div className="font-semibold">Options:</div>
            {ex.options.map((opt, idx) => {
              const prefix = String.fromCharCode(65 + idx);
              const isCorrect = idx === ex.correctOptionIndex;
              const key = typeof opt === "string" ? opt : `${opt.kind}-${idx}`;
              return (
                <div key={key} className={isCorrect ? "font-semibold" : undefined}>
                  {prefix}){" "}
                  {typeof opt === "string" ? (
                    opt
                  ) : opt.kind === "dots" ? (
                    <DotOption dots={opt.dots} />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-[18px] leading-7">
            <span className="font-semibold">Correct Answer:</span>{" "}
            {(() => {
              const correct = ex.options[ex.correctOptionIndex];
              return (
                <>
                  {String.fromCharCode(65 + ex.correctOptionIndex)}){" "}
                  {typeof correct === "string" ? (
                    correct
                  ) : correct.kind === "dots" ? (
                    <DotOption dots={correct.dots} />
                  ) : null}
                </>
              );
            })()}
          </div>

          <div className="mt-6 text-[18px] leading-7">
            <div className="font-semibold">Reason:</div>
            {ex.reasonLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-center gap-10 pb-8">
            <Button
              variant="outline"
              className="h-12 w-[160px] rounded-xl border-black text-black"
              disabled={!prevSessionId}
              onClick={() =>
                prevSessionId ? setTab({ kind: "example", session: prevSessionId }) : null
              }
            >
              Previous
            </Button>
            <Button
              className="h-12 w-[160px] rounded-xl bg-[#D83434] hover:bg-[#C12E2E] text-white font-semibold"
              disabled={!nextSessionId}
              onClick={() =>
                nextSessionId ? setTab({ kind: "example", session: nextSessionId }) : null
              }
            >
              NEXT
            </Button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex">
      <aside className="w-[260px] border-r-2 border-black">
        <div className="h-12 bg-[#D83434] text-white flex items-center px-4 text-[18px] font-semibold">
          {content.title}
        </div>

        <div className="bg-white">
          {content.sessions.map((s) => (
            <div key={s.id} className="border-b border-black/60">
              <button
                className="w-full text-left px-4 py-2 text-[18px] font-semibold text-black"
                onClick={() => setTab({ kind: "session", session: s.id })}
              >
                {s.label}
              </button>
              <button
                className="w-full text-left px-4 py-2 text-[18px] text-black"
                onClick={() => setTab({ kind: "example", session: s.id })}
              >
                Example:
              </button>
            </div>
          ))}

          <div className="border-b border-black/60">
            <button
              className="w-full text-left px-4 py-2 text-[18px] font-semibold text-black"
              onClick={() => setTab({ kind: "start" })}
            >
              Start Test
            </button>
          </div>

          <div className="border-b border-black/60">
            <button
              className="w-full text-left px-4 py-2 text-[18px] font-semibold text-black"
              onClick={() => setTab({ kind: "question", session: 1, question: 1 })}
            >
              Session 1 (Question 1)
            </button>
            <button
              className="w-full text-left px-4 py-2 text-[18px] text-black"
              onClick={() => setTab({ kind: "question", session: 1, question: 2 })}
            >
              Question 2
            </button>
          </div>

          <div className="border-b border-black/60">
            <button
              className="w-full text-left px-4 py-2 text-[18px] font-semibold text-black"
              onClick={() => setTab({ kind: "question", session: 2, question: 1 })}
            >
              Session 2 (Question 1)
            </button>
            <button
              className="w-full text-left px-4 py-2 text-[18px] text-black"
              onClick={() => setTab({ kind: "question", session: 2, question: 2 })}
            >
              Question 2
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 px-10 pt-8">{renderCenter()}</div>
    </div>
  );
}
