const personalities = [
  "Shadow Normie",
  "Builder Normie",
  "Chaos Normie",
  "Signal Hunter",
  "Void Walker",
  "Diamond Holder",
  "Pixel Prophet",
  "Trend Breaker",
];

const roles = [
  "Underground Rebel",
  "Silent Creator",
  "Market Survivor",
  "Future Builder",
  "Signal Chaser",
  "Community Guardian",
  "Digital Nomad",
  "Onchain Pioneer",
];

const mottos = [
  "Still here. Still watching. Still early.",
  "Less noise. More shipping.",
  "Survive long enough to win.",
  "Build while others sleep.",
  "Conviction beats emotion.",
  "Every cycle creates legends.",
  "Patience is alpha.",
  "The chain remembers.",
];

export function generatePersonality(tokenId: number) {
  const power = (tokenId * 13) % 100;
  const intelligence = (tokenId * 17) % 100;
  const chaos = (tokenId * 19) % 100;
  const conviction = (tokenId * 23) % 100;

  const total = power + intelligence + chaos + conviction;

  let level = "Common Normie";

  if (total >= 320) level = "Legendary Normie";
  else if (total >= 260) level = "Epic Normie";
  else if (total >= 200) level = "Rare Normie";
  else if (total >= 140) level = "Uncommon Normie";
let archetype = "Balanced";

if (power > 80) archetype = "Warlord";
else if (intelligence > 80) archetype = "Strategist";
else if (chaos > 80) archetype = "Anarchist";
else if (conviction > 80) archetype = "Believer";

  return {
    title: personalities[tokenId % personalities.length],
    role: roles[(tokenId * 3) % roles.length],
    motto: mottos[(tokenId * 7) % mottos.length],
    power,
    intelligence,
    chaos,
    conviction,
    total,
    level,
	archetype, // MUST BE HERE
  };
}