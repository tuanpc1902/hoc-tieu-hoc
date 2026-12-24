/** Recorded clip when there is one, otherwise the device voice. Rejects if neither can play. */
export async function say(text: string, lang: "vi" | "en", audio?: string): Promise<void> {
  if (audio) return new Audio(`/media/${audio}`).play();
  if (typeof window === "undefined" || !window.speechSynthesis) {
    throw new Error("No speech synthesis");
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === "en" ? "en-US" : "vi-VN";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}
