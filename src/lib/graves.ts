export type Grave = {
  slug: string;
  name: string;
  pitch: string;
  born: string;
  died: string;
  lifespan: string;
  cause: string;
  sourness: number;
  epitaph: string;
  story: { label: string; title: string; text: string }[];
};

export const graves: Grave[] = [
  {
    slug: "breadly",
    name: "Breadly",
    pitch: "LinkedIn for sourdough starters.",
    born: "Mar 2023",
    died: "May 2023",
    lifespan: "9 weeks",
    cause: "Too many starters, not enough bakers.",
    sourness: 8,
    epitaph: "It rose. Then it fell. Mostly it fell.",
    story: [
      {
        label: "01 / FRESH",
        title: "Out of the oven",
        text: "A professional network for sourdough starters. You could follow starters, endorse their hydration, and connect with other starters. It made perfect sense at 2am.",
      },
      {
        label: "02 / THE CRACK",
        title: "Nobody wanted to network",
        text: "Turns out starters don't need a career page. The most active account was a jar named Kevin with 14 followers. Thirteen of them were me.",
      },
      {
        label: "03 / SOUR",
        title: "The moment it went sour",
        text: "Kevin got flagged for spam after posting 'feed me' 40 times in one afternoon. I buried the whole thing before dinner.",
      },
    ],
  },
  {
    slug: "crumb",
    name: "Crumb",
    pitch: "A podcast about podcasts about bread.",
    born: "Jun 2023",
    died: "Jun 2023",
    lifespan: "11 days",
    cause: "Existential loop.",
    sourness: 10,
    epitaph: "We interviewed ourselves. It got weird.",
    story: [
      {
        label: "01 / FRESH",
        title: "Out of the oven",
        text: "A podcast where each episode reviewed another bread podcast. Deep, investigative, and somehow going nowhere.",
      },
      {
        label: "02 / THE CRACK",
        title: "The guests were us",
        text: "By episode four we ran out of other bread podcasts. We started interviewing ourselves in different hats. The hats had names.",
      },
      {
        label: "03 / SOUR",
        title: "The moment it went sour",
        text: "Episode six was 90 minutes of a loaf of rye being asked 'and how did that make you feel?' We never recorded episode seven.",
      },
    ],
  },
  {
    slug: "toastify",
    name: "Toastify",
    pitch: "NFTs, but they're toast.",
    born: "Jan 2022",
    died: "Nov 2022",
    lifespan: "10 months",
    cause: "The market went sour first.",
    sourness: 9,
    epitaph: "Worthless, but crunchy.",
    story: [
      {
        label: "01 / FRESH",
        title: "Out of the oven",
        text: "Digitally unique slices of toast, each with a handwritten story about its crust. The whitepaper was 12 pages of bread puns.",
      },
      {
        label: "02 / THE CRACK",
        title: "The market moved on",
        text: "We sold exactly three. Two to friends, one to someone who thought it was a bread delivery service and wanted to know where the toast was.",
      },
      {
        label: "03 / SOUR",
        title: "The moment it went sour",
        text: "The buyer asked for a refund because 'the NFT arrived cold'. That's when I knew the brand had gone stale.",
      },
    ],
  },
  {
    slug: "butterfingers",
    name: "Butterfingers",
    pitch: "A hands-free typing glove.",
    born: "Sep 2023",
    died: "Feb 2024",
    lifespan: "5 months",
    cause: "Typing with gloves on.",
    sourness: 7,
    epitaph: "Great in theory. Terrible with fingers.",
    story: [
      {
        label: "01 / FRESH",
        title: "Out of the oven",
        text: "A glove that typed for you using tiny motors in the fingertips. Perfect for coders who wanted to type while holding a sandwich.",
      },
      {
        label: "02 / THE CRACK",
        title: "The prototypes fought back",
        text: "Every test sentence came out as 'dddd fff jjj kkk'. The glove was excellent at typing the home row and nothing else.",
      },
      {
        label: "03 / SOUR",
        title: "The moment it went sour",
        text: "I accidentally sent 'gggggggg' to a client. They asked if I was okay. I said yes and buried the glove in a drawer.",
      },
    ],
  },
  {
    slug: "sourdough-ai",
    name: "Sourdough.ai",
    pitch: "A GPT that only writes bread recipes.",
    born: "Feb 2025",
    died: "Apr 2025",
    lifespan: "7 weeks",
    cause: "It only ever said 'add flour'.",
    sourness: 6,
    epitaph: "Add flour. Add flour. Add flour.",
    story: [
      {
        label: "01 / FRESH",
        title: "Out of the oven",
        text: "A finely tuned language model trained on 40 years of bread forums. It could discuss hydration, scoring, and crumb structure like a pro.",
      },
      {
        label: "02 / THE CRACK",
        title: "One note, very well played",
        text: "No matter the question, the answer was 'add flour'. Asked about oven temperature? Add flour. About the meaning of life? Add flour.",
      },
      {
        label: "03 / SOUR",
        title: "The moment it went sour",
        text: "I asked it how to fix a failed startup. It said 'add flour and wait 24 hours'. Close enough to advice that it hurt.",
      },
    ],
  },
  {
    slug: "crustly",
    name: "Crustly",
    pitch: "A dating app for bread.",
    born: "Aug 2024",
    died: "Dec 2024",
    lifespan: "4 months",
    cause: "Nobody swiped right on a baguette.",
    sourness: 8,
    epitaph: "Love was stale from the start.",
    story: [
      {
        label: "01 / FRESH",
        title: "Out of the oven",
        text: "Swipe right on a croissant, match with a sourdough. Each loaf had a bio, a crunch preference, and a worst bread take.",
      },
      {
        label: "02 / THE CRACK",
        title: "A very small dating pool",
        text: "The entire user base was 19 loaves and one very confused bagel who kept matching with everyone out of politeness.",
      },
      {
        label: "03 / SOUR",
        title: "The moment it went sour",
        text: "The bagel deleted its account and left a one-star review: 'too much crust, not enough butter'. The app closed that weekend.",
      },
    ],
  },
];

export function getGrave(slug: string) {
  return graves.find((grave) => grave.slug === slug);
}
