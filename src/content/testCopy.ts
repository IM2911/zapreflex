import type { TestId } from "./tests";

export interface TestCopy {
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  how: string[];
  tips: string[];
  faq: { q: string; a: string }[];
}

export const TEST_COPY: Record<TestId, TestCopy> = {
  reaction: {
    title: "Reaction time test",
    metaTitle: "Reaction Time Test: How Fast Are Your Reflexes?",
    description: "A free online reaction time test. Wait for green, click, and get your average over five tries in milliseconds. Save your best and share your score.",
    lead: "Wait for the panel to turn green, then click as fast as you can. Five tries, one average, in milliseconds.",
    how: [
      "Each try waits a random 1.5 to 4.5 seconds before the panel turns green, so you cannot learn the rhythm.",
      "The clock starts the moment green is drawn and stops on your press. Clicking early does not count; that try simply restarts.",
      "Your score is the average of five tries. The average is fairer than a single lucky press.",
      "Your result also includes your screen, mouse and browser. A slow mouse or a 60 Hz screen adds milliseconds no reflex can remove, so compare yourself on the same device.",
    ],
    tips: ["Rest a finger on the button before green, not in the air.", "Look at the middle of the panel, not at the edges.", "Take a few warm-up tries; the first ones are usually the slowest.", "Sleep matters more than any trick: tired reflexes are slow reflexes."],
    faq: [
      { q: "Is the test the same on a phone?", a: "It works on a phone, but a touch screen adds its own delay. Compare phone scores with phone scores." },
      { q: "Can I use the keyboard?", a: "Yes. Press Space instead of clicking. It is often a little faster than a mouse button." },
      { q: "Why is my score different every time?", a: "Reaction time varies from try to try and from day to day with sleep, caffeine and attention. That is why the test averages five tries." },
    ],
  },
  aim: {
    title: "Aim trainer",
    metaTitle: "Aim Trainer: Free Online Mouse Accuracy Test",
    description: "Hit 30 targets as fast as you can. A free aim trainer that measures your average time per target and counts your misses. No download.",
    lead: "Thirty targets, one at a time. Your score is the average time per target, so speed and accuracy both count.",
    how: [
      "Click the first target to start the clock. Each hit moves the next target to a random spot.",
      "When the thirtieth target is down, the total time is divided by thirty.",
      "Clicks on the background count as misses. They do not add time, but they show how often speed is beating accuracy.",
    ],
    tips: ["Move your eyes first, then your hand.", "Use your arm for long moves and your wrist for the last few pixels.", "A lower mouse sensitivity is often easier to control than a high one.", "Accuracy first. Speed comes with repetition, not with panic."],
    faq: [
      { q: "Does mouse sensitivity matter?", a: "Yes. Keep the same sensitivity between runs, or your scores will not be comparable." },
      { q: "Can I play with a touch screen?", a: "Yes, tap the targets. Fingers are faster over short distances but less precise than a mouse." },
    ],
  },
  typing: {
    title: "Typing speed test",
    metaTitle: "Typing Speed Test: Check Your WPM in 30 Seconds",
    description: "A free 30-second typing test with common English words. Get your words per minute and accuracy, counted the standard way, and save your best.",
    lead: "Thirty seconds of common words. The clock starts on your first key. Words per minute, counted the standard way.",
    how: [
      "Type the highlighted word and press Space to move on. A word you get wrong stays wrong; there is no going back.",
      "Words per minute counts correct characters, including the space after each correct word, divided by five. Five characters is the standard length of a 'word' in typing tests.",
      "Accuracy is correct characters out of all the characters you typed.",
    ],
    tips: ["Look at the words, not at your hands.", "Rhythm beats bursts: an even pace makes fewer errors.", "Learn the home row; your fingers should return to F and J.", "Practise a few minutes every day rather than an hour once a week."],
    faq: [
      { q: "What is a good typing speed?", a: "In a Cambridge and Aalto study of 168,000 online typists, the average was 52 words per minute and the fastest reached about 120." },
      { q: "Do mistakes lower my WPM?", a: "Yes. Only correct characters count, so a wrong word adds nothing except the letters you got right in place." },
    ],
  },
  memory: {
    title: "Number memory test",
    metaTitle: "Number Memory Test: How Many Digits Can You Remember?",
    description: "A free digit span test. Remember a number, type it back, and add a digit each round. Your score is the longest number you got right.",
    lead: "A number appears for a few seconds, then disappears. Type it back. Each round adds one digit.",
    how: [
      "Rounds start at three digits. The number stays on screen for one second plus 0.6 seconds per digit.",
      "Type it back exactly. One wrong digit ends the run.",
      "Your score is the longest number you typed back correctly.",
    ],
    tips: ["Group the digits in threes or fours, like a phone number.", "Say the groups in your head in a rhythm.", "Do not start typing in your head until the number is gone; just look."],
    faq: [
      { q: "What is a normal score?", a: "Psychologist George Miller described a span of about seven items, plus or minus two, in a famous 1956 paper. Grouping lets many people go further." },
      { q: "Is this an IQ test?", a: "No. It measures one kind of short-term memory under one set of conditions, and it is for fun and practice." },
    ],
  },
  colour: {
    title: "Colour vision test",
    metaTitle: "Colour Vision Test: Spot the Different Shade",
    description: "A free colour perception game: find the tile with a different shade as the grid grows and the difference shrinks. Not a medical colour blindness test.",
    lead: "One tile is a slightly lighter shade. Find it. The grid grows and the difference shrinks every level.",
    how: [
      "Each level shows a grid of one colour with one tile slightly lighter.",
      "The grid grows from 2 × 2 to 8 × 8, and the lightness gap shrinks every level.",
      "Three wrong picks end the run. Your score is the level you reached.",
    ],
    tips: ["Turn your screen brightness up and avoid glare.", "Look at the whole grid at once instead of tile by tile.", "Blink and look away for a second if the colours start to blur."],
    faq: [
      { q: "Is this a colour blindness test?", a: "No. It tests how well you separate two very close shades on your screen. A colour vision deficiency is diagnosed by an eye care professional." },
      { q: "Why do I score differently on another screen?", a: "Screens show colour differently. Brightness, night mode and blue-light filters all change the shades you see." },
    ],
  },
};
