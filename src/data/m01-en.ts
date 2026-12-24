// Bản tiếng Anh của bài Bản đồ nội tâm (Inner Map): câu hỏi, hồ sơ xu hướng, diễn giải trong email.
// Đề xuất 24/12/2026, chờ Hanna duyệt câu chữ. Chỉ có chữ: điểm, thứ tự câu và cách tính luôn lấy từ
// src/data/test-config.ts, nên hai ngôn ngữ cho ra cùng một kết quả.
import type { ArchetypeKey, ArchetypeProfile } from "@/types";

/** Theo mã câu; labels theo đúng thứ tự options của câu đó trong test-config.ts. */
export const CAU_HOI_EN: Record<string, { text: string; labels: [string, string, string, string] }> = {
  q1: {
    text: "You message someone close to you. A few hours later, they still haven't replied. You usually…",
    labels: [
      "Keep picking up your phone, wondering if something is wrong",
      "Don't notice. You rarely message first anyway",
      "Call, or message again, to find out",
      "Think of it for a moment, then get on with your day",
    ],
  },
  q2: {
    text: "Someone gives you feedback on something you did. The first thing you do is…",
    labels: [
      "Explain straight away why you did it that way",
      "Apologise first, in case they are upset",
      "Decide you would never have done it well anyway, and try a little less",
      "Hear it all, then see which points are right",
    ],
  },
  q3: {
    text: "You are tired, and someone asks for your help. You usually…",
    labels: [
      "Help anyway, even though you don't want to",
      "Find a way around it and don't answer yet",
      "Help, because you're afraid that saying no will push them away",
      "Tell them honestly that you can't help today",
    ],
  },
  q4: {
    text: "When you start something that matters to you, you usually…",
    labels: [
      "Plan it carefully, and feel uneasy when things go off plan",
      "Start full of energy, then drop it halfway",
      "Do it, but worry about everything that could go wrong",
      "Take it step by step, and change your approach when you need to",
    ],
  },
  q5: {
    text: "When you disagree with someone in your family, you usually…",
    labels: [
      "Want to talk it out right now, not leave it hanging",
      "Go quiet. You need time alone first",
      "Say sorry first to keep the peace, even when you're not sure you were wrong",
      "Say \"you know I have a temper\" up front, then let your words go too far",
    ],
  },
  q6: {
    text: "When something good is about to come your way (a job offer, someone caring for you), you usually…",
    labels: [
      "Feel you don't deserve it, and step back",
      "Worry that something will spoil it",
      "Prepare very carefully so that nothing slips",
      "Feel happy and take it in",
    ],
  },
  q7: {
    text: "When you are going through something sad, you usually…",
    labels: [
      "Handle it on your own. You don't want to bother anyone",
      "Need someone beside you to talk to",
      "Look after other people, so you can forget your own troubles",
      "Let something important slide until the last minute, then tell yourself it's because you were sad",
    ],
  },
  q8: {
    text: "Which of these is hardest for you to say to someone close?",
    labels: ["\"I need you.\"", "\"I don't want to do that.\"", "\"I was wrong.\"", "\"I'm afraid you'll leave.\""],
  },
  q9: {
    text: "When someone praises you, you usually…",
    labels: [
      "Feel awkward and brush it off",
      "Say thank you, but think at once of where you fell short",
      "Feel happy, but wonder if they really mean it",
      "Feel happy and accept it",
    ],
  },
  q10: {
    text: "What puts your mind at ease the most?",
    labels: [
      "Having your own space and deciding things your own way",
      "Being needed, and feeling useful",
      "Knowing that the people who matter will always be there",
      "Everything going to plan",
    ],
  },
  q11: {
    text: "Which of these do you say to yourself most often?",
    labels: [
      "\"I can manage. I don't need anyone.\"",
      "\"I hope I'm not a bother to them.\"",
      "\"I'll probably mess it up again this time.\"",
      "\"Just do it. If it's wrong, fix it.\"",
    ],
  },
  q12: {
    text: "When your group (family, friends, work) needs to share out the tasks, you usually…",
    labels: [
      "Stay out of it. Whatever they choose is fine",
      "Take the part nobody wants",
      "Have an opinion but don't say it, then regret it later",
      "Say what you'd like, and listen to the others",
    ],
  },
};

type ChuHoSo = Omit<ArchetypeProfile, "key" | "color" | "icon"> & {
  /** Tên ngắn, dùng trong câu. */
  shortName: string;
  /** Ba đoạn diễn giải riêng của email kết quả. */
  email: { desc: string; gift: string; challenge: string };
};

export const HO_SO_EN: Record<ArchetypeKey, ChuHoSo> = {
  "lo-au": {
    name: "The Worry Tendency",
    shortName: "Worry",
    tagline: "You connect deeply, and you may be sensitive to signs of distance",
    description:
      "Your answers right now suggest that you may value closeness and be sensitive to changes in a relationship. When a reply hasn't come, or you sense some distance, you may need a little more reassurance to feel at ease.",
    coreWound:
      "One way to observe this tendency is to notice the situations where you quickly read silence or distance as a sign that you are about to be left.",
    hiddenFear:
      "In some situations, you may worry that you don't matter enough, or that the relationship is not as safe as it was.",
    behaviorPattern: [
      "You check your messages often, and need a quick reply to feel safe",
      "When you feel ignored, even slightly, worry flares up at once",
      "You may look for more reassurance when a relationship feels unsteady",
      "You tend to picture the worst when something seems off",
      "You may want to fix things right away when distance or conflict appears",
    ],
    strengths: [
      "Noticing changes in a relationship early",
      "Being willing to reach out when you feel uneasy",
      "Being able to say clearly that you need a reply and some reassurance",
    ],
    growthEdge:
      "Notice the moment you need reassurance, and try to separate what is actually happening from the story you are worrying about.",
    nextStep: "You can keep observing how this tendency shows up in different situations.",
    email: {
      desc: "Your answers right now suggest that you may be sensitive to signs of distance, to uncertainty, or to the chance that a relationship is not as safe as it was.",
      gift: "You may notice changes in a relationship early, and reach out when you feel uneasy.",
      challenge: "Notice the moment you need reassurance, and try to separate what is happening from the story you are worrying about.",
    },
  },
  "ne-tranh": {
    name: "The Avoidance Tendency",
    shortName: "Avoidance",
    tagline: "Needing space may help you feel safe and in charge of yourself",
    description:
      "Your answers right now suggest that you may treasure independence and personal space. When you feel pressured, or things get too close, you tend to step back to protect yourself, even while you still want connection.",
    coreWound:
      "One way to observe this tendency is to notice when leaning on someone feels uncertain, and when doing it alone becomes the familiar choice.",
    hiddenFear:
      "In some situations, you may worry that closeness will take away your space or leave you open to being hurt.",
    behaviorPattern: [
      "When emotions rise, you withdraw to a space of your own",
      "It is hard to say \"I need you\", even when it is true",
      "You may keep working and leave the feelings for later",
      "In a relationship, you may need to step back to work things out",
      "You tend to solve problems yourself before turning to others",
    ],
    strengths: [
      "Independence, and the ability to solve problems on your own",
      "Being able to focus on solutions when things are hard",
      "Knowing fairly clearly when you need space",
    ],
    growthEdge:
      "Notice the moment you want to step back, and ask yourself whether you need space, clarity, or a safer way to connect.",
    nextStep: "You can keep observing your need for distance and connection in daily life.",
    email: {
      desc: "Your answers right now suggest that you may value your personal space, and tend to create distance or handle things yourself when you feel pressured.",
      gift: "You may be independent, focused on solutions, and fairly clear about when you need space.",
      challenge: "Notice the moment you want to step back, to tell whether you need space, clarity, or a safer way to connect.",
    },
  },
  "kiem-soat": {
    name: "The Control Tendency",
    shortName: "Control",
    tagline: "Careful preparation may help you feel steady when things are uncertain",
    description:
      "Your answers right now suggest that you may set high standards, value a plan and want to limit risk. When things are unclear or go off course, you may find it hard to relax.",
    coreWound:
      "One way to observe this tendency is to notice when planning supports you, and when the need to be certain makes it hard to adapt to change.",
    hiddenFear:
      "In some situations, you may worry that you won't cope if the plan changes, or if the result falls short of the standard you want.",
    behaviorPattern: [
      "You may plan carefully to reduce what is uncertain",
      "You often worry about the future and prepare for every scenario",
      "You are very hard on yourself when you make a mistake",
      "It is hard to let go when things don't go as expected",
      "You may stay focused on work and leave the feelings for later",
    ],
    strengths: [
      "Planning and preparing well",
      "Noticing risks, and the details that could affect the result",
      "Tending to focus on solutions when things are hard",
    ],
    growthEdge:
      "Notice when your need for control grows, and try to separate what truly needs preparing from what can stay flexible.",
    nextStep: "You can keep observing how you respond to mistakes, change and uncertainty.",
    email: {
      desc: "Your answers right now suggest that you may value clarity, plans and being able to predict what comes next.",
      gift: "You may plan carefully, notice risks and focus on solutions when things are hard.",
      challenge: "Notice when preparing supports you, and when the need to be certain makes it hard to stay flexible as things change.",
    },
  },
  "hy-sinh": {
    name: "The Self-Sacrifice Tendency",
    shortName: "Self-Sacrifice",
    tagline: "You care for others, and sometimes leave your own needs behind",
    description:
      "Your answers right now suggest that you may care deeply about what others need, and be ready to help. In some situations, saying \"no\" or putting yourself first may feel uncomfortable.",
    coreWound:
      "One way to observe this tendency is to notice when you say yes because you truly want to help, and when you say yes because you are afraid of letting someone down.",
    hiddenFear:
      "In some situations, you may worry that saying no, or showing what you need, will hurt your bond with others.",
    behaviorPattern: [
      "It is very hard to say \"no\", even when you are tired inside",
      "You often feel guilty when you think about your own needs",
      "You usually know what others need before you know what you need",
      "You often feel worn out, yet keep on giving",
      "You may agree to help even when you don't really want to",
    ],
    strengths: [
      "Being ready to care for and support others",
      "Noticing what the people around you need",
      "Valuing the bond in your relationships",
    ],
    growthEdge:
      "Notice the moments you pass over your own needs, and try giving yourself the same care you usually give to others.",
    nextStep: "You can keep observing your boundaries, your needs, and the ways of giving that suit each situation.",
    email: {
      desc: "Your answers right now suggest that you may often notice what others need, and sometimes find it hard to say no or put yourself first.",
      gift: "You are ready to care for and support others, and you value the bond in your relationships.",
      challenge: "Notice when you help because you truly want to, and when you say yes because you feel guilty or fear letting someone down.",
    },
  },
  "tu-huy": {
    name: "The Holding Back Tendency",
    shortName: "Holding Back",
    tagline: "You may slow down or change direction when something you want starts to matter",
    description:
      "Your answers right now suggest that you may put things off, lose momentum, find it hard to keep going with what you want, or interrupt your own progress once it starts to matter. The reasons can differ, so treat this as a hypothesis to keep observing.",
    coreWound:
      "One way to observe this tendency is to notice what usually shows up just before you put something off, lose momentum, or find a good result hard to accept.",
    hiddenFear:
      "In some situations, a feeling of not being good enough, or not deserving it, may appear. This is a possibility to observe. It is not a cause the test has identified.",
    behaviorPattern: [
      "You put things off right before an important deadline",
      "You choose relationships that don't suit you, even though you know it",
      "You are often very hard on yourself",
      "You start many things but finish few",
      "You tend to break something good just as it begins to go well",
    ],
    strengths: [
      "Being able to notice when you are putting things off or losing momentum",
      "Being honest about what you want to change",
      "Being able to see more clearly the moments your progress is interrupted",
    ],
    growthEdge: "Notice the moment you start to slow down, and try breaking the next step into one small, specific choice.",
    nextStep: "You can keep observing what usually shows up just before you lose momentum.",
    email: {
      desc: "Your answers right now suggest that you may put things off, lose momentum or interrupt your own progress when something you want starts to matter.",
      gift: "You can begin by noticing the moments you lose momentum, and by looking honestly at what you want to change.",
      challenge: "The reasons can differ. Treat the feelings or thoughts that come just before you put something off as hypotheses to observe, not as proven conclusions.",
    },
  },
  "can-bang": {
    name: "The Balance Tendency",
    shortName: "Balance",
    tagline: "Your answers right now show many fairly flexible or adaptive responses",
    description:
      "Your answers right now suggest that you chose many responses that are fairly flexible or that suit the situation. This doesn't mean you have no other tendencies. They can still show up more clearly in particular situations.",
    coreWound:
      "One way to observe this result is to notice where you are able to weigh things up, adjust or communicate clearly, and also which situations still set off a strong reaction.",
    hiddenFear:
      "A particular tendency can still become clearer depending on the situation. A Balance score doesn't claim that all your responses are equally balanced.",
    behaviorPattern: [
      "You may think feedback through before deciding what to change",
      "You may set flexible goals and change them as things change",
      "You may share your view while listening to the other side",
    ],
    strengths: [
      "Weighing things up based on the actual situation",
      "Being able to adjust your goals or responses when needed",
      "Being able to take in feedback without having to react at once",
    ],
    growthEdge: "Notice the differences between situations, to see when a particular tendency becomes clearer.",
    nextStep: "You can keep observing how things change from one part of life to another.",
    email: {
      desc: "Your answers right now show that you chose many responses that are fairly flexible or that suit the situation.",
      gift: "You may weigh up feedback, adjust your goals or communicate clearly in many situations.",
      challenge: "A Balance score doesn't mean you have no other tendencies. Keep observing the situations that make a particular response clearer.",
    },
  },
};
