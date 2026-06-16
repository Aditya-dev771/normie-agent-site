import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Normie AI server is running");
});

type Archetype = "Strategist" | "Anarchist" | "Believer" | "Warlord" | "Balanced";

const archetypeReplies: Record<
  Archetype,
  {
    daily: string[];
    nft: string[];
    motivation: string[];
    roast: string[];
  }
> = {
  Strategist: {
    daily: [
      "Study one thing. Improve one thing. Ignore the noise.",
      "Review your next move before making it.",
      "Ship one clean update today.",
      "Cut one weak habit from your routine.",
    ],
    nft: [
      "Research the holders before the floor.",
      "Strong communities survive bad markets.",
      "Study conviction, not hype.",
      "Patience is alpha.",
    ],
    motivation: [
      "Think twice. Move once.",
      "The market rewards patience more than speed.",
      "Data beats emotion.",
      "Small improvements compound.",
    ],
    roast: [
      "You are not early if you keep waiting for someone else to confirm it.",
      "Your strategy needs less scrolling and more shipping.",
    ],
  },

  Anarchist: {
    daily: [
      "Try something new. Safe moves never create legends.",
      "Build without permission.",
      "Break one routine holding you back.",
      "Experiment where others hesitate.",
    ],
    nft: [
      "Everyone follows trends. Find what they ignore.",
      "The next winner usually looks weird early.",
      "Explore before the herd arrives.",
      "Early conviction beats late validation.",
    ],
    motivation: [
      "The crowd rarely discovers the future.",
      "Chaos creates opportunity.",
      "Average thinking creates average outcomes.",
      "The best edges look strange first.",
    ],
    roast: [
      "You call it alpha, but you are still asking the crowd what to buy.",
      "Your Punk has more chaos than your posting schedule.",
    ],
  },

  Believer: {
    daily: [
      "Keep building. Conviction compounds over time.",
      "Support one builder today.",
      "Strengthen one community connection.",
      "Stay focused on the long game.",
    ],
    nft: [
      "Strong communities outlast hype.",
      "Communities matter more than trends.",
      "Belief creates resilience.",
      "Trust takes time to build.",
    ],
    motivation: [
      "Conviction compounds.",
      "Keep building through silence.",
      "Most people quit before results appear.",
      "Consistency is a superpower.",
    ],
    roast: [
      "You believe hard, but your execution needs to catch up.",
      "Your conviction is strong. Your follow through is still loading.",
    ],
  },

  Warlord: {
    daily: [
      "Pick a target. Finish it before sunset.",
      "Complete your hardest task first.",
      "Remove one distraction.",
      "Win the morning.",
    ],
    nft: [
      "Act when others hesitate.",
      "Opportunities reward decisiveness.",
      "Leadership is action.",
      "Create momentum before asking for attention.",
    ],
    motivation: [
      "Execution wins wars.",
      "Action creates momentum.",
      "Finish what you started.",
      "Discipline beats talent.",
    ],
    roast: [
      "You want dominance, but your tabs are still full of unfinished ideas.",
      "Your roadmap has more dreams than deployed updates.",
    ],
  },

  Balanced: {
    daily: [
      "Move forward. Small progress beats no progress.",
      "Finish one useful thing today.",
      "Protect your focus.",
      "Keep your pace. Do not disappear.",
    ],
    nft: [
      "Collect what you truly believe in.",
      "Watch holders, not just floor.",
      "Community strength matters.",
      "Do not confuse noise with demand.",
    ],
    motivation: [
      "Still early.",
      "Keep building.",
      "Conviction beats emotion.",
      "Less noise. More shipping.",
    ],
    roast: [
      "You asked your Punk for alpha while avoiding your own roadmap.",
      "Your wallet is active. Your discipline needs a refresh.",
    ],
  },
};

const fortunes = [
  "A connection you make soon will matter.",
  "Patience will outperform urgency.",
  "A missed opportunity is making room for a better one.",
  "Your next build will teach you something valuable.",
  "Keep showing up. Momentum is forming.",
  "Someone is quietly watching your work.",
  "The next small update may create unexpected attention.",
  "Your consistency is becoming your signal.",
];

function randomPick(items: string[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function getNormieReply(archetype: string, message: string) {
  const msg = message.toLowerCase();
  const type = (archetypeReplies[archetype as Archetype]
    ? archetype
    : "Balanced") as Archetype;

  if (msg.includes("fortune")) {
    return randomPick(fortunes);
  }

  if (msg.includes("today") || msg.includes("daily")) {
    return randomPick(archetypeReplies[type].daily);
  }

  if (msg.includes("nft")) {
    return randomPick(archetypeReplies[type].nft);
  }

  if (msg.includes("motivation")) {
    return randomPick(archetypeReplies[type].motivation);
  }

  if (msg.includes("roast")) {
    return randomPick(archetypeReplies[type].roast);
  }

  return randomPick([
    ...archetypeReplies[type].daily,
    ...archetypeReplies[type].motivation,
  ]);
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message, personality } = req.body;

    const reply = getNormieReply(
      personality?.archetype || "Balanced",
      message || ""
    );

    res.json({ reply });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      reply: "Your Punk is silent right now.",
    });
  }
});

app.listen(3001, () => {
  console.log("AI server running on http://localhost:3001");
});