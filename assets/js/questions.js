/* Source-faithful activity registry — Unit One, Lesson 6.
   All educational text, prompts, options and answers originate from the supplied source PDF. */
(function () {
  "use strict";

  const activities = [
    {
      id: "comparison-pairs-page-15",
      sourcePage: 1,
      sourceExerciseLabel: "تمرين C كتاب النشاط صفحة 15",
      sourceOrder: 1,
      type: "paired-writing",
      sourceInstruction: "Compare life today with life 50 years ago. Write pairs of sentences using one of the adjectives in brackets each time.",
      sourceHintAr: "قارن بين يومنا هذا والحياة قبل 50 سنة. اكتب جملتين باستخدام إحدى الصفات بين قوسين في كل مرة.",
      items: [
        {
          number: 1,
          cue: "life (easy/hard/slow/fast)",
          prompts: ["(Use: than)", "(Use: as...as)"],
          answers: ["Life is faster now than it used to be.", "Life isn’t as easy as it used to be."]
        },
        {
          number: 2,
          cue: "films (funny/boring/violent/romantic)",
          prompts: ["(Use: than)", "(Use: as...as)"],
          answers: ["Films are more violent than they used to be.", "Films aren’t as romantic as they used to be."]
        },
        {
          number: 3,
          cue: "streets (noisy/quiet/clean/dirty/safe/dangerous)",
          prompts: ["(Use: than)", "(Use: as...as)"],
          answers: ["Streets are noisier now than they used to be.", "Streets aren’t as quiet as they used to be."]
        },
        {
          number: 4,
          cue: "towns (big/small/crowded/polluted)",
          prompts: ["(Use: than)", "(Use: as...as)"],
          answers: ["Towns are bigger now than they used to be.", "Towns aren’t as small as they used to be."]
        },
        {
          number: 5,
          cue: "doctors (good/expensive/cheap/well-trained)",
          prompts: ["(Use: than)", "(Use: as...as)"],
          answers: ["Doctors are better now than they used to be.", "Doctors aren’t as expensive as they used to be."]
        }
      ]
    },
    {
      id: "used-to-rewrite-page-22",
      sourcePage: 2,
      sourceExerciseLabel: "تمرين B كتاب النشاط صفحة 22",
      sourceOrder: 2,
      type: "rewrite",
      sourceInstruction: "Rewrite the sentences with the correct form of (used to) while giving the same meaning.",
      sourceHintAr: "أعد كتابة الجمل بصيغة used to الصحيحة محافظاً على المعنى نفسه.",
      items: [
        {
          number: 1,
          prompt: "Do you remember Manar? She was a student at our school.",
          answer: "Do you remember Manar? She used to study at our school."
        },
        {
          number: 2,
          prompt: "I didn’t talk much to Hazem before, but now we’re good friends.",
          answer: "I didn’t use to talk to Hazem before, but now we’re good friends."
        },
        {
          number: 3,
          prompt: "There was a café here before, but now there’s a shoe shop.",
          answer: "This used to be a café, but now it’s a shoe shop."
        },
        {
          number: 4,
          prompt: "Was your hair this short last year?",
          answer: "Did your hair use to be this short last year?"
        },
        {
          number: 5,
          prompt: "I play this game a lot now, but I didn’t before.",
          answer: "I didn’t use to play this game a lot before, but now I do."
        }
      ]
    },
    {
      id: "used-to-present-past-page-26",
      sourcePage: 3,
      sourceExerciseLabel: "تمرين G كتاب النشاط صفحة 26",
      sourceOrder: 3,
      type: "inline-forms",
      sourceInstruction: "Write sentences with (used to / didn’t use to) and the present or past simple.",
      sourceHintAr: "أكمل الجمل مستخدما used to / didn’t use to والمضارع أو الماضي.",
      lines: [
        {
          number: 1,
          parts: ["He ", " (have) his hair cut at the hairdresser’s, but now his wife ", " (cut) it for him."],
          blanks: [
            { id: "g26-1a", answer: "used to have", size: 13 },
            { id: "g26-1b", answer: "cuts", size: 5 }
          ]
        },
        {
          number: 2,
          parts: ["I ", " (have) a bicycle, but someone ", " (steal) it last month."],
          blanks: [
            { id: "g26-2a", answer: "used to have", size: 13 },
            { id: "g26-2b", answer: "stole", size: 5 }
          ]
        },
        {
          number: 3,
          parts: ["He ", " (like) going out, but now he always ", " (want) to stay at home."],
          blanks: [
            { id: "g26-3a", answer: "used to like", size: 13 },
            { id: "g26-3b", answer: "wants", size: 5 }
          ]
        },
        {
          number: 4,
          parts: ["She ", " (wear) glasses, but now she ", " (have) contact lenses."],
          blanks: [
            { id: "g26-4a", answer: "used to wear", size: 13 },
            { id: "g26-4b", answer: "has", size: 4 }
          ]
        },
        {
          number: 5,
          parts: ["She ", " (not talk) so much, but now she never ", " (stop) talking."],
          blanks: [
            { id: "g26-5a", answer: "didn’t use to talk", size: 18 },
            { id: "g26-5b", answer: "stops", size: 5 }
          ]
        },
        {
          number: 6,
          parts: ["There ", " (be) a house here, but they ", " (knock) it down two years ago."],
          blanks: [
            { id: "g26-6a", answer: "used to be", size: 11 },
            { id: "g26-6b", answer: "knocked", size: 8 }
          ]
        },
        {
          number: 7,
          parts: ["She ", " (not be) so thin, but she ", " (get) very ill last year and ", " (lose) a lot of weight."],
          blanks: [
            { id: "g26-7a", answer: "didn’t use to be", size: 16 },
            { id: "g26-7b", answer: "got", size: 4 },
            { id: "g26-7c", answer: "lost", size: 4 }
          ]
        }
      ]
    },
    {
      id: "ministerial-used-to",
      sourcePage: 4,
      sourceExerciseLabel: "وزاريات",
      sourceOrder: 4,
      type: "ministerial-used-to",
      sourceInstruction: "(Use the correct form of – ‘used to’)",
      sourceHintAr: "استخدم الصيغة الصحيحة لـ used to.",
      items: [
        {
          number: 1,
          kind: "inline",
          parts: ["Cities ", " (not be) polluted."],
          blanks: [{ id: "mused-1", answer: "didn’t use to be", size: 16 }]
        },
        {
          number: 2,
          kind: "inline",
          parts: ["I ", " (like) travelling, but I don’t like it anymore."],
          blanks: [{ id: "mused-2", answer: "used to like", size: 13 }]
        },
        {
          number: 3,
          kind: "rewrite",
          prompt: "You / go to work by car?",
          answer: "Did you use to go to work by car?"
        },
        {
          number: 4,
          kind: "inline",
          parts: ["Salwa ", " (eat) meat, but now she ", " (be) a vegetarian."],
          blanks: [
            { id: "mused-4a", answer: "used to eat", size: 12 },
            { id: "mused-4b", answer: "is", size: 3 }
          ]
        },
        {
          number: 5,
          kind: "inline",
          parts: ["She ", " (not/talk) so much, but now she never ", " (stop) talking."],
          blanks: [
            { id: "mused-5a", answer: "didn’t use to talk", size: 18 },
            { id: "mused-5b", answer: "stops", size: 5 }
          ]
        },
        {
          number: 6,
          kind: "inline",
          parts: ["Films ", " (be) black and white, but now they are usually in colour."],
          blanks: [{ id: "mused-6", answer: "used to be", size: 11 }]
        },
        {
          number: 7,
          kind: "inline",
          parts: ["I ", " (have) long hair, but now I ", " (have) short hair."],
          blanks: [
            { id: "mused-7a", answer: "used to have", size: 13 },
            { id: "mused-7b", answer: "have", size: 4 }
          ]
        },
        {
          number: 8,
          kind: "inline",
          parts: ["He ", " (not like) Chinese food, but now he ", " (love) it."],
          blanks: [
            { id: "mused-8a", answer: "didn’t use to like", size: 18 },
            { id: "mused-8b", answer: "loves", size: 5 }
          ]
        },
        {
          number: 9,
          kind: "inline",
          parts: ["She ", " (smoke), but she ", " (give) up a few years ago."],
          blanks: [
            { id: "mused-9a", answer: "used to smoke", size: 14 },
            { id: "mused-9b", answer: "gave", size: 4 }
          ]
        },
        {
          number: 10,
          kind: "inline",
          parts: ["I ", " (play) football a lot, but I ", " (not/play) very much now."],
          blanks: [
            { id: "mused-10a", answer: "used to play", size: 13 },
            { id: "mused-10b", answer: "didn’t use to play", size: 18 }
          ]
        },
        {
          number: 11,
          kind: "inline",
          parts: ["I ", " (live) in a big house, but I ", " (move) to a smaller house last year."],
          blanks: [
            { id: "mused-11a", answer: "used to live", size: 13 },
            { id: "mused-11b", answer: "moved", size: 6 }
          ]
        },
        {
          number: 12,
          kind: "rewrite",
          prompt: "Which TV programmes (you / watch) when you were little?",
          answer: "Which TV programmes did you use to watch when you were little?"
        },
        {
          number: 13,
          kind: "inline",
          parts: ["Ahmed ", " (walk) to work, but now he no longer ", " (do)."],
          blanks: [
            { id: "mused-13a", answer: "used to walk", size: 13 },
            { id: "mused-13b", answer: "does", size: 4 }
          ]
        }
      ]
    },
    {
      id: "ministerial-comparatives",
      sourcePage: 5,
      sourceExerciseLabel: "وزاريات",
      sourceOrder: 5,
      type: "ministerial-comparatives",
      sourceInstruction: "",
      sourceHintAr: "",
      tasks: [
        {
          number: 1,
          kind: "inline",
          parts: ["big, bigger; funny, ", "."],
          blanks: [{ id: "comp-1", answer: "funnier", size: 8 }]
        },
        {
          number: 2,
          kind: "inline",
          parts: ["fast, faster; safe, ", "."],
          blanks: [{ id: "comp-2", answer: "safer", size: 6 }]
        },
        {
          number: 3,
          kind: "inline",
          parts: ["small, smaller; good, ", "."],
          blanks: [{ id: "comp-3", answer: "better", size: 7 }]
        },
        {
          number: 4,
          kind: "inline",
          parts: ["Education is better than 50 years ago. Education is not as ", "."],
          blanks: [{ id: "comp-4", answer: "bad as it used to be", size: 22 }]
        },
        {
          number: 5,
          kind: "choice",
          before: "Families are not as ",
          options: ["big", "bigger"],
          after: " as before.",
          id: "comp-5",
          answer: "big"
        },
        {
          number: 6,
          kind: "choice",
          before: "Doctors are ",
          options: ["good", "better"],
          after: " trained than they used to be.",
          id: "comp-6",
          answer: "better"
        },
        {
          number: 7,
          kind: "rewrite",
          prompt: "(education/good) (compare education today with education 50 years ago. Use (than))",
          answer: "Education is better now than it used to be."
        },
        {
          number: 8,
          kind: "inline",
          parts: ["big, bigger; expensive, ", "."],
          blanks: [{ id: "comp-8", answer: "more expensive", size: 15 }]
        },
        {
          number: 9,
          kind: "inline",
          parts: ["fast, faster; cheap, ", "."],
          blanks: [{ id: "comp-9", answer: "cheaper", size: 8 }]
        },
        {
          number: 10,
          kind: "inline",
          parts: ["small, smaller; boring, ", "."],
          blanks: [{ id: "comp-10", answer: "more boring", size: 12 }]
        },
        {
          number: 11,
          kind: "choice",
          before: "Life is ",
          options: ["fast", "faster"],
          after: " now than it used to be.",
          id: "comp-11",
          answer: "faster"
        },
        {
          number: 12,
          kind: "choice",
          before: "Doctors are ",
          options: ["well", "better"],
          after: " trained than they used to be.",
          id: "comp-12",
          answer: "better"
        },
        {
          number: 13,
          kind: "inline",
          parts: ["big, bigger; dangerous, ", "."],
          blanks: [{ id: "comp-13", answer: "more dangerous", size: 15 }]
        },
        {
          number: 14,
          kind: "inline",
          parts: ["fast, faster; easy, ", "."],
          blanks: [{ id: "comp-14", answer: "easier", size: 7 }]
        }
      ]
    }
  ];

  function componentsForActivity(activity) {
    if (activity.type === "paired-writing") {
      return activity.items.flatMap((item) => item.answers.map((answer, index) => ({
        id: `c15-${item.number}-${index + 1}`,
        kind: "written",
        answer
      })));
    }
    if (activity.type === "rewrite") {
      return activity.items.map((item) => ({ id: `b22-${item.number}`, kind: "written", answer: item.answer }));
    }
    if (activity.type === "inline-forms") {
      return activity.lines.flatMap((line) => line.blanks.map((blank) => ({ id: blank.id, kind: "inline", answer: blank.answer })));
    }
    if (activity.type === "ministerial-used-to") {
      return activity.items.flatMap((item) => item.kind === "rewrite"
        ? [{ id: `mused-full-${item.number}`, kind: "written", answer: item.answer }]
        : item.blanks.map((blank) => ({ id: blank.id, kind: "inline", answer: blank.answer }))
      );
    }
    if (activity.type === "ministerial-comparatives") {
      return activity.tasks.flatMap((task) => {
        if (task.kind === "rewrite") return [{ id: `comp-full-${task.number}`, kind: "written", answer: task.answer }];
        if (task.kind === "choice") return [{ id: task.id, kind: "choice", answer: task.answer }];
        return task.blanks.map((blank) => ({ id: blank.id, kind: "inline", answer: blank.answer }));
      });
    }
    return [];
  }

  const allComponents = activities.flatMap((activity) => {
    activity.components = componentsForActivity(activity);
    return activity.components;
  });

  /* 65 actual source answer components. Deterministic allocation: five 2.00-mark components and 60 × 1.50 = 100.00. */
  allComponents.forEach((component, index) => {
    component.maxMarks = index < 5 ? 2.00 : 1.50;
  });

  activities.forEach((activity) => {
    activity.maxMarks = Number(activity.components.reduce((total, item) => total + item.maxMarks, 0).toFixed(2));
  });

  window.SOURCE_ACTIVITIES = activities;
  window.SOURCE_METADATA = {
    platform: "منصة مدرسي",
    unit: "Unit One",
    lesson: "Lesson 6",
    gradeLevel: "السادس الإعدادي",
    totalActivities: activities.length,
    totalComponents: allComponents.length,
    totalMarks: Number(allComponents.reduce((total, item) => total + item.maxMarks, 0).toFixed(2))
  };
}());
