"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n/translate";
import { useLang, useT } from "./Language";

/** Only voices on the device, so the text is never sent to an online speech service. */
function localVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  const voices = speechSynthesis.getVoices().filter((v) => v.localService && v.lang.toLowerCase().startsWith(lang));
  return voices.find((v) => v.lang.toLowerCase().replace("_", "-") === `${lang}-in`) ?? voices[0];
}

export function ListenButton({ text, label }: { text: string; label: string }) {
  const lang = useLang();
  const t = useT();
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const update = () => setVoice(localVoice(lang));
    update();
    speechSynthesis.addEventListener("voiceschanged", update);
    return () => {
      speechSynthesis.removeEventListener("voiceschanged", update);
      speechSynthesis.cancel();
    };
  }, [lang]);

  if (!voice) return null;

  const toggle = () => {
    speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const speech = new SpeechSynthesisUtterance(text);
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.rate = 0.9;
    speech.onend = speech.onerror = () => setSpeaking(false);
    setSpeaking(true);
    speechSynthesis.speak(speech);
  };

  return (
    <button type="button" className="button secondary" onClick={toggle}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        {speaking ? (
          <rect x="5" y="5" width="10" height="10" />
        ) : (
          <path d="M3 7.5v5h3l4 3.5V4L6 7.5zM13 7a4 4 0 0 1 0 6M15.5 4.5a8 8 0 0 1 0 11" />
        )}
      </svg>
      {speaking ? t("Stop") : t("Listen")}
      <span className="visually-hidden"> {label}</span>
    </button>
  );
}
