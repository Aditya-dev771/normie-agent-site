import { useEffect, useState } from "react";
import { getBurnLeaderboard } from "../lib/burnLeaderboard";

type Props = {
  isDark: boolean;
};

type LeaderboardRow = {
  tokenId: number;
  burns?: number;
  points?: number;
};

type RecentActivityItem = {
  action: string;
  detail: string;
};

type LeaderboardData = {
  totalBurns: number;
  pointsCreated: number;
  evolvedPunks: number;
  hallOfFame: LeaderboardRow | null;
  mostBurns: LeaderboardRow[];
  mostPoints: LeaderboardRow[];
  recentActivity: RecentActivityItem[];
};

export default function BurnLeaderboard({ isDark }: Props) {
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const result = await getBurnLeaderboard();
        setData(result);
      } catch (error) {
        console.error("Leaderboard error:", error);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    loadLeaderboard();
  }, []);

  if (loading) {
    return (
      <section
        className={`border p-6 font-mono ${
          isDark
            ? "border-[#303030] bg-[#171717] text-[#dfdfdc]"
            : "border-[#bcbcb8] bg-[#e8e8e5] text-[#424242]"
        }`}
      >
        Loading leaderboard...
      </section>
    );
  }

  if (!data) {
    return (
      <section
        className={`border p-6 font-mono ${
          isDark
            ? "border-[#303030] bg-[#171717] text-[#dfdfdc]"
            : "border-[#bcbcb8] bg-[#e8e8e5] text-[#424242]"
        }`}
      >
        Leaderboard unavailable.
      </section>
    );
  }

  return (
    <section
      className={`border p-6 font-mono ${
        isDark
          ? "border-[#303030] bg-[#171717] text-[#dfdfdc]"
          : "border-[#bcbcb8] bg-[#e8e8e5] text-[#424242]"
      }`}
    >
      <div className="mb-4 text-xs uppercase tracking-[0.35em] opacity-70">
        // Burn To Evolve
      </div>

      <h2 className="text-4xl font-black uppercase tracking-[0.12em]">
        Burn Leaderboard
      </h2>

      <p className="mt-4 max-w-3xl text-sm uppercase leading-7 tracking-[0.14em] opacity-70">
        Track the most active Normie Punks by burns, points, and evolved identity.
      </p>

      <HallOfFameCard hallOfFame={data.hallOfFame} isDark={isDark} />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <StatBox label="Total Burns" value={String(data.totalBurns)} isDark={isDark} />
        <StatBox label="Points Created" value={String(data.pointsCreated)} isDark={isDark} />
        <StatBox label="Evolved Punks" value={String(data.evolvedPunks)} isDark={isDark} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <LeaderboardCard
          title="Most Burns"
          rows={data.mostBurns.map((x) => ({
            tokenId: x.tokenId,
            value: `${x.burns || 0} Burns`,
            sub: `${x.points || 0} Points`,
          }))}
          isDark={isDark}
        />

        <LeaderboardCard
          title="Most Points"
          rows={data.mostPoints.map((x) => ({
            tokenId: x.tokenId,
            value: `${x.points || 0} Points`,
            sub: `${x.burns || 0} Burns`,
          }))}
          isDark={isDark}
        />

        <LeaderboardCard
          title="Most Evolved"
          rows={data.mostBurns.map((x) => ({
            tokenId: x.tokenId,
            value: "Active",
            sub: `${x.burns || 0} Burns`,
          }))}
          isDark={isDark}
        />
      </div>

      <RecentActivity items={data.recentActivity} isDark={isDark} />
    </section>
  );
}

function HallOfFameCard({
  hallOfFame,
  isDark,
}: {
  hallOfFame: LeaderboardRow | null;
  isDark: boolean;
}) {
  if (!hallOfFame) {
    return (
      <div
        className={`mt-8 border p-8 text-center ${
          isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
        }`}
      >
        <div className="text-xs uppercase tracking-[0.35em] opacity-60">
          Hall Of Fame
        </div>

        <div className="mt-4 text-2xl font-black uppercase tracking-[0.12em]">
          No Burns Yet
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mt-8 border p-8 text-center ${
        isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
      }`}
    >
      <div className="text-xs uppercase tracking-[0.35em] opacity-60">
        Hall Of Fame
      </div>

      <div className="mt-4 text-6xl font-black">#{hallOfFame.tokenId}</div>

      <div className="mt-4 text-xl uppercase tracking-[0.15em]">
        Top Burner
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div>
          <div className="text-3xl font-black">{hallOfFame.burns || 0}</div>
          <div className="text-xs uppercase opacity-60">Burns</div>
        </div>

        <div>
          <div className="text-3xl font-black">{hallOfFame.points || 0}</div>
          <div className="text-xs uppercase opacity-60">Points</div>
        </div>

        <div>
          <div className="text-3xl font-black">✓</div>
          <div className="text-xs uppercase opacity-60">Active</div>
        </div>
      </div>
    </div>
  );
}

function LeaderboardCard({
  title,
  rows,
  isDark,
}: {
  title: string;
  rows: { tokenId: number; value: string; sub: string }[];
  isDark: boolean;
}) {
  return (
    <div
      className={`border p-5 ${
        isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
      }`}
    >
      <h3 className="mb-5 text-xl font-black uppercase tracking-[0.12em]">
        {title}
      </h3>

      <div className="grid gap-3">
        {rows.length === 0 ? (
          <div className="border p-4 text-sm uppercase tracking-[0.14em] opacity-60">
            No data yet
          </div>
        ) : (
          rows.map((row, index) => (
            <div
              key={`${title}-${row.tokenId}`}
              className={`border p-4 ${
                isDark
                  ? "border-[#292929] bg-[#171717]"
                  : "border-[#d0d0ca] bg-[#f4f4f1]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em]">
                  Rank #{index + 1}
                </span>

                <span className="text-xs uppercase tracking-[0.2em]">
                  Token #{row.tokenId}
                </span>
              </div>

              <div className="mt-4 text-2xl font-black uppercase tracking-[0.08em]">
                {row.value}
              </div>

              <div className="mt-2 text-xs uppercase tracking-[0.18em] opacity-60">
                {row.sub}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function RecentActivity({
  items,
  isDark,
}: {
  items: RecentActivityItem[];
  isDark: boolean;
}) {
  return (
    <div
      className={`mt-8 border p-5 ${
        isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
      }`}
    >
      <h3 className="mb-5 text-xl font-black uppercase tracking-[0.12em]">
        Recent Activity
      </h3>

      <div className="grid gap-3">
        {items.length === 0 ? (
          <div className="border p-4 text-sm uppercase tracking-[0.14em] opacity-60">
            No recent burns yet
          </div>
        ) : (
          items.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between gap-4 border p-4 ${
                isDark
                  ? "border-[#292929] bg-[#171717]"
                  : "border-[#d0d0ca] bg-[#f4f4f1]"
              }`}
            >
              <span className="text-sm uppercase tracking-[0.14em]">
                {item.action}
              </span>

              <span className="text-xs uppercase tracking-[0.18em] opacity-60">
                {item.detail}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StatBox({
  label,
  value,
  isDark,
}: {
  label: string;
  value: string;
  isDark: boolean;
}) {
  return (
    <div
      className={`border p-5 ${
        isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
      }`}
    >
      <div className="text-xs uppercase tracking-[0.25em] opacity-60">
        {label}
      </div>

      <div className="mt-3 text-4xl font-black uppercase tracking-[0.08em]">
        {value}
      </div>
    </div>
  );
}