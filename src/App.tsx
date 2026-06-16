import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import PersonalityChecker from "./components/PersonalityChecker";
import PunkChat from "./components/PunkChat";
import BurnLeaderboard from "./components/BurnLeaderboard";

const REGISTRY_ADDRESS = "0x84880F3502A366845dB21D543B1A831dabe14707";
const NORMIE_PUNK_ADDRESS = "0xDeFf04cC85d9cFE5b4b9DbCE03129491D93f213c";
const OPENSEA_URL = "https://opensea.io/collection/normie-punk-";
const X_URL = "https://x.com/PunkNormie";
const BASE_AGENT_URI =
  "https://nursing-gayal-g8mka.lighthouseweb3.xyz/ipfs/bafybeidqv6h5acy4ynw4i7ea44ip252cphe2rggau4wbddfbfmk4b7jvr4";

const featuredIds = [1, 40, 99, 399, 777, 833, 1000, 1337, 1500, 1800, 2057, 2222];

const fallbackNames = [
  "VOID HEX",
  "GOLD SYNDICATE",
  "ASH ORACLE",
  "RAZOR RIPPER",
  "NEON PHANTOM",
  "VANDAL BREAKER",
  "FANG BREAKER",
  "STATIC SIGNAL",
  "CHROME NOMAD",
  "GLITCH RUNNER",
];

type AgentMetadata = Record<string, any>;

function toGateway(url?: string) {
  if (!url) return "";
  if (url.startsWith("ipfs://")) return `https://ipfs.io/ipfs/${url.replace("ipfs://", "")}`;
  return url;
}

function clampTokenId(value: string | number) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 1;
  return Math.min(2222, Math.max(1, Math.floor(n)));
}

function shortAddress(address: string) {
  if (!address || address.length < 10) return address || "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function getFallbackName(tokenId: number) {
  return fallbackNames[(tokenId - 1) % fallbackNames.length];
}

function readMeta(data: AgentMetadata | null, keys: string[], fallback = "Not set") {
  for (const key of keys) {
    const value = data?.[key];
    if (value !== undefined && value !== null && String(value).trim() !== "") return String(value);
  }

  const attrs = Array.isArray(data?.attributes) ? data?.attributes : [];
  for (const key of keys) {
    const hit = attrs.find(
      (a: any) => String(a?.trait_type || a?.type || "").toLowerCase() === key.toLowerCase()
    );

    if (hit?.value !== undefined && hit?.value !== null && String(hit.value).trim() !== "") {
      return String(hit.value);
    }
  }

  return fallback;
}

function useAgentMetadata(tokenId: number) {
  const [metadata, setMetadata] = useState<AgentMetadata | null>(null);
  const [loading, setLoading] = useState(true);

  const metadataUrl = `${BASE_AGENT_URI}/${tokenId}`;

  useEffect(() => {
    let cancelled = false;

    setMetadata(null);
    setLoading(true);

    async function load() {
      try {
        const res = await fetch(metadataUrl, { cache: "no-store" });
        const data = await res.json();

        if (!cancelled) setMetadata(data);
      } catch {
        if (!cancelled) setMetadata(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [metadataUrl]);

  return { metadata, metadataUrl, loading };
}

function buildAgent(tokenId: number, metadata: AgentMetadata | null, metadataUrl: string) {
  return {
    tokenId,
    agentId: tokenId,
    metadataUrl,
    name: readMeta(metadata, ["name"], getFallbackName(tokenId)).toUpperCase(),
    sourceName: readMeta(
      metadata,
      ["sourceName", "source_name", "Source Name", "source"],
      `Normie Punk #${tokenId}`
    ),
    personality: readMeta(metadata, ["personality", "Personality"], "Underground agent identity"),
    speakingStyle: readMeta(
      metadata,
      ["speakingStyle", "speaking_style", "Speaking Style"],
      "Short, direct, community-native"
    ),
    strength: readMeta(metadata, ["strength", "strengt", "Strength"], "Signal awareness"),
    weakness: readMeta(metadata, ["weakness", "Weakness"], "Trust issues"),
    image: toGateway(metadata?.image || metadata?.image_url || metadata?.animation_url || ""),
  };
}

export default function App() {
const [mode, setMode] = useState<"grid" | "detail" | "chat" | "leaderboard">("grid");
  const [input, setInput] = useState("40");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const tokenId = useMemo(() => clampTokenId(input), [input]);
  const { metadata, metadataUrl, loading } = useAgentMetadata(tokenId);
  const agent = useMemo(() => buildAgent(tokenId, metadata, metadataUrl), [tokenId, metadata, metadataUrl]);
  const isDark = theme === "dark";

  return (
    <main className={isDark ? "min-h-screen bg-[#101010] text-[#dfdfdc]" : "min-h-screen bg-[#e2e2df] text-[#424242]"}>
      <div className="mx-auto max-w-[1440px] px-4 py-5 md:px-8 md:py-8">
        <Header mode={mode} setMode={setMode} theme={theme} setTheme={setTheme} isDark={isDark} />

        <TopLookup input={input} setInput={setInput} isDark={isDark} />

        {mode === "grid" ? (
  <AgentGrid
    isDark={isDark}
    onSelect={(id) => {
      setInput(String(id));
      setMode("detail");
    }}
  />
) : mode === "chat" ? (
  <PunkChat tokenId={tokenId} isDark={isDark} />
) : mode === "leaderboard" ? (
  <BurnLeaderboard isDark={isDark} />
) : (
  <>
    <AgentDetail agent={agent} loading={loading} isDark={isDark} />

    <div className="mt-6">
      <PersonalityChecker tokenId={tokenId} isDark={isDark} />
    </div>
  </>
)}
      </div>

      <SocialDock isDark={isDark} />
    </main>
  );
}

function Header({
  mode,
  setMode,
  theme,
  setTheme,
  isDark,
}: {
  mode: "grid" | "detail" | "chat" | "leaderboard";
setMode: (mode: "grid" | "detail" | "chat" | "leaderboard") => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  isDark: boolean;
}) {
  return (
    <header className={`mb-5 flex flex-col gap-4 border-b pb-5 md:flex-row md:items-center md:justify-between ${isDark ? "border-[#303030]" : "border-[#bcbcb8]"}`}>
      <div>
        <div className={`font-mono text-xs uppercase tracking-[0.55em] ${isDark ? "text-[#777]" : "text-[#8b8b86]"}`}>
          // Normie Punk Lab
        </div>
        <h1 className={`mt-2 font-mono text-2xl font-bold uppercase tracking-[0.18em] ${isDark ? "text-[#e8e8e3]" : "text-[#484848]"}`}>
          Agentic Registry
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setMode("grid")}
          className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] ${
            mode === "grid"
              ? "border-[#505050] bg-[#505050] text-white"
              : isDark
              ? "border-[#414141] text-[#aaa]"
              : "border-[#aaa] text-[#555]"
          }`}
        >
          Agents
        </button>

        <button
          onClick={() => setMode("detail")}

          className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] ${
            mode === "detail"
              ? "border-[#505050] bg-[#505050] text-white"
              : isDark
              ? "border-[#414141] text-[#aaa]"
              : "border-[#aaa] text-[#555]"
          }`}
        >
          Identity
        </button>
<button
  onClick={() => setMode("chat")}
  className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] ${
    mode === "chat"
      ? "border-[#505050] bg-[#505050] text-white"
      : isDark
      ? "border-[#414141] text-[#aaa]"
      : "border-[#aaa] text-[#555]"
  }`}
>
  AI Chat
</button>
<button
  onClick={() => setMode("leaderboard")}
  className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] ${
    mode === "leaderboard"
      ? "border-[#505050] bg-[#505050] text-white"
      : isDark
      ? "border-[#414141] text-[#aaa]"
      : "border-[#aaa] text-[#555]"
  }`}
>
  Leaderboard
</button>
        <a
  href="https://evolve.normiepunk.xyz/"
  target="_blank"
  rel="noreferrer"
  className={`border px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] ${
    isDark
      ? "border-[#414141] text-[#aaa] hover:bg-[#1d1d1d]"
      : "border-[#aaa] text-[#555] hover:bg-[#d8d8d4]"
  }`}
>
  Evolve
</a>
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          aria-label="Toggle theme"
          title="Toggle theme"
          className={`flex h-10 w-10 items-center justify-center border font-mono text-lg transition ${
            isDark ? "border-[#414141] text-[#e8e8e3] hover:bg-[#1d1d1d]" : "border-[#aaa] text-[#555] hover:bg-[#d8d8d4]"
          }`}
        >
          {theme === "light" ? "◐" : "◑"}
        </button>
      </div>
    </header>
  );
}

function TopLookup({
  input,
  setInput,
  isDark,
}: {
  input: string;
  setInput: (value: string) => void;
  isDark: boolean;
}) {
  return (
    <section className={`mb-6 border p-5 md:p-6 ${isDark ? "border-[#303030] bg-[#171717]" : "border-[#bcbcb8] bg-[#e8e8e5]"}`}>
      <label className={`font-mono text-xs uppercase tracking-[0.35em] ${isDark ? "text-[#888]" : "text-[#8f8f8a]"}`}>Lookup</label>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter token ID 1-2222"
        className={`mt-4 h-14 w-full border-b-2 bg-transparent font-mono text-3xl font-bold tracking-[0.08em] outline-none placeholder:text-[#8c8c88] md:text-4xl ${
          isDark ? "border-[#555] text-[#efefea]" : "border-[#777] text-[#4b4c50]"
        }`}
      />
    </section>
  );
}

function AgentGrid({ onSelect, isDark }: { onSelect: (id: number) => void; isDark: boolean }) {
  return (
    <section>
      <div className={`mb-8 grid gap-5 border p-6 md:grid-cols-[1fr_0.7fr] ${isDark ? "border-[#303030] bg-[#171717]" : "border-[#bcbcb8] bg-[#e8e8e5]"}`}>
        <div>
          <div className={`font-mono text-xs uppercase tracking-[0.45em] ${isDark ? "text-[#777]" : "text-[#989892]"}`}>// Agents</div>
          <h2 className={`mt-4 font-mono text-5xl font-black uppercase tracking-[0.12em] md:text-7xl ${isDark ? "text-[#e8e8e3]" : "text-[#4a4a4a]"}`}>
            Bound Agents
          </h2>
          <p className={`mt-5 max-w-2xl font-mono text-lg leading-8 tracking-[0.06em] ${isDark ? "text-[#a8a8a3]" : "text-[#686868]"}`}>
            2,222 identity records sealed to Normie Punk ownership. Select an agent to inspect its metadata, source, personality, speaking style, strength, and weakness.
          </p>
        </div>
        <div className="flex items-end justify-start md:justify-end">
          <div className={`border p-5 font-mono text-sm uppercase tracking-[0.18em] ${isDark ? "border-[#333] bg-[#111] text-[#aaa]" : "border-[#c5c5c0] bg-[#eeeeeb] text-[#666]"}`}>
            Registry
            <br />
            {shortAddress(REGISTRY_ADDRESS)}
            <br />
            <br />
            Network
            <br />
            Base
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {featuredIds.map((id) => (
          <AgentCard key={id} tokenId={id} onSelect={onSelect} isDark={isDark} />
        ))}
      </div>
    </section>
  );
}

function AgentCard({ tokenId, onSelect, isDark }: { tokenId: number; onSelect: (id: number) => void; isDark: boolean }) {
  const { metadata, metadataUrl } = useAgentMetadata(tokenId);
  const agent = useMemo(() => buildAgent(tokenId, metadata, metadataUrl), [tokenId, metadata, metadataUrl]);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      onClick={() => onSelect(tokenId)}
      className={`group border p-4 text-left transition hover:-translate-y-1 hover:shadow-xl ${
        isDark ? "border-[#303030] bg-[#171717] hover:bg-[#202020]" : "border-[#bdbdb8] bg-[#e9e9e6] hover:bg-[#f1f1ee]"
      }`}
    >
      <div className={`aspect-square border p-4 ${isDark ? "border-[#333] bg-[#111]" : "border-[#c8c8c4] bg-[#dededa]"}`}>
        <div className={`flex h-full w-full items-center justify-center ${isDark ? "bg-[#1d1d1d]" : "bg-[#ededeb]"}`}>
          {agent.image && !imageFailed ? (
            <img src={agent.image} alt={agent.name} className="max-h-full max-w-full object-contain grayscale contrast-125" onError={() => setImageFailed(true)} />
          ) : (
            <span className={`font-mono text-xs uppercase tracking-[0.25em] ${isDark ? "text-[#777]" : "text-[#888]"}`}>Agent #{tokenId}</span>
          )}
        </div>
      </div>
      <div className={`mt-4 font-mono text-xs uppercase tracking-[0.3em] ${isDark ? "text-[#777]" : "text-[#999]"}`}>Agent #{tokenId}</div>
      <div className={`mt-2 line-clamp-1 font-mono text-xl font-black uppercase tracking-[0.08em] ${isDark ? "text-[#e8e8e3]" : "text-[#474747]"}`}>{agent.name}</div>
      <div className={`mt-3 line-clamp-2 font-mono text-xs leading-5 tracking-[0.08em] ${isDark ? "text-[#aaa]" : "text-[#707070]"}`}>{agent.personality}</div>
    </button>
  );
}

function AgentDetail({ agent, loading, isDark }: { agent: ReturnType<typeof buildAgent>; loading: boolean; isDark: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);

  const features = [
    ["name", agent.name],
    ["sourceName", agent.sourceName],
    ["personality", agent.personality],
    ["speakingStyle", agent.speakingStyle],
    ["strength", agent.strength],
    ["weakness", agent.weakness],
  ];

  useEffect(() => setImageFailed(false), [agent.tokenId]);

  return (
    <section className={`grid overflow-hidden border shadow-2xl lg:grid-cols-[0.78fr_1.22fr] ${isDark ? "border-[#303030] bg-[#171717]" : "border-[#bcbcb8] bg-[#e8e8e5]"}`}>
      <div className={`relative flex min-h-[560px] items-center justify-center overflow-hidden border-b p-6 lg:border-b-0 lg:border-r md:p-10 ${isDark ? "border-[#303030] bg-[#111]" : "border-[#bcbcb8] bg-[#dededb]"}`}>
        <div className={`absolute h-[34rem] w-[34rem] rounded-full border ${isDark ? "border-[#252525]" : "border-[#c7c7c2]"}`} />
        <div className={`absolute h-[44rem] w-[44rem] rounded-full border border-dashed ${isDark ? "border-[#303030]" : "border-[#b8b8b3]"}`} />
        <div className={`absolute left-6 top-6 font-mono text-xs uppercase tracking-[0.35em] ${isDark ? "text-[#666]" : "text-[#9a9a95]"}`}>// Sealed Visual</div>

        <motion.div
          key={agent.tokenId}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className={`relative z-10 aspect-square w-full max-w-[440px] border-2 p-5 shadow-[0_35px_90px_rgba(0,0,0,0.12)] ${
            isDark ? "border-[#555] bg-[#1b1b1b]" : "border-[#777] bg-[#eeeeeb]"
          }`}
        >
          <div className={`absolute inset-3 border ${isDark ? "border-[#333]" : "border-[#c6c6c1]"}`} />
          <div className={`relative flex h-full w-full items-center justify-center ${isDark ? "bg-[#121212]" : "bg-[#e4e4e0]"}`}>
            {agent.image && !imageFailed ? (
              <img src={agent.image} alt={`Normie Punk Agent ${agent.agentId}`} className="max-h-full max-w-full object-contain grayscale contrast-125" onError={() => setImageFailed(true)} />
            ) : (
              <div className="text-center font-mono text-sm uppercase tracking-[0.3em] text-[#777]">{loading ? "Loading Art" : "Art Unavailable"}</div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="relative flex flex-col justify-center p-7 md:p-12 lg:p-14">
        <div className={`absolute right-6 top-6 border px-4 py-2 font-mono text-xs uppercase tracking-[0.25em] ${isDark ? "border-[#333] text-[#777]" : "border-[#b9b9b4] text-[#8b8b86]"}`}>// Bound</div>
        <div className={`mb-6 font-mono text-xs uppercase tracking-[0.45em] ${isDark ? "text-[#777]" : "text-[#979792]"}`}>Agent Identity</div>

        <motion.div key={agent.tokenId} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <h2 className={`break-words font-mono text-4xl font-black uppercase tracking-[0.1em] md:text-6xl lg:text-7xl ${isDark ? "text-[#ededeb]" : "text-[#4b4c50]"}`}>{agent.name}</h2>

          <div className="mt-9 grid max-w-xl grid-cols-2 gap-8 md:gap-12">
            <IdBlock label="Agent" value={`#${agent.agentId}`} isDark={isDark} />
            <IdBlock label="Normie" value={`#${agent.tokenId}`} isDark={isDark} />
          </div>

          <p className={`mt-8 max-w-3xl font-mono text-xl leading-relaxed tracking-[0.06em] md:text-2xl ${isDark ? "text-[#aaa]" : "text-[#666]"}`}>
            Identity locked to chain. Transfer the NFT, transfer the agent. There is no unbind.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {features.map(([label, value]) => (
              <Feature key={label} label={label} value={value} isDark={isDark} />
            ))}
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            <ContractLine label="Registry" value={shortAddress(REGISTRY_ADDRESS)} isDark={isDark} />
            <ContractLine label="Collection" value={shortAddress(NORMIE_PUNK_ADDRESS)} isDark={isDark} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex items-center justify-center bg-[#4b4c50] px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-white hover:bg-[#2f3033]"
              href={`https://opensea.io/assets/base/${NORMIE_PUNK_ADDRESS}/${agent.tokenId}`}
              target="_blank"
              rel="noreferrer"
            >
              View Punk
            </a>
            <a
              className={`inline-flex items-center justify-center border px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] ${
                isDark ? "border-[#555] bg-transparent text-[#e8e8e3] hover:bg-[#1d1d1d]" : "border-[#8f8f8a] bg-transparent text-[#4b4c50] hover:bg-[#d7d7d2]"
              }`}
              href={agent.metadataUrl}
              target="_blank"
              rel="noreferrer"
            >
              Metadata
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function IdBlock({ label, value, isDark }: { label: string; value: string; isDark: boolean }) {
  return (
    <div>
      <div className={`font-mono text-xs uppercase tracking-[0.38em] ${isDark ? "text-[#777]" : "text-[#979792]"}`}>{label}</div>
      <div className={`mt-3 font-mono text-4xl font-bold tracking-[0.06em] md:text-5xl ${isDark ? "text-[#ededeb]" : "text-[#4b4c50]"}`}>{value}</div>
    </div>
  );
}

function Feature({ label, value, isDark }: { label: string; value: string; isDark: boolean }) {
  return (
    <div className={`border p-4 ${isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"}`}>
      <div className={`mb-2 font-mono text-[11px] uppercase tracking-[0.3em] ${isDark ? "text-[#777]" : "text-[#999]"}`}>{label}</div>
      <div className={`break-words font-mono text-sm leading-6 ${isDark ? "text-[#c9c9c4]" : "text-[#515151]"}`}>{value}</div>
    </div>
  );
}

function ContractLine({ label, value, isDark }: { label: string; value: string; isDark: boolean }) {
  return (
    <div className={`border p-5 font-mono ${isDark ? "border-[#303030] bg-[#111]" : "border-[#c3c3bd] bg-[#eeeeeb]"}`}>
      <div className={`text-xs uppercase tracking-[0.3em] ${isDark ? "text-[#777]" : "text-[#999]"}`}>{label}</div>
      <div className={`mt-3 text-lg font-bold tracking-[0.08em] ${isDark ? "text-[#ededeb]" : "text-[#4b4c50]"}`}>{value}</div>
    </div>
  );
}

function SocialDock({ isDark }: { isDark: boolean }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
      <a
        href={OPENSEA_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="OpenSea collection"
        className={`flex h-12 w-12 items-center justify-center border transition-all duration-200 ${
          isDark ? "border-[#333] bg-[#151515] hover:border-[#f1f1f1] hover:bg-[#1d1d1d]" : "border-[#b5b5af] bg-[#f4f4f1] hover:border-[#111] hover:bg-white"
        }`}
      >
        <OpenSeaIcon isDark={isDark} />
      </a>

      <a
        href={X_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="X profile"
        className={`flex h-12 w-12 items-center justify-center border text-xl font-black transition-all duration-200 ${
          isDark ? "border-[#333] bg-[#151515] text-[#ededeb] hover:bg-[#1d1d1d] hover:border-white" : "border-[#b5b5af] bg-[#f4f4f1] text-[#4b4c50] hover:bg-white hover:border-[#444]"
        }`}
      >
        <span className="-translate-y-px">𝕏</span>
      </a>
    </div>
  );
}

function OpenSeaIcon({ isDark }: { isDark: boolean }) {
  const bg = isDark ? "#f1f1f1" : "#111111";
  const fg = isDark ? "#111111" : "#f1f1f1";

  return (
    <svg viewBox="0 0 225 225" aria-hidden="true" className="h-8 w-8">
      <circle cx="112.5" cy="112.5" r="112.5" fill={bg} />
      <path
        fill={fg}
        d="M74 133h88c-5 28-29 49-58 49-30 0-55-21-61-49h31Zm31-88c18 22 26 46 24 74H62c10-30 25-55 43-74Zm50 33c19 11 31 31 31 54v7l-34 15H85v-18h63c3-21 5-40 7-58Zm-38-29c7 0 13 6 13 13v17c-5-11-11-22-19-32 2-1 4-2 6-2Z"
      />
    </svg>
  );
}