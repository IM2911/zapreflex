/**
 * Guides. Claims about research say what the cited study found, in its own terms, and link to it.
 * No guide invents averages or percentiles.
 */
export interface Source {
  title: string;
  url: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string;
  navLabel: string;
  metaTitle: string;
  description: string;
  published: string;
  updated: string;
  summary: string;
  /** The test this guide belongs to (its slug). */
  test: string;
  sections: GuideSection[];
  sources: Source[];
}

const D = "2026-12-17";

const SRC = {
  derDeary: { title: "Der & Deary (2006), Age and sex differences in reaction time in adulthood — Psychology and Aging (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/16594792/" },
  williamson: { title: "Williamson & Feyer (2000), Moderate sleep deprivation produces impairments equivalent to alcohol intoxication — Occup Environ Med (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1739867" },
  jain: { title: "Jain et al. (2015), A comparative study of visual and auditory reaction times — Int J Appl Basic Med Res (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4456887" },
  greenBavelier: { title: "Green & Bavelier (2003), Action video game modifies visual selective attention — Nature (PubMed)", url: "https://pubmed.ncbi.nlm.nih.gov/12774121/" },
  fitts: { title: "Fitts (1954), The information capacity of the human motor system in controlling the amplitude of movement — J Exp Psychol", url: "https://doi.org/10.1037/h0055392" },
  cambridgeTyping: { title: "University of Cambridge — Fast typists don't make fewer errors (on Dhakal et al., CHI 2018)", url: "https://www.eng.cam.ac.uk/node/4574" },
  aaltoTyping: { title: "Aalto University — Observations on Typing from 136 Million Keystrokes", url: "https://userinterfaces.aalto.fi/136Mkeystrokes/" },
  miller: { title: "Miller (1956), The magical number seven, plus or minus two — Psychological Review", url: "https://doi.org/10.1037/h0043158" },
  cowan: { title: "Cowan (2001), The magical number 4 in short-term memory — Behavioral and Brain Sciences", url: "https://doi.org/10.1017/S0140525X01003922" },
  nhsRsi: { title: "NHS — Repetitive strain injury (RSI)", url: "https://www.nhs.uk/conditions/repetitive-strain-injury-rsi/" },
  nei: { title: "National Eye Institute — Color blindness", url: "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness" },
  medline: { title: "MedlinePlus Genetics — Color vision deficiency", url: "https://medlineplus.gov/genetics/condition/color-vision-deficiency/" },
} satisfies Record<string, Source>;

export const GUIDES: Guide[] = [
  {
    slug: "what-affects-your-reaction-time",
    title: "What affects your reaction time",
    navLabel: "Reaction time",
    metaTitle: "What Affects Your Reaction Time? Sleep, Age, Practice and More",
    description:
      "Why your reaction time changes from day to day: sleep, age, the kind of signal, exercise and gaming, with what the research actually found, plus how much your screen and mouse add.",
    published: D,
    updated: D,
    summary: "Sleep, age, the kind of signal and even your mouse all move the number. Here is what the research found, and what you can change.",
    test: "reaction-time-test",
    sections: [
      {
        heading: "What a reaction time test measures",
        paragraphs: [
          "A simple reaction time test measures the gap between a signal and your response: the light changes, you press. In between, your eyes detect the change, your brain decides it is the signal, and a command travels to the muscles of your finger.",
          "An online test adds a fourth part: your equipment. The screen has to draw the change, and the mouse or keyboard has to report your press. That is why the most useful comparison is with yourself, on the same device.",
        ],
      },
      {
        heading: "Sleep: the biggest thing you control",
        paragraphs: [
          "Australian researchers Williamson and Feyer kept volunteers awake for up to 28 hours and compared their test performance with the effects of measured doses of alcohol. After 17 to 19 hours without sleep, performance on some tests was as bad as or worse than at a blood alcohol level of 0.05%. After longer without sleep it matched the highest alcohol dose they gave, about 0.1%.",
          "The lesson for a reaction test is simple: a score you set at 2 a.m. says more about your sleep than about your reflexes.",
        ],
      },
      {
        heading: "Age",
        paragraphs: [
          "A large British study by Der and Deary looked at reaction times in more than 7,000 adults. Simple reaction time, the kind this test measures, showed little slowing until around age 50. Choice reaction time, where you have to pick the right response among several, slowed across the whole adult age range.",
        ],
      },
      {
        heading: "Sound is faster than light",
        paragraphs: [
          "In a study of 120 first-year medical students, Jain and colleagues found that reaction times to a sound were significantly shorter than reaction times to a light, in both men and women. Students who exercised regularly also responded faster than sedentary ones. This test uses a visual signal, so it measures the slower of the two.",
        ],
      },
      {
        heading: "Does gaming make you faster?",
        paragraphs: [
          "In a well-known 2003 paper in Nature, Green and Bavelier reported that habitual action video game players outperformed non-players on several measures of visual attention, and that non-players trained on an action game improved. Attention is not the same as raw reaction time, but it is part of what a fast response needs: noticing the change quickly.",
        ],
      },
      {
        heading: "Your equipment adds milliseconds",
        list: [
          "A 60 Hz screen draws a new picture about every 16.7 milliseconds, so the green panel can appear up to that much later than the code asked for. A 144 Hz screen cuts that to about 7 milliseconds.",
          "Wireless mice and keyboards, and touch screens, add their own delay.",
          "Browsers in power-saving mode can slow timers and drawing.",
        ],
        paragraphs: ["None of this is your reflexes, which is why Zapreflex compares you with your own best rather than with strangers on other devices."],
      },
    ],
    sources: [SRC.williamson, SRC.derDeary, SRC.jain, SRC.greenBavelier],
  },
  {
    slug: "how-to-improve-your-aim",
    title: "How to improve your aim",
    navLabel: "Aim",
    metaTitle: "How to Improve Your Aim With a Mouse: Practical Tips",
    description: "Why big, close targets are faster to hit, how sensitivity and posture change your aim, and a short daily routine to practise with the Zapreflex aim trainer.",
    published: D,
    updated: D,
    summary: "Small, far targets are slow for everyone. Here is why, and how to practise so the slow part gets shorter.",
    test: "aim-trainer",
    sections: [
      {
        heading: "Why some targets are harder: Fitts's law",
        paragraphs: [
          "In 1954 psychologist Paul Fitts showed that the time to point at a target grows with its distance and shrinks with its size. Doubling the distance or halving the size makes the move harder in a predictable way. Every pointing task, from a phone keyboard to a shooter game, follows the same pattern.",
          "In practice that means a fast aim is two moves: a quick, rough move towards the target, then a small correction. Training improves both, but most gains come from making the first move land closer.",
        ],
      },
      {
        heading: "Set-up before skill",
        list: [
          "Keep one mouse sensitivity and stop changing it. Your hand learns distances, and every change resets that learning.",
          "Sit so your forearm rests on the desk. Use the arm for long moves and the wrist and fingers for the final adjustment.",
          "Give the mouse room. A small mat forces you to lift and reposition mid-move.",
        ],
      },
      {
        heading: "A ten-minute routine",
        list: [
          "Two runs of the aim trainer slowly, aiming for zero misses.",
          "Three runs at full speed. Watch the miss count: if it climbs, you are rushing.",
          "One last run at a comfortable pace. Note your average per target in your profile.",
        ],
        ordered: true,
        paragraphs: ["Repeat it on most days. Short, regular sessions beat one long session, and your history in the profile shows the trend."],
      },
      {
        heading: "Eyes first, hand second",
        paragraphs: [
          "Your hand goes where your eyes already are. Look straight at the next target the moment it appears, then move. Research on action video game players by Green and Bavelier found better visual attention in habitual players, which supports training the noticing as much as the clicking.",
        ],
      },
    ],
    sources: [SRC.fitts, SRC.greenBavelier],
  },
  {
    slug: "average-typing-speed",
    title: "What is the average typing speed?",
    navLabel: "Typing speed",
    metaTitle: "Average Typing Speed: What Is a Good WPM?",
    description: "In a study of 168,000 online typists the average was 52 words per minute and the fastest reached about 120. What WPM means, how it is counted, and how to type faster.",
    published: D,
    updated: D,
    summary: "In one of the largest typing studies, the average was 52 words per minute. Here is how WPM is counted and how to raise yours.",
    test: "typing-speed-test",
    sections: [
      {
        heading: "The short answer: about 52 WPM",
        paragraphs: [
          "Researchers from Aalto University and the University of Cambridge analysed 136 million keystrokes from about 168,000 volunteers who took an online typing test. The average typist reached 52 words per minute. The fastest typed around 120.",
          "For comparison, the same researchers note that professionally trained typists in the 1970s and 80s typically reached 60 to 90 words per minute.",
        ],
        table: {
          head: ["Group", "Words per minute", "Source"],
          rows: [
            ["Average participant in the 2018 study", "52", "University of Cambridge"],
            ["Fastest participants", "About 120", "University of Cambridge"],
            ["Trained typists, 1970s–80s", "60–90", "University of Cambridge"],
          ],
        },
      },
      {
        heading: "How words per minute is counted",
        paragraphs: [
          "A 'word' in a typing test is five characters, spaces included. That keeps the score fair: typing 'a' and typing 'everything' are not the same amount of work. Zapreflex counts the correct characters you type in 30 seconds, including the space after each correct word, divides by five and scales it to a minute.",
          "Wrong words count only the letters you got right in place. Speed with errors does not score.",
        ],
      },
      {
        heading: "What fast typists do differently",
        paragraphs: [
          "The study found that faster typists generally made fewer errors, and that overlapping key presses, pressing the next key before releasing the last, were surprisingly common. In other words, fast typing is smooth typing: the fingers prepare the next key while the current one is still down.",
        ],
      },
      {
        heading: "How to type faster",
        list: [
          "Keep your eyes on the text, not on the keys.",
          "Rest your fingers on the home row (ASDF and JKL;) and return there after each word.",
          "Slow down until you make almost no mistakes, then let speed come back.",
          "Practise a few minutes a day. Take the test now and then to measure, not to train.",
        ],
      },
    ],
    sources: [SRC.cambridgeTyping, SRC.aaltoTyping],
  },
  {
    slug: "how-to-click-faster",
    title: "How to click faster (without hurting your hand)",
    navLabel: "Clicking speed",
    metaTitle: "How to Click Faster: CPS Tips and Staying Safe",
    description: "Techniques to raise your clicks per second and spacebar speed, why short runs score higher, and how to avoid strain, with the NHS advice on repetitive strain injury.",
    published: D,
    updated: D,
    summary: "More clicks per second comes from relaxed, small movements. Here is how, and where speed stops being worth it.",
    test: "cps-test",
    sections: [
      {
        heading: "What a CPS score measures",
        paragraphs: [
          "Clicks per second is simply the number of clicks divided by the time. On Zapreflex the timer starts on your first click, so reaction time does not count: it is pure repetition speed.",
          "Short runs give higher numbers. Almost anyone is faster over 1 second than over 10, because a sprint cannot be held. Only compare runs of the same length, on the same mouse.",
        ],
      },
      {
        heading: "Techniques that raise your score",
        list: [
          "Click from the finger joint, not the wrist. The smaller the movement, the faster it repeats.",
          "Try two fingers on the same button, alternating. Many people gain a little from the rhythm.",
          "Keep the hand relaxed. Tension slows the release of the button, and the release is half of every click.",
          "Warm up with one or two easy runs before a serious one.",
        ],
      },
      {
        heading: "The spacebar is different",
        paragraphs: [
          "On the spacebar test you tap with the thumb. Keyboards differ a lot in how far a key travels and how hard it is to press, so a lighter keyboard can add presses without any change in you. Holding the key down does not count; only separate presses do.",
        ],
      },
      {
        heading: "Know when to stop",
        paragraphs: [
          "The NHS lists repetitive movements, including typing, among the causes of repetitive strain injury. Its symptoms usually start gradually: pain, stiffness, tingling or numbness, cramps or swelling in the hand, wrist, forearm or elbow.",
          "Keep sessions short, rest between runs and stop if anything hurts. If symptoms do not go away or get worse, the NHS advises seeing a doctor. No score is worth an injury.",
        ],
      },
    ],
    sources: [SRC.nhsRsi],
  },
  {
    slug: "how-many-digits-can-you-remember",
    title: "How many digits can you remember?",
    navLabel: "Number memory",
    metaTitle: "Digit Span: How Many Numbers Can You Remember?",
    description: "Miller's famous 'seven, plus or minus two', why later research points to about four chunks, and how grouping digits lets you remember much longer numbers.",
    published: D,
    updated: D,
    summary: "Seven, plus or minus two, is the famous answer. Grouping is the trick that lets you beat it.",
    test: "number-memory-test",
    sections: [
      {
        heading: "Seven, plus or minus two",
        paragraphs: [
          "In 1956 the psychologist George Miller published one of the most cited papers in psychology, 'The magical number seven, plus or minus two'. He noticed that across many experiments people could hold about seven items in immediate memory, give or take two.",
        ],
      },
      {
        heading: "Or is it four?",
        paragraphs: [
          "In 2001 Nelson Cowan reviewed the evidence again and argued that when people cannot group or rehearse items, the real capacity is closer to about four chunks. The difference matters: seven digits are often remembered as two or three groups, not seven separate items.",
        ],
      },
      {
        heading: "Chunking: the trick behind long numbers",
        paragraphs: [
          "A chunk is any group your memory treats as one thing. '2 0 2 6' is four digits, but '2026' is one year. Phone numbers are written in groups for the same reason.",
        ],
        list: [
          "Split the number into groups of three or four as soon as it appears.",
          "Say the groups in your head with a rhythm: four-one-seven, two-nine-nine.",
          "Look for patterns: repeated digits, years, ages, sequences.",
        ],
      },
      {
        heading: "What the test does and does not measure",
        paragraphs: [
          "The Zapreflex number memory test measures how long a number you can hold for a few seconds and type back, under its own timing. It is a good way to practise and to see progress. It is not a clinical memory test or an IQ test.",
        ],
      },
    ],
    sources: [SRC.miller, SRC.cowan],
  },
  {
    slug: "how-colour-vision-works",
    title: "How colour vision works",
    navLabel: "Colour vision",
    metaTitle: "How Colour Vision Works, and Why You Might Score Differently",
    description: "How your eyes tell shades apart, how common colour vision deficiency is (about 1 in 12 men), and why your screen changes your score on the colour test.",
    published: D,
    updated: D,
    summary: "Your eyes, your screen and the light in the room all change which shades you can tell apart.",
    test: "colour-vision-test",
    sections: [
      {
        heading: "Three kinds of cones",
        paragraphs: [
          "The retina has light-sensitive cells called cones, in three types tuned to different parts of the spectrum, roughly red, green and blue. Your brain compares their signals to produce every colour you see. The Zapreflex colour test keeps the hue the same and changes only the lightness of one tile, so it asks your visual system to spot a small difference in brightness within one colour.",
        ],
      },
      {
        heading: "How common is colour vision deficiency?",
        paragraphs: [
          "The National Eye Institute says about 1 in 12 men have a colour vision deficiency. MedlinePlus Genetics puts red-green colour vision deficiency at about 1 in 12 men and 1 in 200 women among people of Northern European ancestry. It is far more common in men because the most common forms are inherited on the X chromosome.",
          "The Zapreflex test does not diagnose anything. If you think your colour vision is different, an eye care professional can test it properly.",
        ],
      },
      {
        heading: "Why your screen matters",
        list: [
          "Brightness: on a dim screen, small differences in lightness disappear.",
          "Night modes and blue-light filters shift every colour.",
          "Viewing angle: on many laptop screens, colours change when you look from above or below.",
          "Glare from a window or lamp washes out the darker shades.",
        ],
        paragraphs: ["For a fair comparison with your own best, play on the same screen, at the same brightness, in similar light."],
      },
    ],
    sources: [SRC.nei, SRC.medline],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
