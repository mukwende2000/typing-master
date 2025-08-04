interface TouchTyping {
  "number of lessons": number;
  lessons: Lesson;
}

interface Lesson {
  number: number;
  name: string;
  "sub lessons": { number: number; name: string; duration: string }[];
}

export const touchTyping: TouchTyping = {
  "number of lessons": 12,
  lessons: [
    {
      number: 1,
      name: "The Home Row",
      "sub lessons": [
        {
          number: 1.1,
          name: "Touch typing course",
          duration: "3 min",
        },
        {
          number: 1.2,
          name: "New Keys: Home row",
          duration: "3 - 5 min",
        },
        {
          number: 1.3,
          name: "Understanding results",
          duration: "3 min",
        },
        {
          number: 1.4,
          name: "Key Drill",
          duration: "3 - 5 min",
        },
        {
          number: 1.5,
          name: "Tip: Typing tests",
          duration: "3min",
        },
        {
          number: 1.6,
          name: "Word Drill",
          duration: "3 - 5 min",
        },
        {
          number: 1.7,
          name: "Paragraph Drill",
          duration: "3 - 5 min",
        },
      ],
    },
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
  ],
};
