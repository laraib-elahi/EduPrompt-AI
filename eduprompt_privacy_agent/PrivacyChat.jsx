import { useState } from "react";

const API = "http://localhost:8000/api/privacy/ask";

export default function PrivacyChat() {
  const [text, setText] = useState("");
  const [turns, setTurns] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send() {
    const question = text.trim();
    if (question.length < 2 || busy) return;
    setBusy(true); setError("");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: turns.slice(-2).map((t) => t.question) }),
      });
      if (!res.ok) throw new Error();
      const answer = await res.json();
      setTurns((all) => [...all, { question, ...answer }]);
      setText("");
    } catch {
      setError("Could not get an answer. Try again.");
    } finally { setBusy(false); }
  }

  return (
    <section className="mx-auto max-w-xl p-4">
      <h2 className="text-xl font-semibold">Ask how your data is used</h2>
      {turns.map((t, i) => (
        <div key={i} className="mt-4">
          <p className="font-medium">{t.question}</p>
          <p>{t.short_answer}</p>
          {t.details && <details><summary>More detail</summary>{t.details}</details>}
          {t.sources.length > 0 && <p className="text-sm opacity-70">From: {t.sources.join(", ")}</p>}
        </div>
      ))}
      {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
      <div className="mt-4 flex gap-2">
        <input className="flex-1 rounded border p-2" aria-label="Your question" maxLength={500}
          value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Who can see my grades?" />
        <button className="rounded bg-blue-700 px-4 text-white disabled:opacity-50"
          onClick={send} disabled={busy}>{busy ? "Asking…" : "Ask"}</button>
      </div>
    </section>
  );
}
