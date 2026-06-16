import { useState } from "react";
import { generatePersonality } from "../lib/personalityEngine";

type Props = {
  tokenId: number;
  isDark: boolean;
};

export default function PunkChat({ tokenId, isDark }: Props) {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<
  { role: "user" | "punk"; text: string }[]
>([]);
  const [loading, setLoading] = useState(false);

  const personality = generatePersonality(tokenId);

  async function askPunk(customMessage?: string) {
  const finalMessage = customMessage || message;

  if (!finalMessage.trim()) return;

  setLoading(true);
  setChat((prev) => [...prev, { role: "user", text: finalMessage }]);
  setMessage(finalMessage);

  try {
    const res = await fetch("http://localhost:3001/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: finalMessage,
        tokenId,
        personality,
      }),
    });

    const data = await res.json();
    setChat((prev) => [
  ...prev,
  { role: "punk", text: data.reply || "No reply." },
]);
  } catch {
    setChat((prev) => [
  ...prev,
  { role: "punk", text: "AI server connection failed." },
]);
  } finally {
    setLoading(false);
  }
}

  return (
    <section
      className={`mt-6 border p-6 font-mono ${
        isDark
          ? "border-[#303030] bg-[#171717] text-[#dfdfdc]"
          : "border-[#bcbcb8] bg-[#e8e8e5] text-[#424242]"
      }`}
    >
      <div className="mb-4 text-xs uppercase tracking-[0.35em] opacity-70">
        // Chat With Your Punk
      </div>

      <h2 className="text-3xl font-black uppercase tracking-[0.12em]">
        Normie AI Agent
      </h2>
<div className="mt-5 mb-4 flex flex-wrap gap-2">
  {[
    "Daily Mission",
    "NFT Advice",
    "Motivation",
    "Roast Me",
  ].map((text) => (
    <button
      key={text}
      onClick={() => {
  if (text === "Daily Mission") askPunk("What should I do today?");
  if (text === "NFT Advice") askPunk("Give me NFT advice");
  if (text === "Motivation") askPunk("Give me motivation");
  if (text === "Roast Me") askPunk("Roast me");
}}
      className={`border px-4 py-2 text-xs uppercase tracking-[0.18em] ${
        isDark
          ? "border-[#444] text-[#ddd] hover:bg-[#1d1d1d]"
          : "border-[#aaa] text-[#444] hover:bg-[#dededa]"
      }`}
    >
      {text}
    </button>
  ))}
</div>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask your Normie Punk something..."
        className={`mt-5 min-h-[120px] w-full border p-4 outline-none ${
          isDark
            ? "border-[#303030] bg-[#111] text-white"
            : "border-[#c6c6c0] bg-[#eeeeeb] text-black"
        }`}
      />

      <div className="flex flex-wrap gap-3">
  <button
    onClick={() => askPunk()}
    disabled={loading}
    className="mt-4 border px-5 py-3 text-xs uppercase tracking-[0.22em]"
  >
    {loading ? "Thinking..." : "Ask Punk"}
  </button>

  <button
    onClick={() => setChat([])}
    className={`mt-4 border px-5 py-3 text-xs uppercase tracking-[0.22em] ${
      isDark
        ? "border-[#444] text-[#ddd] hover:bg-[#1d1d1d]"
        : "border-[#aaa] text-[#444] hover:bg-[#dededa]"
    }`}
  >
    Clear Chat
  </button>
</div>

      {chat.length > 0 && (
  <div className="mt-6 grid gap-3">
    {chat.map((item, index) => (
      <div
        key={index}
        className={`border p-4 text-sm leading-7 ${
          item.role === "punk"
            ? isDark
              ? "border-[#444] bg-[#111]"
              : "border-[#bbb] bg-[#f1f1ee]"
            : isDark
            ? "border-[#333] bg-[#1d1d1d] opacity-80"
            : "border-[#ccc] bg-[#dededa] opacity-80"
        }`}
      >
        <div className="mb-2 text-xs uppercase tracking-[0.18em] opacity-60">
          {item.role === "punk" ? `Normie #${tokenId}` : "You"}
        </div>
        {item.text}
      </div>
    ))}
  </div>
)}
    </section>
  );
}
