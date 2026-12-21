window.ALL_VOLUMES = [
  {
    id: "vol1", volLabel: "Vol. 01", theme: "sky", channel: "Real News",
    videoId: "6_9C578bLWA", videoTitle: "Which Insect Would You Pick?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Kids vote on the Insect of the Year, from butterflies carrying pollen to ladybugs with spots.",
    title: "Which Insect Would You Pick?",
    words: [
      { num: 1, word: "catch", role: "Thinker Word", pos: "verb", meaning: "to get and hold a moving thing", hint: "Opp: drop / let go" },
      { num: 2, word: "insect", role: "Thinker Word", pos: "noun", meaning: "a small animal with six legs", hint: "Group: ant, bee, beetle" },
      { num: 3, word: "hurt", role: "Thinker Word", pos: "verb", meaning: "to stop plants from growing well or make them sick", hint: "Opp: help / heal" },
      { num: 4, word: "pollen", role: "Thinker Word", pos: "noun", meaning: "powder in flowers that helps make seeds", hint: "Also: carried by bees & butterflies" },
      { num: 5, word: "spot", role: "Thinker Word", pos: "noun", meaning: "a small dot", hint: "Syn: dot / mark" },
      { num: 6, word: "butterfly", role: "Story Word", pos: "noun", meaning: "an insect with big, bright wings", hint: "Also: visits flowers" },
      { num: 7, word: "ladybug", role: "Story Word", pos: "noun", meaning: "a small beetle that helps plants", hint: "Also: eats plant bugs" },
      { num: 8, word: "flower", role: "Story Word", pos: "noun", meaning: "the colorful part of a plant", hint: "Also: holds pollen" }
    ],
    quiz: [
      { id: "Q1", target: "catch", type: "Direct", context: "Some people like to <u>catch</u> bugs.", prompt: "What does <u>catch</u> mean?", choices: { A: "To get and hold a moving thing", B: "To paint a wall", C: "To hide under a bed", D: "To dig a hole" }, ans: "A", hint: "get and hold" },
      { id: "Q2", target: "insect", type: "Direct", context: "Students pick the <u>insect</u> of the year.", prompt: "What is an <u>insect</u>?", choices: { A: "A big truck", B: "A small animal with six legs", C: "A tall tree", D: "A glass cup" }, ans: "B", hint: "six legs" },
      { id: "Q3", target: "hurt", type: "Paraphrase", context: "Ladybugs eat bugs that <u>hurt</u> plants.", prompt: "To <u>hurt</u> plants means ---.", choices: { A: "water them gently", B: "give them sunshine", C: "make them sick or stop growth", D: "plant new seeds" }, ans: "C", hint: "harm plants" },
      { id: "Q4", target: "pollen", type: "Blank", context: "Butterflies carry _____ from flower to flower.", prompt: "Choose the best word to fill in the blank.", choices: { A: "spots", B: "noise", C: "coats", D: "pollen" }, ans: "D", hint: "flower powder" },
      { id: "Q5", target: "spot", type: "Synonym", context: "The ladybug gets brown <u>spots</u>.", prompt: "Another word for <u>spot</u> is ---.", choices: { A: "cloud", B: "dot", C: "leaf", D: "wing" }, ans: "B", hint: "small mark" },
      { id: "Q6", target: "butterfly", type: "Inference", context: "Look at the big, pretty <u>butterfly</u>.", prompt: "A <u>butterfly</u> can ---.", choices: { A: "fly to flowers", B: "drive a bus", C: "ring a bell", D: "bake bread" }, ans: "A", hint: "wings" },
      { id: "Q7", target: "ladybug", type: "Direct", context: "The small <u>ladybug</u> helps plants.", prompt: "What is a <u>ladybug</u>?", choices: { A: "A fish", B: "A chair", C: "A small beetle", D: "A hat" }, ans: "C", hint: "helpful bug" },
      { id: "Q8", target: "flower", type: "Paraphrase", context: "Pollen is inside a <u>flower</u>.", prompt: "What is a <u>flower</u>?", choices: { A: "A stone road", B: "A colorful part of a plant", C: "A metal box", D: "A winter coat" }, ans: "B", hint: "grows on plants" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "How does a butterfly help plants?", choices: { A: "It carries pollen from flower to flower", B: "It digs deep caves", C: "It builds nests", D: "It freezes water" }, ans: "A", hint: "Pollen makes new plants." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why does a ladybug help plants?", choices: { A: "It sleeps all day", B: "It eats bugs that hurt plants", C: "It hides the roots", D: "It blows wind" }, ans: "B", hint: "Eats harmful bugs." }
    ],
    retell: ["Kids pick Insect of the Year", "Butterflies move pollen", "Ladybugs eat plant bugs"],
    bonusWords: [
      { id: "B1", word: "beetle", role: "Bonus", pos: "noun", meaning: "hard-shelled insect", hint: "Group: insect" },
      { id: "B2", word: "garden", role: "Bonus", pos: "noun", meaning: "yard with plants", hint: "Also: outdoor space" },
      { id: "B3", word: "seed", role: "Bonus", pos: "noun", meaning: "part that grows a plant", hint: "Also: planted in soil" },
      { id: "B4", word: "vote", role: "Bonus", pos: "verb", meaning: "pick your choice", hint: "Syn: choose" }
    ],
    bonusQuiz: [
      { id: "B1", target: "beetle", type: "Bonus", context: "A <u>beetle</u> crawls on leaves.", prompt: "What is a <u>beetle</u>?", choices: { A: "A hard-shelled bug", B: "A cloud", C: "A spoon", D: "A shoe" }, ans: "A", hint: "insect" },
      { id: "B2", target: "garden", type: "Bonus", context: "Bugs live in the <u>garden</u>.", prompt: "What is a <u>garden</u>?", choices: { A: "Train station", B: "Yard with plants", C: "Movie screen", D: "Oven" }, ans: "B", hint: "plants" },
      { id: "B3", target: "seed", type: "Bonus", context: "Pollen helps make a <u>seed</u>.", prompt: "What does a <u>seed</u> do?", choices: { A: "Rings", B: "Melts", C: "Can grow a new plant", D: "Reads" }, ans: "C", hint: "new plant" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Ladybug color change.", prompt: "What color is the ladybug at first?", choices: { A: "Black", B: "Yellow", C: "Blue", D: "White" }, ans: "B", hint: "Before brown spots." }
    ]
  },
  {
    id: "vol11", volLabel: "Vol. 11", theme: "sky", channel: "BBC Newsround",
    videoId: "NEwOUxIfSKA", videoTitle: "Why I Love Making Miniature Food!",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/DEC 3rd Week(11~15)/ (파일 앱에서 재생)",
    summary: "Arabella shapes tiny rainbow cakes and cherry pies using modelling clay, a needle, and a toothbrush.",
    title: "Which Tiny Food Would You Make?",
    words: [
      { num: 1, word: "dollhouse", role: "Thinker Word", pos: "noun", meaning: "a small toy house for dolls", hint: "Also: mini home" },
      { num: 2, word: "tiny", role: "Thinker Word", pos: "adj.", meaning: "very small", hint: "Opp: huge / giant" },
      { num: 3, word: "real", role: "Thinker Word", pos: "adj.", meaning: "not fake or made up", hint: "Opp: fake / pretend" },
      { num: 4, word: "toothbrush", role: "Thinker Word", pos: "noun", meaning: "a small brush used to clean teeth", hint: "Also: texture tool" },
      { num: 5, word: "sprinkles", role: "Thinker Word", pos: "noun", meaning: "tiny pieces of candy used to decorate food", hint: "Also: cake topping" },
      { num: 6, word: "videos", role: "Story Word", pos: "noun", meaning: "moving pictures you can watch on a screen", hint: "Also: clips" },
      { num: 7, word: "rainbow", role: "Story Word", pos: "noun", meaning: "a band of bright colors in the sky", hint: "Also: colorful arc" },
      { num: 8, word: "different", role: "Story Word", pos: "adj.", meaning: "not the same", hint: "Opp: same / alike" }
    ],
    quiz: [
      { id: "Q1", target: "dollhouse", type: "Paraphrase", context: "When Arabella was little, she played with her mom's <u>dollhouse</u>.", prompt: "What is a <u>dollhouse</u>?", choices: { A: "A small toy house made for dolls", B: "A big oven in a bakery", C: "A real castle with tall gates", D: "A backpack for school books" }, ans: "A", hint: "a small toy house for dolls" },
      { id: "Q2", target: "tiny", type: "Synonym", context: "Arabella loves <u>tiny</u> things.", prompt: "What is another word for <u>tiny</u>?", choices: { A: "Huge", B: "Heavy", C: "Loud", D: "Very small" }, ans: "D", hint: "very small" },
      { id: "Q3", target: "real", type: "Synonym", context: "She adds details to make cherry pies look <u>real</u>.", prompt: "If something looks <u>real</u>, it is ---.", choices: { A: "broken into bits", B: "not fake or pretend", C: "too dark to see", D: "very wet and cold" }, ans: "B", hint: "not fake or pretend" },
      { id: "Q4", target: "toothbrush", type: "Direct", context: "She uses a <u>toothbrush</u> on tiny pies.", prompt: "What is a <u>toothbrush</u>?", choices: { A: "A soup spoon", B: "A hair comb", C: "A small brush used to clean teeth", D: "A hand towel" }, ans: "C", hint: "a small brush used to clean teeth" },
      { id: "Q5", target: "sprinkles", type: "Inference", context: "Her tiny cake has sweet <u>sprinkles</u> on top.", prompt: "What are <u>sprinkles</u> used for?", choices: { A: "Washing dishes", B: "Decorating food with tiny bits of candy", C: "Drawing maps", D: "Fixing bikes" }, ans: "B", hint: "tiny bits of candy on treats" },
      { id: "Q6", target: "videos", type: "Paraphrase", context: "She made fun <u>videos</u> for kids.", prompt: "What are <u>videos</u>?", choices: { A: "Quiet books", B: "Warm hats", C: "Metal pans", D: "Moving pictures on a screen" }, ans: "D", hint: "moving pictures you watch" },
      { id: "Q7", target: "rainbow", type: "Direct", context: "Her first tiny food was a <u>rainbow</u> cake.", prompt: "What is a <u>rainbow</u>?", choices: { A: "A white cloud", B: "A band of bright colors in the sky", C: "A round ball", D: "A brown box" }, ans: "B", hint: "colors in the sky" },
      { id: "Q8", target: "different", type: "Inference", context: "Tiny cakes are <u>different</u> from big cakes.", prompt: "If two cakes are <u>different</u>, they are ---.", choices: { A: "not the same", B: "the exact same size", C: "in one pan", D: "for one dog" }, ans: "A", hint: "not the same" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What was the very first tiny food Arabella made?", choices: { A: "A cheese pizza", B: "A bowl of soup", C: "A rainbow cake", D: "A red apple pie" }, ans: "C", hint: "A colorful cake." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why does Arabella use a toothbrush on tiny cherry pies?", choices: { A: "To make the pies look real", B: "To brush seeds", C: "To eat fast", D: "To wash hands" }, ans: "A", hint: "Texture marks on crust." }
    ],
    retell: ["Played with mom's dollhouse", "Made a tiny rainbow cake first", "Used a toothbrush for real texture"],
    bonusWords: [
      { id: "B1", word: "miniature", role: "Bonus", pos: "adj.", meaning: "very small copy", hint: "Syn: tiny" },
      { id: "B2", word: "clay", role: "Bonus", pos: "noun", meaning: "soft stuff shaped by hand", hint: "Also: craft material" },
      { id: "B3", word: "bake", role: "Bonus", pos: "verb", meaning: "cook in a hot oven", hint: "Also: oven heat" },
      { id: "B4", word: "hobby", role: "Bonus", pos: "noun", meaning: "fun free-time activity", hint: "Also: pastime" }
    ],
    bonusQuiz: [
      { id: "B1", target: "miniature", skill: "Synonym", type: "Bonus", context: "She shapes <u>miniature</u> pies.", prompt: "Another word for <u>miniature</u>?", choices: { A: "Heavy", B: "Giant", C: "Noisy", D: "Tiny" }, ans: "D", hint: "very small" },
      { id: "B2", target: "clay", skill: "Direct", type: "Bonus", context: "She shapes colorful <u>clay</u>.", prompt: "What is <u>clay</u>?", choices: { A: "Soft stuff shaped by hand", B: "River water", C: "Hard metal", D: "Paper" }, ans: "A", hint: "soft stuff you shape" },
      { id: "B3", target: "bake", skill: "Direct", type: "Bonus", context: "Pies go in the oven to <u>bake</u>.", prompt: "What does <u>bake</u> mean?", choices: { A: "Freeze", B: "Cut", C: "Cook in a hot oven", D: "Hide" }, ans: "C", hint: "hot oven" },
      { id: "B4", target: "Video Check!", skill: "Video Check!", type: "Bonus", context: "Hot tray warning.", prompt: "What tool does she warn you to use for a hot pie?", choices: { A: "Bare fingers", B: "Tweezers", C: "Big spoon", D: "Ruler" }, ans: "B", hint: "Metal grabbing tool." }
    ]
  }
];
