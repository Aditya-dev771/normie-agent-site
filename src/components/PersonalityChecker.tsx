import { generatePersonality } from "../lib/personalityEngine";

type PersonalityCheckerProps = {
  tokenId: number;
  isDark: boolean;
};

export default function PersonalityChecker({
  tokenId,
  isDark,
}: PersonalityCheckerProps) {
  const personality = generatePersonality(tokenId);

  const shareText = `Normie Punk #${tokenId}

${personality.title}
${personality.role}

${personality.motto}

Level: ${personality.level}
Power: ${personality.power}
Intelligence: ${personality.intelligence}
Chaos: ${personality.chaos}
Conviction: ${personality.conviction}
Total Score: ${personality.total}

https://normiepunk.xyz/`;

  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}`;

  function copyResult() {
    navigator.clipboard.writeText(shareText);
  }

  return (
    <section
      className={`border p-6 font-mono ${
        isDark
          ? "border-[#303030] bg-[#171717] text-[#dfdfdc]"
          : "border-[#bcbcb8] bg-[#e8e8e5] text-[#424242]"
      }`}
    >
      <div
        className={`mb-4 text-xs uppercase tracking-[0.35em] ${
          isDark ? "text-[#777]" : "text-[#8f8f8a]"
        }`}
      >
        // Personality Check
      </div>

      <h2 className="text-3xl font-black uppercase tracking-[0.12em]">
        Normie Personality
      </h2>

      <p className="mt-3 text-sm uppercase tracking-[0.2em]">
        Token #{tokenId}
      </p>

      <div
        className={`mt-6 border p-5 ${
          isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
        }`}
      >
        <h3 className="text-2xl font-black uppercase tracking-[0.08em]">
          {personality.title}
        </h3>

        <p className="mt-2 text-sm uppercase tracking-[0.2em]">
          {personality.role}
        </p>

        <p className="mt-5 text-lg leading-8">{personality.motto}</p>

        <div className="mt-5 text-lg font-black uppercase tracking-[0.12em]">
          Level: {personality.level}
        </div>
<div className="mt-2 text-sm uppercase tracking-[0.18em] opacity-80">
  Archetype: {personality.archetype}
</div>

        <div className="mt-6 grid gap-4">
          <StatBar label="Power" value={personality.power} isDark={isDark} />
          <StatBar
            label="Intelligence"
            value={personality.intelligence}
            isDark={isDark}
          />
          <StatBar label="Chaos" value={personality.chaos} isDark={isDark} />
          <StatBar
            label="Conviction"
            value={personality.conviction}
            isDark={isDark}
          />

          <div className="pt-3 text-sm uppercase tracking-[0.18em]">
            Total Score: {personality.total}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={shareUrl}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex border px-5 py-3 text-xs uppercase tracking-[0.22em] ${
              isDark
                ? "border-[#555] text-[#e8e8e3] hover:bg-[#1d1d1d]"
                : "border-[#8f8f8a] text-[#4b4c50] hover:bg-[#d7d7d2]"
            }`}
          >
            Share on X
          </a>

          <button
            onClick={copyResult}
            className={`inline-flex border px-5 py-3 text-xs uppercase tracking-[0.22em] ${
              isDark
                ? "border-[#555] text-[#e8e8e3] hover:bg-[#1d1d1d]"
                : "border-[#8f8f8a] text-[#4b4c50] hover:bg-[#d7d7d2]"
            }`}
          >
            Copy Result
          </button>
        </div>
      </div>
    </section>
  );
}

function StatBar({
  label,
  value,
  isDark,
}: {
  label: string;
  value: number;
  isDark: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs uppercase tracking-[0.18em]">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className={`h-2 w-full ${isDark ? "bg-[#292929]" : "bg-[#d1d1cc]"}`}>
        <div className="h-2 bg-[#4b4c50]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}