export const content = {
  // --------------------------------------------------------
  // BASIC INFO
  // --------------------------------------------------------
  friendName: "[NAME]",
  birthdayDate: "yesterday",
  
  // --------------------------------------------------------
  // MESSAGES
  // --------------------------------------------------------
  mainMessage: "I know this is a day late... [Insert your real birthday message here. Keep it authentic.]",
  finalMessage: "[Insert your final private message here. What do you want to say before the experience ends?]",
  
  // --------------------------------------------------------
  // REAL MEMORIES (Chapter 04)
  // Ensure the images exist in /public/memories/
  // Do NOT invent stories. If you don't have a story, use a neutral placeholder.
  // --------------------------------------------------------
  memories: [
    {
      id: 1,
      image: "/memories/IMG_20230531_172231.jpg",
      title: "[Memory Title]",
      story: "One of those moments that deserves a place here.",
      date: "[Optional Date]",
      location: "[Optional Location]"
    },
    {
      id: 2,
      image: "/memories/IMG-20231225-WA0014.jpg",
      title: "[Memory Title]",
      story: "This one deserves to be remembered.",
      date: "[Optional Date]",
      location: "[Optional Location]"
    },
    {
      id: 3,
      image: "/memories/IMG-20231225-WA0021.jpg",
      title: "[Memory Title]",
      story: "Another moment we captured.",
      date: "[Optional Date]",
      location: "[Optional Location]"
    }
  ],
  
  // --------------------------------------------------------
  // FUN QUIZ (Chapter 05)
  // Use real facts. No fake trivia.
  // --------------------------------------------------------
  quizQuestions: [
    {
      question: "[Insert a real question about your friendship]",
      options: ["[Option A]", "[Option B]", "[Option C]"],
      correctAnswer: 0
    },
    {
      question: "[Insert another real question]",
      options: ["[Option A]", "[Option B]", "[Option C]"],
      correctAnswer: 1
    }
  ],
  
  // --------------------------------------------------------
  // FRIENDSHIP SENTIMENTS (Chapter 06)
  // Short, genuine lines about your friendship.
  // --------------------------------------------------------
  friendshipMessages: [
    "You've been there.",
    "You've listened.",
    "We've laughed at things nobody else would understand.",
    "We're still here."
  ],
  
  // --------------------------------------------------------
  // THINGS I NEVER SAY (Chapter 07)
  // Genuine statements of appreciation.
  // --------------------------------------------------------
  thingsINeverSay: [
    "You're someone I can count on.",
    "Some of my favorite memories happened without us planning them.",
    "I hope you realize how much the little things matter."
  ],
  
  // --------------------------------------------------------
  // DISTANCE (Chapter 08)
  // --------------------------------------------------------
  distanceLocations: {
    point1: "[Your Location]",
    point2: "[His Location]"
  },
  
  // --------------------------------------------------------
  // TIMELINE (Chapter 09)
  // Real photos and real milestones.
  // --------------------------------------------------------
  timeline: [
    {
      year: "[Year]",
      title: "[Milestone Title]",
      description: "One of those moments.",
      image: "/memories/IMG_20230531_172205.jpg"
    },
    {
      year: "[Year]",
      title: "[Milestone Title]",
      description: "This one deserves to be remembered.",
      image: "/memories/1705413217201.jpg"
    },
    {
      year: "Now",
      title: "Still Here",
      description: "And the story continues.",
      image: "/memories/IMG-20231225-WA0002.jpg"
    }
  ],
  
  // --------------------------------------------------------
  // AUDIO
  // --------------------------------------------------------
  optionalMusic: "/music.mp3"
};
