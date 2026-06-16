
type Props = {
  isDark: boolean;
};

const hallOfFame = {
  tokenId: 40,
  burns: 6,
  points: 120,
  status: "Customized",
};

const mostBurns = [
  { tokenId: 40, burns: 6, points: 120 },
  { tokenId: 399, burns: 4, points: 80 },
  { tokenId: 833, burns: 3, points: 60 },
];

const mostPoints = [
  { tokenId: 40, points: 120 },
  { tokenId: 399, points: 80 },
  { tokenId: 1000, points: 60 },
];

const mostEvolved = [
  { tokenId: 40, status: "Customized" },
  { tokenId: 399, status: "Customized" },
  { tokenId: 1000, status: "Customized" },
];

const recentActivity = [
  { action: "Token #40 burned Token #1256", detail: "+20 Points" },
  { action: "Token #399 burned Token #1888", detail: "+20 Points" },
  { action: "Token #833 evolved identity", detail: "Customized" },
  { action: "Token #1000 customized image", detail: "Onchain Update" },
];

export default function BurnLeaderboard({ isDark }: Props) {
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

      <HallOfFameCard isDark={isDark} />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <StatBox label="Total Burns" value="21" isDark={isDark} />
        <StatBox label="Points Created" value="420" isDark={isDark} />
        <StatBox label="Evolved Punks" value="7" isDark={isDark} />
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <LeaderboardCard
          title="Most Burns"
          rows={mostBurns.map((x) => ({
            tokenId: x.tokenId,
            value: `${x.burns} Burns`,
            sub: `${x.points} Points`,
          }))}
          isDark={isDark}
        />

        <LeaderboardCard
          title="Most Points"
          rows={mostPoints.map((x) => ({
            tokenId: x.tokenId,
            value: `${x.points} Points`,
            sub: "Burn Rewards",
          }))}
          isDark={isDark}
        />

        <LeaderboardCard
          title="Most Evolved"
          rows={mostEvolved.map((x) => ({
            tokenId: x.tokenId,
            value: x.status,
            sub: "Identity Updated",
          }))}
          isDark={isDark}
        />
      </div>

      <RecentActivity isDark={isDark} />
    </section>
  );
}

function HallOfFameCard({ isDark }: { isDark: boolean }) {
  return (
    <div
      className={`mt-8 border p-8 text-center ${
        isDark ? "border-[#303030] bg-[#111]" : "border-[#c6c6c0] bg-[#eeeeeb]"
      }`}
    >
      <div className="text-xs uppercase tracking-[0.35em] opacity-60">
        Hall Of Fame
      </div>

      <div className="mt-4 text-6xl font-black">
        #{hallOfFame.tokenId}
      </div>

      <div className="mt-4 text-xl uppercase tracking-[0.15em]">
        Top Burner
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div>
          <div className="text-3xl font-black">{hallOfFame.burns}</div>
          <div className="text-xs uppercase opacity-60">Burns</div>
        </div>

        <div>
          <div className="text-3xl font-black">{hallOfFame.points}</div>
          <div className="text-xs uppercase opacity-60">Points</div>
        </div>

        <div>
          <div className="text-3xl font-black">✓</div>
          <div className="text-xs uppercase opacity-60">Evolved</div>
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
        {rows.map((row, index) => (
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
        ))}
      </div>
    </div>
  );
}

function RecentActivity({ isDark }: { isDark: boolean }) {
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
        {recentActivity.map((item, index) => (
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
        ))}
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