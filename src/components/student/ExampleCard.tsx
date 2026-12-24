"use client";

import { useEffect } from "react";
import { Icon } from "@/components/exercise/Icon";
import { say } from "@/components/exercise/speech";
import { Stimulus } from "@/components/exercise/Stimulus";
import type { PublicExercise } from "@/lib/exercise/public";

type Props = {
  text: string;
  stimulus: PublicExercise["stimulus"];
  /** Language of what the stimulus says, when it is not the page's Vietnamese. */
  lang?: "en";
  autoSpeak: boolean;
};

export function ExampleCard({ text, stimulus, lang, autoSpeak }: Props) {
  useEffect(() => {
    if (autoSpeak) say(text, "vi").catch(() => {});
  }, [autoSpeak, text]);

  return (
    <section className="exercise">
      <div className="ask">
        <button
          type="button"
          className="button round"
          aria-label="Nghe hướng dẫn"
          onClick={() => say(text, "vi").catch(() => {})}
        >
          <Icon name="speaker" />
        </button>
        <p>{text}</p>
      </div>
      {stimulus && <Stimulus data={stimulus} lang={lang} onUnavailable={() => {}} />}
    </section>
  );
}
