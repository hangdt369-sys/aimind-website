// Bản tiếng Anh của Nhật ký quan sát. Đề xuất 24/12/2026, chờ Hanna duyệt câu chữ.
// Mỗi buổi giữ đúng số câu và thứ tự như practices.ts, vì nhật ký lưu câu trả lời theo số thứ tự câu.
import { HO_SO_EN } from "@/data/m01-en";
import { practices, type Practice, type PracticePrompt } from "@/data/practices";
import type { ArchetypeKey } from "@/types";

const p = (prompt: string, subtext: string): PracticePrompt => ({ prompt, subtext });

const CHU: Record<ArchetypeKey, Pick<Practice, "tagline" | "morning" | "pattern" | "evening" | "reminder">> = {
  "lo-au": {
    tagline: "Learning to feel safe from the inside",
    morning: [
      p("What worry am I carrying this morning?", "Write it down. No judging, just observing."),
      p("Is this worry based on what is really happening, or on how I am reading the situation?", "Separate the facts from what you are predicting."),
      p("What do I need from myself today?", "Not from others. From yourself."),
    ],
    pattern: [
      p("Did I check for messages or replies too often today? When?", "Note the time and how you felt."),
      p("What set off the worry or unease today?", "A person? A situation? Something said?"),
      p("When the worry flared up, how did I react?", "Observe what you did. Don't blame yourself."),
    ],
    evening: [
      p("Was there a moment today when I felt safe without anyone's reassurance?", "However small, write it down."),
      p("What am I proud of myself for today?", "At least one thing."),
      p("What would I like to try differently tomorrow?", "One small, specific action."),
    ],
    reminder: "When you need reassurance, try to look at both what is happening and what you are predicting before you react.",
  },
  "ne-tranh": {
    tagline: "Learning to connect without losing yourself",
    morning: [
      p("Is there a conversation or situation I am avoiding?", "Write it down. Just observe. You don't have to do anything about it."),
      p("How much space do I need today to recharge?", "Listen to your body. Don't compare with others."),
      p("Is there someone I'd like to connect with today, even with one short message?", "No pressure. Just notice."),
    ],
    pattern: [
      p("When did I want to withdraw today? What happened just before?", "What set it off: words, a feeling, a situation?"),
      p("Was I keeping busy to avoid a feeling?", "Work, your phone, or something else?"),
      p("When I withdrew, how did it feel: relieved or lonely?", "Both can be true."),
    ],
    evening: [
      p("Was there a moment today when I chose to connect instead of withdraw?", "However small, write it down."),
      p("What made me feel safe today?", "A place, a person, something you did."),
      p("What would I like to open up to tomorrow?", "One small step, no pressure."),
    ],
    reminder: "Connecting doesn't mean losing yourself. You can be close to others and still be you.",
  },
  "kiem-soat": {
    tagline: "Learning to trust, both others and yourself",
    morning: [
      p("What am I trying to control today?", "List it. No judging."),
      p("What could I let go of today, even just a little?", "Choose the smallest thing."),
      p("How does my body feel this morning: tense or relaxed?", "Notice your neck, shoulders and jaw."),
    ],
    pattern: [
      p("When something didn't go to plan, how did I react?", "What you did, not what you meant to do."),
      p("Was I harder on myself today than I needed to be?", "When? About what?"),
      p("Did I hand a task to someone today? How did it feel?", "Hard or easy, and why?"),
    ],
    evening: [
      p("What went well today even though I didn't fully control it?", "Evidence that letting go can be fine."),
      p("Have I praised myself today, even for something small?", "If not, do it now."),
      p("What would I like to trust tomorrow?", "A person, a situation, or yourself."),
    ],
    reminder: "Planning can help. Notice when preparing supports you, and when it makes it hard to be flexible.",
  },
  "hy-sinh": {
    tagline: "Learning to give, and learning to receive",
    morning: [
      p("What do I need today?", "Not what others need. What you need."),
      p("Is there something I need to say but am holding back?", "Write it here first. You don't have to say it yet."),
      p("What good thing will I allow myself today?", "However small: a good meal, a quiet moment."),
    ],
    pattern: [
      p("Did I say no to anything today?", "If not, why?"),
      p("Did I do things because I truly wanted to, or because I felt I had to?", "Tell apart choosing and having to."),
      p("When I say no to someone, what do I feel?", "Guilt, relief, or both?"),
    ],
    evening: [
      p("What did I give myself today?", "Time, attention, kindness."),
      p("Did anyone give me something today that I let myself receive?", "Receiving is a skill too."),
      p("What would I like to put first for myself tomorrow?", "One specific thing."),
    ],
    reminder: "You can't keep pouring from an empty cup. Taking care of yourself isn't selfish. It is what lets you go on loving others.",
  },
  "tu-huy": {
    tagline: "Observing the times you put things off, lose momentum or interrupt your progress",
    morning: [
      p("Is something good coming my way today that I find hard to accept?", "Observe the resistance. No judging."),
      p("What do I believe I deserve today?", "However small, write it down."),
      p("Is there something important I am putting off or interrupting?", "Just note what is happening. No need to decide why yet."),
    ],
    pattern: [
      p("When something good happens, what is my first reaction?", "Welcome it, doubt it, slow down or change direction?"),
      p("Did I make things harder for myself anywhere today?", "Something specific you did."),
      p("Am I thinking that I'm not good enough, or don't deserve it?", "Write the thought down as something to observe, not as the truth."),
    ],
    evening: [
      p("What good thing did I let myself receive today?", "However small, just note it."),
      p("Did I treat myself today like a friend or like an enemy?", "Be honest, without adding more blame."),
      p("What good thing would I like to let in tomorrow?", "Set a specific intention."),
    ],
    reminder: "Putting things off or losing momentum can have many causes. Start by observing what happens just before your progress is interrupted.",
  },
  "can-bang": {
    tagline: "Observing when you respond flexibly, and when another tendency stands out",
    morning: [
      p("Which of my responses suited the situation today?", "No rating. Just observe."),
      p("Which pattern feels most active in me lately?", "Worry, avoidance, control, self-sacrifice, holding back?"),
      p("What is helping me stay steady the most right now?", "A habit, a person, a place?"),
    ],
    pattern: [
      p("Where did I react automatically today, and did I catch it?", "The pause between the trigger and the reaction."),
      p("Was there a moment today when I thought before I reacted?", "Note the situation and what you chose."),
      p("Am I pushing myself to change too fast?", "Change needs consistency, not intensity."),
    ],
    evening: [
      p("What did I learn about myself today?", "Even a small insight counts."),
      p("Have I been kind to myself today?", "Not perfect. Kind."),
      p("What would I like to continue tomorrow?", "Consistent matters more than perfect."),
    ],
    reminder: "A Balance score doesn't mean every response is balanced. Keep observing how situations differ.",
  },
};

export const practicesEn: Record<string, Practice> = Object.fromEntries(
  (Object.keys(CHU) as ArchetypeKey[]).map((k) => [k, { ...practices[k], name: HO_SO_EN[k].name, ...CHU[k] }]),
);
