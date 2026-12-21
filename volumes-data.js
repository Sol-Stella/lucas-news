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
    id: "vol2", volLabel: "Vol. 02", theme: "peach", channel: "Real News",
    videoId: "1ZLecn2qBpU", videoTitle: "Which Toy Is Safer?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Workers found bad chemicals in some squishy toys and warn kids to check labels and tell adults.",
    title: "Which Toy Is Safer?",
    words: [
      { num: 1, word: "squishy", role: "Thinker Word", pos: "adj.", meaning: "soft and easy to press", hint: "Opp: hard / firm" },
      { num: 2, word: "chemical", role: "Thinker Word", pos: "noun", meaning: "a material used to make things, like soap", hint: "Also: needs safety check" },
      { num: 3, word: "label", role: "Thinker Word", pos: "noun", meaning: "a tag or sticker with information", hint: "Syn: tag" },
      { num: 4, word: "warning", role: "Thinker Word", pos: "noun", meaning: "words or a sign that tell you about danger", hint: "Syn: alert" },
      { num: 5, word: "sticky", role: "Thinker Word", pos: "adj.", meaning: "like glue; hard to pull off", hint: "Opp: dry / smooth" },
      { num: 6, word: "safe", role: "Story Word", pos: "adj.", meaning: "not able to hurt you", hint: "Opp: dangerous" },
      { num: 7, word: "pack", role: "Story Word", pos: "noun", meaning: "a box or bag holding things", hint: "Syn: package" },
      { num: 8, word: "smell", role: "Story Word", pos: "noun", meaning: "what you notice with your nose", hint: "Syn: odor / scent" }
    ],
    quiz: [
      { id: "Q1", target: "squishy", type: "Direct", context: "Many kids like <u>squishy</u> toys.", prompt: "<u>Squishy</u> means ---.", choices: { A: "soft and easy to press", B: "hard like stone", C: "very loud", D: "freezing cold" }, ans: "A", hint: "press softly" },
      { id: "Q2", target: "chemical", type: "Direct", context: "Bad <u>chemicals</u> were in some toys.", prompt: "What is a <u>chemical</u>?", choices: { A: "A song", B: "A material used to make things", C: "A toy car", D: "A tree" }, ans: "B", hint: "material" },
      { id: "Q3", target: "label", type: "Blank", context: "The first pack has a _____ with a name.", prompt: "Choose the best word to fill in the blank.", choices: { A: "cloud", B: "song", C: "label", D: "wheel" }, ans: "C", hint: "sticker" },
      { id: "Q4", target: "warning", type: "Paraphrase", context: "Read every <u>warning</u>.", prompt: "A <u>warning</u> tells you about ---.", choices: { A: "birthdays", B: "danger", C: "recipes", D: "colors" }, ans: "B", hint: "stay safe" },
      { id: "Q5", target: "sticky", type: "Synonym", context: "Stop if a toy feels <u>sticky</u>.", prompt: "Another word for <u>sticky</u> is ---.", choices: { A: "dry", B: "gluey", C: "tiny", D: "flat" }, ans: "B", hint: "like glue" },
      { id: "Q6", target: "safe", type: "Paraphrase", context: "Are all toys <u>safe</u>?", prompt: "<u>Safe</u> means ---.", choices: { A: "will not hurt you", B: "very heavy", C: "broken", D: "expensive" }, ans: "A", hint: "no harm" },
      { id: "Q7", target: "pack", type: "Direct", context: "Look at two toy <u>packs</u>.", prompt: "What is a <u>pack</u>?", choices: { A: "A box or bag", B: "A river", C: "A hat", D: "A hill" }, ans: "A", hint: "container" },
      { id: "Q8", target: "smell", type: "Inference", context: "Strong chemical <u>smell</u>.", prompt: "You notice a <u>smell</u> with your ---.", choices: { A: "knees", B: "nose", C: "elbows", D: "toes" }, ans: "B", hint: "odor" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why did workers take some toys out of stores?", choices: { A: "They were too big", B: "Bad chemicals could hurt people", C: "They were blue", D: "Nobody liked boxes" }, ans: "B", hint: "Safety risk." },
      { id: "Q10", skill: "Key Detail", type: "News Check", context: "", prompt: "What should you do if a toy smells strong or feels sticky?", choices: { A: "Keep playing", B: "Stop playing and tell mom or dad", C: "Put it in water", D: "Hide it in bed" }, ans: "B", hint: "Ask an adult." }
    ],
    retell: ["Bad chemicals in toys", "Check labels & warnings", "Stop and tell parents"],
    bonusWords: [
      { id: "B1", word: "test", role: "Bonus", pos: "verb", meaning: "check for safety", hint: "Syn: check" },
      { id: "B2", word: "remove", role: "Bonus", pos: "verb", meaning: "take out of store", hint: "Opp: keep / add" },
      { id: "B3", word: "alert", role: "Bonus", pos: "noun", meaning: "warn people", hint: "Syn: notice" },
      { id: "B4", word: "adult", role: "Bonus", pos: "noun", meaning: "grown-up helper", hint: "Opp: child" }
    ],
    bonusQuiz: [
      { id: "B1", target: "test", type: "Bonus", context: "Labs <u>test</u> toys.", prompt: "To <u>test</u> means to ---.", choices: { A: "check", B: "eat", C: "sleep", D: "throw" }, ans: "A", hint: "inspect" },
      { id: "B2", target: "remove", type: "Bonus", context: "<u>Remove</u> unsafe toys.", prompt: "<u>Remove</u> means ---.", choices: { A: "paint", B: "take away", C: "hug", D: "count" }, ans: "B", hint: "pull off shelves" },
      { id: "B3", target: "alert", type: "Bonus", context: "An <u>alert</u> warns kids.", prompt: "An <u>alert</u> is a ---.", choices: { A: "pillow", B: "warning", C: "spoon", D: "map" }, ans: "B", hint: "notice" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Toy pack check.", prompt: "Which pack gives more info?", choices: { A: "No label", B: "Pack with label", C: "Empty box", D: "Wet bag" }, ans: "B", hint: "Has name and warnings." }
    ]
  },
  {
    id: "vol3", volLabel: "Vol. 03", theme: "mint", channel: "Real News",
    videoId: "41MoE6_jQx0", videoTitle: "Will We Ride in a Flying Car?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Elon Musk showed a Tesla flying car that lifts up and lands softly, though it cannot drive on roads yet.",
    title: "Will We Ride in a Flying Car?",
    words: [
      { num: 1, word: "flying", role: "Thinker Word", pos: "adj.", meaning: "moving through the air", hint: "Opp: grounded" },
      { num: 2, word: "land", role: "Thinker Word", pos: "verb", meaning: "to come down from the air onto the ground", hint: "Opp: take off" },
      { num: 3, word: "invitation", role: "Thinker Word", pos: "noun", meaning: "a message asking you to come or do something", hint: "Also: RSVP / ask" },
      { num: 4, word: "road", role: "Thinker Word", pos: "noun", meaning: "where cars and buses go", hint: "Syn: street" },
      { num: 5, word: "ride", role: "Thinker Word", pos: "verb", meaning: "to go in a car or on a bus", hint: "Also: travel inside" },
      { num: 6, word: "lift", role: "Story Word", pos: "verb", meaning: "go up into the air", hint: "Opp: lower / drop" },
      { num: 7, word: "softly", role: "Story Word", pos: "adv.", meaning: "gently with no hard bump", hint: "Opp: harshly / loudly" },
      { num: 8, word: "family", role: "Story Word", pos: "noun", meaning: "people who live and care together", hint: "Also: household" }
    ],
    quiz: [
      { id: "Q1", target: "flying", type: "Direct", context: "Tesla showed a <u>flying</u> car.", prompt: "<u>Flying</u> means ---.", choices: { A: "moving through the air", B: "sinking deep", C: "sleeping", D: "locking" }, ans: "A", hint: "in the sky" },
      { id: "Q2", target: "land", type: "Direct", context: "The car can turn and <u>land</u> softly.", prompt: "To <u>land</u> means to ---.", choices: { A: "wash", B: "come down to the ground", C: "bark", D: "erase" }, ans: "B", hint: "touch down" },
      { id: "Q3", target: "invitation", type: "Blank", context: "Your family needs an _____ from Tesla.", prompt: "Choose the best word to fill in the blank.", choices: { A: "umbrella", B: "invitation", C: "apple", D: "eraser" }, ans: "B", hint: "invite message" },
      { id: "Q4", target: "road", type: "Paraphrase", context: "Cars drive on the <u>road</u>.", prompt: "What is a <u>road</u>?", choices: { A: "A path for cars and buses", B: "A tall hat", C: "A soup bowl", D: "A cloud" }, ans: "A", hint: "street" },
      { id: "Q5", target: "ride", type: "Synonym", context: "Will you <u>ride</u> to school?", prompt: "To <u>ride</u> here means to ---.", choices: { A: "travel in a car", B: "paint a fence", C: "sweep", D: "dig" }, ans: "A", hint: "go inside" },
      { id: "Q6", target: "lift", type: "Paraphrase", context: "The car can <u>lift</u> up.", prompt: "<u>Lift</u> means ---.", choices: { A: "go up", B: "melt", C: "hide", D: "break" }, ans: "A", hint: "rise" },
      { id: "Q7", target: "softly", type: "Inference", context: "It lands <u>softly</u>.", prompt: "<u>Softly</u> means ---.", choices: { A: "with a loud crash", B: "gently with no hard bump", C: "in the dark", D: "backwards" }, ans: "B", hint: "gentle" },
      { id: "Q8", target: "family", type: "Direct", context: "Can your <u>family</u> buy one?", prompt: "What is a <u>family</u>?", choices: { A: "A metal box", B: "People who care together", C: "A traffic light", D: "A tire" }, ans: "B", hint: "relatives" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What can the flying car NOT do yet?", choices: { A: "Go up", B: "Drive on the road to school", C: "Turn", D: "Land" }, ans: "B", hint: "Not for roads yet." },
      { id: "Q10", skill: "Key Detail", type: "News Check", context: "", prompt: "When does Tesla want to start making flying cars?", choices: { A: "2028", B: "1990", C: "Yesterday", D: "Next minute" }, ans: "A", hint: "Check the last card." }
    ],
    retell: ["Car lifted in air", "Can't drive roads yet", "Plan for 2028"],
    bonusWords: [
      { id: "B1", word: "hover", role: "Bonus", pos: "verb", meaning: "stay in the air", hint: "Syn: float" },
      { id: "B2", word: "future", role: "Bonus", pos: "noun", meaning: "time ahead", hint: "Opp: past" },
      { id: "B3", word: "pilot", role: "Bonus", pos: "noun", meaning: "person who flies", hint: "Also: aircraft driver" },
      { id: "B4", word: "range", role: "Bonus", pos: "noun", meaning: "distance it goes", hint: "Also: travel limit" }
    ],
    bonusQuiz: [
      { id: "B1", target: "hover", type: "Bonus", context: "The car can <u>hover</u>.", prompt: "<u>Hover</u> means ---.", choices: { A: "float in air", B: "dig mud", C: "sleep", D: "bake" }, ans: "A", hint: "stay up" },
      { id: "B2", target: "future", type: "Bonus", context: "In the <u>future</u>.", prompt: "<u>Future</u> is ---.", choices: { A: "time ahead", B: "yesterday", C: "a spoon", D: "a sock" }, ans: "A", hint: "later" },
      { id: "B3", target: "pilot", type: "Bonus", context: "A <u>pilot</u> guides flight.", prompt: "Who is a <u>pilot</u>?", choices: { A: "Someone who flies", B: "A baker", C: "A painter", D: "A gardener" }, ans: "A", hint: "air driver" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Demo check.", prompt: "Where did the car go first?", choices: { A: "Under water", B: "Up in the air", C: "Into a cave", D: "On a train" }, ans: "B", hint: "Lifted up." }
    ]
  },
  {
    id: "vol4", volLabel: "Vol. 04", theme: "lavender", channel: "Real News",
    videoId: "ZhDUKcQ5rTU", videoTitle: "Why Was Bukangi in a Canal?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "A shark named Bukangi swam into a canal in Busan and had trouble finding the sea.",
    title: "Why Was Bukangi in a Canal?",
    words: [
      { num: 1, word: "light", role: "Thinker Word", pos: "noun", meaning: "what helps us see", hint: "Opp: dark" },
      { num: 2, word: "noise", role: "Thinker Word", pos: "noun", meaning: "a loud sound", hint: "Opp: quiet / silence" },
      { num: 3, word: "get lost", role: "Thinker Word", pos: "verb phrase", meaning: "not know the way", hint: "Opp: find the way" },
      { num: 4, word: "canal", role: "Thinker Word", pos: "noun", meaning: "a water path made by people", hint: "Also: connects to sea" },
      { num: 5, word: "stuck", role: "Thinker Word", pos: "adj.", meaning: "not able to get out", hint: "Syn: trapped" },
      { num: 6, word: "shark", role: "Story Word", pos: "noun", meaning: "a large fish that swims in the sea", hint: "Group: sea animal" },
      { num: 7, word: "boat", role: "Story Word", pos: "noun", meaning: "a craft that floats on water", hint: "Group: water vehicle" },
      { num: 8, word: "net", role: "Story Word", pos: "noun", meaning: "woven rope used to catch or guide", hint: "Also: rescue gear" }
    ],
    quiz: [
      { id: "Q1", target: "light", type: "Direct", context: "Bright <u>lights</u> shone on water.", prompt: "What is <u>light</u>?", choices: { A: "What helps us see", B: "A warm hat", C: "A dry leaf", D: "A chair" }, ans: "A", hint: "brightness" },
      { id: "Q2", target: "noise", type: "Direct", context: "Loud <u>noise</u> filled the area.", prompt: "What is <u>noise</u>?", choices: { A: "A loud sound", B: "A picture", C: "A sandwich", D: "A stamp" }, ans: "A", hint: "sound" },
      { id: "Q3", target: "get lost", type: "Blank", context: "Lights and noise might make Bukangi _____.", prompt: "Choose the best word to fill in the blank.", choices: { A: "sleep", B: "get lost", C: "write", D: "cook" }, ans: "B", hint: "lose the way" },
      { id: "Q4", target: "canal", type: "Paraphrase", context: "The shark was in a <u>canal</u>.", prompt: "What is a <u>canal</u>?", choices: { A: "A water path made by people", B: "A snowy hill", C: "A train track", D: "A school bus" }, ans: "A", hint: "man-made waterway" },
      { id: "Q5", target: "stuck", type: "Synonym", context: "Bukangi was <u>stuck</u> inside.", prompt: "<u>Stuck</u> means ---.", choices: { A: "unable to get out", B: "flying high", C: "dry", D: "sleeping" }, ans: "A", hint: "trapped" },
      { id: "Q6", target: "shark", type: "Direct", context: "A three-meter <u>shark</u>.", prompt: "What is a <u>shark</u>?", choices: { A: "A sea fish", B: "A bird", C: "A car", D: "A book" }, ans: "A", hint: "ocean animal" },
      { id: "Q7", target: "boat", type: "Paraphrase", context: "People used <u>boats</u>.", prompt: "A <u>boat</u> ---.", choices: { A: "floats on water", B: "digs tunnels", C: "bakes pies", D: "rings" }, ans: "A", hint: "water vehicle" },
      { id: "Q8", target: "net", type: "Inference", context: "Helpers brought a <u>net</u>.", prompt: "A <u>net</u> is made of ---.", choices: { A: "woven ropes", B: "ice cubes", C: "paper clips", D: "sand" }, ans: "A", hint: "mesh" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "Where is Bukangi's home?", choices: { A: "The sea", B: "A desert", C: "A treehouse", D: "A parking lot" }, ans: "A", hint: "Ocean." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "What did people try to help Bukangi?", choices: { A: "Boats and a net", B: "Bicycles", C: "Kites", D: "Blankets" }, ans: "A", hint: "Rescue tools." }
    ],
    retell: ["Shark entered Busan canal", "Stuck inside waterway", "Boats & net tried to help"],
    bonusWords: [
      { id: "B1", word: "rescue", role: "Bonus", pos: "verb", meaning: "save from trouble", hint: "Syn: save" },
      { id: "B2", word: "harbor", role: "Bonus", pos: "noun", meaning: "sheltered water", hint: "Also: near shore" },
      { id: "B3", word: "current", role: "Bonus", pos: "noun", meaning: "moving water", hint: "Also: flow" },
      { id: "B4", word: "ocean", role: "Bonus", pos: "noun", meaning: "huge salt sea", hint: "Syn: sea" }
    ],
    bonusQuiz: [
      { id: "B1", target: "rescue", type: "Bonus", context: "Workers <u>rescue</u> animals.", prompt: "<u>Rescue</u> means ---.", choices: { A: "save", B: "paint", C: "drop", D: "ignore" }, ans: "A", hint: "help out" },
      { id: "B2", target: "harbor", type: "Bonus", context: "Boats rest in the <u>harbor</u>.", prompt: "A <u>harbor</u> is ---.", choices: { A: "water by shore", B: "desert sand", C: "mountain peak", D: "library" }, ans: "A", hint: "port area" },
      { id: "B3", target: "current", type: "Bonus", context: "Strong <u>current</u>.", prompt: "<u>Current</u> here means ---.", choices: { A: "moving water", B: "a hat", C: "a song", D: "a stone" }, ans: "A", hint: "flow" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Size check.", prompt: "About how long was Bukangi?", choices: { A: "3 meters", B: "30 meters", C: "10 centimeters", D: "100 meters" }, ans: "A", hint: "Around three meters." }
    ]
  },
  {
    id: "vol5", volLabel: "Vol. 05", theme: "sky", channel: "Real News",
    videoId: "MNUQukRUJLI", videoTitle: "Who Can Rebecca's Blanket Help?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Rebecca won a prize for a sun-powered blanket idea that helps people stay warm outside.",
    title: "Who Can Rebecca's Blanket Help?",
    words: [
      { num: 1, word: "blanket", role: "Thinker Word", pos: "noun", meaning: "a soft cover that keeps you warm", hint: "Also: bedding" },
      { num: 2, word: "power", role: "Thinker Word", pos: "noun", meaning: "energy that makes things work", hint: "Syn: energy" },
      { num: 3, word: "prize", role: "Thinker Word", pos: "noun", meaning: "something you get for winning a contest", hint: "Syn: award" },
      { num: 4, word: "heat", role: "Thinker Word", pos: "verb", meaning: "to make something warm or hot", hint: "Opp: cool / freeze" },
      { num: 5, word: "wrap", role: "Thinker Word", pos: "verb", meaning: "to put something around a person or thing", hint: "Also: cover" },
      { num: 6, word: "sun", role: "Story Word", pos: "noun", meaning: "the bright star that gives light and warmth", hint: "Also: solar source" },
      { num: 7, word: "idea", role: "Story Word", pos: "noun", meaning: "a new thought or plan", hint: "Syn: plan" },
      { num: 8, word: "team", role: "Story Word", pos: "noun", meaning: "a group working together", hint: "Syn: crew" }
    ],
    quiz: [
      { id: "Q1", target: "blanket", type: "Direct", context: "A <u>blanket</u> keeps people warm.", prompt: "What is a <u>blanket</u>?", choices: { A: "A soft cover", B: "A pair of shoes", C: "A spoon", D: "A window" }, ans: "A", hint: "cozy cover" },
      { id: "Q2", target: "power", type: "Direct", context: "The blanket needs <u>power</u>.", prompt: "<u>Power</u> is ---.", choices: { A: "energy that makes things work", B: "a crayon", C: "a plate", D: "a pillow" }, ans: "A", hint: "energy" },
      { id: "Q3", target: "prize", type: "Blank", context: "Rebecca's blanket plan won a _____!", prompt: "Choose the best word to fill in the blank.", choices: { A: "prize", B: "sock", C: "tooth", D: "cloud" }, ans: "A", hint: "contest award" },
      { id: "Q4", target: "heat", type: "Paraphrase", context: "Sun power <u>heats</u> the blanket.", prompt: "To <u>heat</u> means to ---.", choices: { A: "make warm or hot", B: "freeze solid", C: "erase", D: "fold" }, ans: "A", hint: "warm up" },
      { id: "Q5", target: "wrap", type: "Synonym", context: "<u>Wrap</u> the blanket around you.", prompt: "<u>Wrap</u> means ---.", choices: { A: "put around", B: "throw far", C: "break", D: "wash" }, ans: "A", hint: "cover" },
      { id: "Q6", target: "sun", type: "Direct", context: "Power from the <u>sun</u>.", prompt: "The <u>sun</u> gives ---.", choices: { A: "light and warmth", B: "snow", C: "paper", D: "traffic" }, ans: "A", hint: "daytime sky" },
      { id: "Q7", target: "idea", type: "Paraphrase", context: "Rebecca had a smart <u>idea</u>.", prompt: "An <u>idea</u> is a ---.", choices: { A: "thought or plan", B: "hammer", C: "bucket", D: "rug" }, ans: "A", hint: "in your mind" },
      { id: "Q8", target: "team", type: "Inference", context: "A <u>team</u> built the blanket.", prompt: "A <u>team</u> works ---.", choices: { A: "together", B: "alone in silence", C: "only at night", D: "underwater" }, ans: "A", hint: "group" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Cause & Effect", type: "News Check", context: "", prompt: "What heats Rebecca's blanket?", choices: { A: "Power from the sun", B: "Ice cubes", C: "A fan", D: "Rain" }, ans: "A", hint: "Solar energy." },
      { id: "Q10", skill: "Main Idea", type: "News Check", context: "", prompt: "Who did Rebecca want to help?", choices: { A: "People cold outside with no home", B: "Robots in space", C: "Fish in ponds", D: "Cars" }, ans: "A", hint: "Stay warm." }
    ],
    retell: ["People cold outside", "Sun powers blanket", "Won UK prize & built"],
    bonusWords: [
      { id: "B1", word: "solar", role: "Bonus", pos: "adj.", meaning: "from the sun", hint: "Also: solar panel" },
      { id: "B2", word: "invent", role: "Bonus", pos: "verb", meaning: "make something new", hint: "Syn: create" },
      { id: "B3", word: "shelter", role: "Bonus", pos: "noun", meaning: "safe place to stay", hint: "Also: protection" },
      { id: "B4", word: "award", role: "Bonus", pos: "noun", meaning: "special prize", hint: "Syn: prize" }
    ],
    bonusQuiz: [
      { id: "B1", target: "solar", type: "Bonus", context: "<u>Solar</u> energy.", prompt: "<u>Solar</u> means ---.", choices: { A: "from the sun", B: "from ice", C: "from sand", D: "from wood" }, ans: "A", hint: "sunlight" },
      { id: "B2", target: "invent", type: "Bonus", context: "Kids <u>invent</u> tools.", prompt: "To <u>invent</u> is to ---.", choices: { A: "create something new", B: "sleep", C: "forget", D: "break" }, ans: "A", hint: "first time" },
      { id: "B3", target: "shelter", type: "Bonus", context: "Need <u>shelter</u> in cold.", prompt: "A <u>shelter</u> is ---.", choices: { A: "safe cover", B: "a balloon", C: "a coin", D: "a fork" }, ans: "A", hint: "protection" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Contest check.", prompt: "Where did the idea win?", choices: { A: "UK contest", B: "Moon race", C: "Toy store", D: "Zoo" }, ans: "A", hint: "United Kingdom." }
    ]
  },
  {
    id: "vol6", volLabel: "Vol. 06", theme: "peach", channel: "Real News",
    videoId: "HTjc_udQKrs", videoTitle: "Would You Buy a Used Gift?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "More people buy used gifts like books, toys, and sweaters to save money and keep items out of the trash.",
    title: "Would You Buy a Used Gift?",
    words: [
      { num: 1, word: "used", role: "Thinker Word", pos: "adj.", meaning: "had by someone before", hint: "Opp: brand-new" },
      { num: 2, word: "gift", role: "Thinker Word", pos: "noun", meaning: "something you give to someone", hint: "Syn: present" },
      { num: 3, word: "sweater", role: "Thinker Word", pos: "noun", meaning: "a warm top you wear", hint: "Group: clothing" },
      { num: 4, word: "cost", role: "Thinker Word", pos: "verb", meaning: "to be a certain price", hint: "Also: price" },
      { num: 5, word: "trash", role: "Thinker Word", pos: "noun", meaning: "things people throw away", hint: "Syn: garbage" },
      { num: 6, word: "save", role: "Story Word", pos: "verb", meaning: "keep money for later", hint: "Opp: spend" },
      { num: 7, word: "shop", role: "Story Word", pos: "noun", meaning: "a place to buy things", hint: "Syn: store" },
      { num: 8, word: "again", role: "Story Word", pos: "adv.", meaning: "one more time", hint: "Also: reuse" }
    ],
    quiz: [
      { id: "Q1", target: "used", type: "Direct", context: "A <u>used</u> toy had another owner.", prompt: "<u>Used</u> means ---.", choices: { A: "had by someone before", B: "brand new", C: "invisible", D: "frozen" }, ans: "A", hint: "second-hand" },
      { id: "Q2", target: "gift", type: "Direct", context: "Buy a <u>gift</u> for a friend.", prompt: "What is a <u>gift</u>?", choices: { A: "Something you give", B: "A road sign", C: "A puddle", D: "A brick" }, ans: "A", hint: "present" },
      { id: "Q3", target: "sweater", type: "Blank", context: "Wear a warm _____ in winter.", prompt: "Choose the best word to fill in the blank.", choices: { A: "sweater", B: "shovel", C: "carrot", D: "lamp" }, ans: "A", hint: "warm top" },
      { id: "Q4", target: "cost", type: "Paraphrase", context: "Used toys can <u>cost</u> less.", prompt: "<u>Cost</u> here means ---.", choices: { A: "price to buy", B: "color", C: "shape", D: "height" }, ans: "A", hint: "money amount" },
      { id: "Q5", target: "trash", type: "Synonym", context: "Keep toys out of the <u>trash</u>.", prompt: "Another word for <u>trash</u> is ---.", choices: { A: "garbage", B: "treasure", C: "music", D: "pillow" }, ans: "A", hint: "thrown away" },
      { id: "Q6", target: "save", type: "Paraphrase", context: "People <u>save</u> money.", prompt: "To <u>save</u> money means ---.", choices: { A: "keep from spending all", B: "burn it", C: "lose it", D: "hide in snow" }, ans: "A", hint: "keep" },
      { id: "Q7", target: "shop", type: "Direct", context: "Visit a <u>shop</u> for books.", prompt: "What is a <u>shop</u>?", choices: { A: "Store", B: "Cloud", C: "Mountain", D: "Pencil" }, ans: "A", hint: "buy items" },
      { id: "Q8", target: "again", type: "Inference", context: "Play with the toy <u>again</u>.", prompt: "<u>Again</u> means ---.", choices: { A: "one more time", B: "never", C: "underwater", D: "silently" }, ans: "A", hint: "repeat" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What can used shops have?", choices: { A: "Books, toys, and sweaters", B: "Spaceships", C: "Clouds", D: "Volcanoes" }, ans: "A", hint: "Check page text." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why do people buy used gifts?", choices: { A: "Save money and less trash", B: "They taste sweet", C: "They glow in dark", D: "They fly" }, ans: "A", hint: "Helpful reasons." }
    ],
    retell: ["Used gifts in UK", "Cost less & save money", "Less trash in bins"],
    bonusWords: [
      { id: "B1", word: "reuse", role: "Bonus", pos: "verb", meaning: "use once more", hint: "Also: recycle" },
      { id: "B2", word: "budget", role: "Bonus", pos: "noun", meaning: "money plan", hint: "Also: spending limit" },
      { id: "B3", word: "donate", role: "Bonus", pos: "verb", meaning: "give to help", hint: "Also: charity" },
      { id: "B4", word: "secondhand", role: "Bonus", pos: "adj.", meaning: "used before", hint: "Syn: used" }
    ],
    bonusQuiz: [
      { id: "B1", target: "reuse", type: "Bonus", context: "<u>Reuse</u> old boxes.", prompt: "<u>Reuse</u> means ---.", choices: { A: "use again", B: "break", C: "hide", D: "freeze" }, ans: "A", hint: "again" },
      { id: "B2", target: "budget", type: "Bonus", context: "Shop on a <u>budget</u>.", prompt: "A <u>budget</u> is ---.", choices: { A: "money plan", B: "a hat", C: "a dog", D: "a drum" }, ans: "A", hint: "spending guide" },
      { id: "B3", target: "donate", type: "Bonus", context: "<u>Donate</u> extra toys.", prompt: "To <u>donate</u> is to ---.", choices: { A: "give to help", B: "steal", C: "burn", D: "ignore" }, ans: "A", hint: "share" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Tag check.", prompt: "What price tag was shown on the bear?", choices: { A: "$3", B: "$100", C: "$50", D: "$0" }, ans: "A", hint: "Small price tag." }
    ]
  },
  {
    id: "vol7", volLabel: "Vol. 07", theme: "mint", channel: "Real News",
    videoId: "bm244ece_Ac", videoTitle: "Can a Kid Have a World Record?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Six-year-old Lian in China practices every day and set a world record with a puzzle cube.",
    title: "Can a Kid Have a World Record?",
    words: [
      { num: 1, word: "side", role: "Thinker Word", pos: "noun", meaning: "one flat part of a cube", hint: "Also: 6 sides on cube" },
      { num: 2, word: "grown-up", role: "Thinker Word", pos: "noun", meaning: "a person who is not a child", hint: "Opp: child / kid" },
      { num: 3, word: "cube", role: "Thinker Word", pos: "noun", meaning: "a toy with six sides", hint: "Group: 3D shape" },
      { num: 4, word: "practice", role: "Thinker Word", pos: "verb", meaning: "to do something again and again to get better", hint: "Also: train" },
      { num: 5, word: "record", role: "Thinker Word", pos: "noun", meaning: "the best time or score ever made", hint: "Also: top mark" },
      { num: 6, word: "color", role: "Story Word", pos: "noun", meaning: "red, blue, yellow, or green", hint: "Also: shade" },
      { num: 7, word: "fast", role: "Story Word", pos: "adj.", meaning: "taking very little time", hint: "Opp: slow" },
      { num: 8, word: "turn", role: "Story Word", pos: "verb", meaning: "spin or twist around", hint: "Syn: twist" }
    ],
    quiz: [
      { id: "Q1", target: "side", type: "Direct", context: "Turn the <u>sides</u> of the cube.", prompt: "What is a <u>side</u>?", choices: { A: "One flat part", B: "A loud song", C: "A soup spoon", D: "A raindrop" }, ans: "A", hint: "face of cube" },
      { id: "Q2", target: "grown-up", type: "Direct", context: "Faster than a <u>grown-up</u>.", prompt: "A <u>grown-up</u> is ---.", choices: { A: "an adult", B: "a kitten", C: "a toy", D: "a cloud" }, ans: "A", hint: "not a child" },
      { id: "Q3", target: "cube", type: "Blank", context: "Lian started playing with a _____ at age four.", prompt: "Choose the best word to fill in the blank.", choices: { A: "cube", B: "blanket", C: "shovel", D: "lemon" }, ans: "A", hint: "six sides" },
      { id: "Q4", target: "practice", type: "Paraphrase", context: "She <u>practices</u> every day.", prompt: "To <u>practice</u> means ---.", choices: { A: "do again to improve", B: "sleep all day", C: "throw away", D: "forget" }, ans: "A", hint: "keep trying" },
      { id: "Q5", target: "record", type: "Synonym", context: "She got a world <u>record</u>.", prompt: "A <u>record</u> here is ---.", choices: { A: "best score or time", B: "broken box", C: "wet sock", D: "nap" }, ans: "A", hint: "top mark" },
      { id: "Q6", target: "color", type: "Direct", context: "Make each side one <u>color</u>.", prompt: "<u>Color</u> means ---.", choices: { A: "shade like red or blue", B: "loud bell", C: "heavy rock", D: "long trip" }, ans: "A", hint: "hue" },
      { id: "Q7", target: "fast", type: "Paraphrase", context: "She solves it very <u>fast</u>.", prompt: "<u>Fast</u> means ---.", choices: { A: "quick", B: "slow", C: "noisy", D: "empty" }, ans: "A", hint: "speedy" },
      { id: "Q8", target: "turn", type: "Inference", context: "<u>Turn</u> the rows.", prompt: "To <u>turn</u> is to ---.", choices: { A: "twist or spin", B: "eat", C: "freeze", D: "paint" }, ans: "A", hint: "rotate" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "How old is Lian?", choices: { A: "Six", B: "Sixty", C: "Two", D: "Twenty" }, ans: "A", hint: "First paragraph." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "How did Lian get so fast?", choices: { A: "She practices every day", B: "She never touches cubes", C: "She sleeps in class", D: "She uses glue" }, ans: "A", hint: "Daily practice." }
    ],
    retell: ["Lian in China at age 6", "Daily cube practice", "Set a new record"],
    bonusWords: [
      { id: "B1", word: "focus", role: "Bonus", pos: "verb", meaning: "pay close attention", hint: "Syn: concentrate" },
      { id: "B2", word: "pattern", role: "Bonus", pos: "noun", meaning: "matching order", hint: "Also: design" },
      { id: "B3", word: "timer", role: "Bonus", pos: "noun", meaning: "clock for speed", hint: "Also: counts seconds" },
      { id: "B4", word: "champion", role: "Bonus", pos: "noun", meaning: "top winner", hint: "Syn: winner" }
    ],
    bonusQuiz: [
      { id: "B1", target: "focus", type: "Bonus", context: "<u>Focus</u> on the cube.", prompt: "<u>Focus</u> means ---.", choices: { A: "pay attention", B: "run away", C: "sleep", D: "drop" }, ans: "A", hint: "concentrate" },
      { id: "B2", target: "pattern", type: "Bonus", context: "Match the <u>pattern</u>.", prompt: "A <u>pattern</u> is ---.", choices: { A: "repeated design", B: "a spoon", C: "a lake", D: "a coat" }, ans: "A", hint: "order" },
      { id: "B3", target: "timer", type: "Bonus", context: "Stop the <u>timer</u>.", prompt: "A <u>timer</u> measures ---.", choices: { A: "time", B: "weight", C: "rain", D: "paint" }, ans: "A", hint: "seconds" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Age check.", prompt: "When did Lian start with a cube?", choices: { A: "Age four", B: "Age ten", C: "Age one", D: "Age twelve" }, ans: "A", hint: "Earlier childhood." }
    ]
  },
  {
    id: "vol8", volLabel: "Vol. 08", theme: "lavender", channel: "Real News",
    videoId: "vYLNCcwrZGE", videoTitle: "What Will Robots Do?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Robots in China took part in games and helpers are being trained to make beds, fold clothes, and assist at malls.",
    title: "What Will Robots Do?",
    words: [
      { num: 1, word: "fold", role: "Thinker Word", pos: "verb", meaning: "to bend something over itself", hint: "Opp: unfold" },
      { num: 2, word: "took part", role: "Thinker Word", pos: "verb phrase", meaning: "joined in a game or activity", hint: "Syn: joined" },
      { num: 3, word: "better", role: "Thinker Word", pos: "adj.", meaning: "able to do more than before", hint: "Opp: worse" },
      { num: 4, word: "mall", role: "Thinker Word", pos: "noun", meaning: "a place with many stores", hint: "Also: shopping center" },
      { num: 5, word: "clothes", role: "Thinker Word", pos: "noun", meaning: "things you wear, like shirts and pants", hint: "Group: outfits" },
      { num: 6, word: "robot", role: "Story Word", pos: "noun", meaning: "a machine that can move and help", hint: "Also: automated helper" },
      { num: 7, word: "bed", role: "Story Word", pos: "noun", meaning: "place to sleep", hint: "Also: bedroom chore" },
      { num: 8, word: "fall", role: "Story Word", pos: "verb", meaning: "drop down to the ground", hint: "Opp: stand / rise" }
    ],
    quiz: [
      { id: "Q1", target: "fold", type: "Direct", context: "Robots try to <u>fold</u> clothes.", prompt: "To <u>fold</u> means ---.", choices: { A: "bend over itself", B: "freeze", C: "bark", D: "fly" }, ans: "A", hint: "neat stack" },
      { id: "Q2", target: "took part", type: "Direct", context: "Robots <u>took part</u> in games.", prompt: "<u>Took part</u> means ---.", choices: { A: "joined in", B: "left early", C: "hid", D: "slept" }, ans: "A", hint: "participated" },
      { id: "Q3", target: "better", type: "Blank", context: "People work to make robots _____.", prompt: "Choose the best word to fill in the blank.", choices: { A: "better", B: "salty", C: "wet", D: "wooden" }, ans: "A", hint: "improved" },
      { id: "Q4", target: "mall", type: "Paraphrase", context: "Robots at a <u>mall</u>.", prompt: "What is a <u>mall</u>?", choices: { A: "Place with many stores", B: "A pond", C: "A farm", D: "A tent" }, ans: "A", hint: "shopping center" },
      { id: "Q5", target: "clothes", type: "Synonym", context: "Fold shirts and <u>clothes</u>.", prompt: "<u>Clothes</u> are ---.", choices: { A: "things we wear", B: "coins", C: "rocks", D: "stars" }, ans: "A", hint: "outfits" },
      { id: "Q6", target: "robot", type: "Direct", context: "Look at the <u>robots</u>!", prompt: "A <u>robot</u> is ---.", choices: { A: "a helper machine", B: "a puppy", C: "a cloud", D: "a river" }, ans: "A", hint: "machine" },
      { id: "Q7", target: "bed", type: "Paraphrase", context: "Make <u>beds</u> in rooms.", prompt: "A <u>bed</u> is for ---.", choices: { A: "sleeping", B: "driving", C: "swimming", D: "baking" }, ans: "A", hint: "bedroom" },
      { id: "Q8", target: "fall", type: "Inference", context: "Some robots <u>fall</u> down.", prompt: "<u>Fall</u> means ---.", choices: { A: "drop down", B: "sing", C: "read", D: "grow" }, ans: "A", hint: "tumble" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "Where did the robot games happen?", choices: { A: "China", B: "Antarctica", C: "On Mars", D: "In a cave" }, ans: "A", hint: "First card." },
      { id: "Q10", skill: "Main Idea", type: "News Check", context: "", prompt: "What chores are robots trying to learn?", choices: { A: "Making beds and folding clothes", B: "Flying rockets", C: "Digging wells", D: "Fishing" }, ans: "A", hint: "Home tasks." }
    ],
    retell: ["Robots in China games", "Some fall, people improve them", "Beds, clothes, mall helpers"],
    bonusWords: [
      { id: "B1", word: "chore", role: "Bonus", pos: "noun", meaning: "everyday job", hint: "Also: housework" },
      { id: "B2", word: "balance", role: "Bonus", pos: "noun", meaning: "stay steady", hint: "Opp: wobble / fall" },
      { id: "B3", word: "sensor", role: "Bonus", pos: "noun", meaning: "detects things", hint: "Also: robot part" },
      { id: "B4", word: "helper", role: "Bonus", pos: "noun", meaning: "one who assists", hint: "Syn: assistant" }
    ],
    bonusQuiz: [
      { id: "B1", target: "chore", type: "Bonus", context: "Folding is a <u>chore</u>.", prompt: "A <u>chore</u> is ---.", choices: { A: "daily task", B: "a toy", C: "a hat", D: "a fruit" }, ans: "A", hint: "job" },
      { id: "B2", target: "balance", type: "Bonus", context: "Keep <u>balance</u> to walk.", prompt: "<u>Balance</u> means ---.", choices: { A: "stay steady", B: "melt", C: "shout", D: "hide" }, ans: "A", hint: "no falling" },
      { id: "B3", target: "sensor", type: "Bonus", context: "<u>Sensors</u> spot walls.", prompt: "A <u>sensor</u> helps ---.", choices: { A: "sense things", B: "bake pies", C: "tie shoes", D: "wash" }, ans: "A", hint: "detect" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Mall check.", prompt: "Where else might we see robots?", choices: { A: "At a mall", B: "Under ice", C: "In clouds", D: "On trees" }, ans: "A", hint: "Shopping place." }
    ]
  },
  {
    id: "vol9", volLabel: "Vol. 09", theme: "sky", channel: "Real News",
    videoId: "4YlOiMll8-I", videoTitle: "Why Do Pop-Tarts Cost So Much?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Pokemon Pop-Tarts boxes for the 30th birthday cost under $5 in stores, but some ask over $100 online.",
    title: "Why Do Pop-Tarts Cost So Much?",
    words: [
      { num: 1, word: "treat", role: "Thinker Word", pos: "noun", meaning: "a special food you enjoy", hint: "Also: snack" },
      { num: 2, word: "picture", role: "Thinker Word", pos: "noun", meaning: "a drawing or photo of someone or something", hint: "Syn: image" },
      { num: 3, word: "birthday", role: "Thinker Word", pos: "noun", meaning: "the day each year when you get one year older", hint: "Also: anniversary" },
      { num: 4, word: "fan", role: "Thinker Word", pos: "noun", meaning: "someone who likes something a lot", hint: "Also: supporter" },
      { num: 5, word: "pay", role: "Thinker Word", pos: "verb", meaning: "to give money for something you buy", hint: "Also: checkout" },
      { num: 6, word: "box", role: "Story Word", pos: "noun", meaning: "a container with flat sides", hint: "Also: carton" },
      { num: 7, word: "store", role: "Story Word", pos: "noun", meaning: "a shop where people buy", hint: "Syn: shop" },
      { num: 8, word: "sell", role: "Story Word", pos: "verb", meaning: "give for money", hint: "Opp: buy" }
    ],
    quiz: [
      { id: "Q1", target: "treat", type: "Direct", context: "Pop-Tarts are a sweet <u>treat</u>.", prompt: "A <u>treat</u> is ---.", choices: { A: "special food to enjoy", B: "a hammer", C: "a cloud", D: "a sock" }, ans: "A", hint: "snack" },
      { id: "Q2", target: "picture", type: "Direct", context: "Boxes have Pokemon <u>pictures</u>.", prompt: "A <u>picture</u> is ---.", choices: { A: "drawing or photo", B: "a loud horn", C: "a puddle", D: "a broom" }, ans: "A", hint: "image" },
      { id: "Q3", target: "birthday", type: "Blank", context: "Made for Pokemon's 30th _____.", prompt: "Choose the best word to fill in the blank.", choices: { A: "birthday", B: "shovel", C: "pillow", D: "fence" }, ans: "A", hint: "anniversary" },
      { id: "Q4", target: "fan", type: "Paraphrase", context: "Some <u>fans</u> want the boxes.", prompt: "A <u>fan</u> is someone who ---.", choices: { A: "likes something a lot", B: "drives buses", C: "fixes roofs", D: "sleeps" }, ans: "A", hint: "big supporter" },
      { id: "Q5", target: "pay", type: "Synonym", context: "People <u>pay</u> money.", prompt: "To <u>pay</u> means ---.", choices: { A: "give money to buy", B: "throw away", C: "paint", D: "hug" }, ans: "A", hint: "checkout" },
      { id: "Q6", target: "box", type: "Direct", context: "One <u>box</u> online.", prompt: "A <u>box</u> is ---.", choices: { A: "a container", B: "a river", C: "a song", D: "a tree" }, ans: "A", hint: "carton" },
      { id: "Q7", target: "store", type: "Paraphrase", context: "Under $5 at the <u>store</u>.", prompt: "A <u>store</u> is a ---.", choices: { A: "shop", B: "cloud", C: "mountain", D: "bell" }, ans: "A", hint: "market" },
      { id: "Q8", target: "sell", type: "Inference", context: "Some <u>sell</u> them for more.", prompt: "To <u>sell</u> means ---.", choices: { A: "give for money", B: "eat up", C: "hide", D: "freeze" }, ans: "A", hint: "trade for cash" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "How much is a box at the store?", choices: { A: "Under $5", B: "Over $500", C: "Free", D: "$90" }, ans: "A", hint: "Low store price." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why do some ask over $100 online?", choices: { A: "Fans/resellers pay more for special boxes", B: "They are made of gold", C: "They fly", D: "They sing" }, ans: "A", hint: "High demand." }
    ],
    retell: ["30th birthday Pop-Tarts", "Under $5 in stores", "Over $100 online"],
    bonusWords: [
      { id: "B1", word: "price", role: "Bonus", pos: "noun", meaning: "cost of an item", hint: "Also: dollars" },
      { id: "B2", word: "collect", role: "Bonus", pos: "verb", meaning: "gather special things", hint: "Also: set" },
      { id: "B3", word: "rare", role: "Bonus", pos: "adj.", meaning: "hard to find", hint: "Opp: common" },
      { id: "B4", word: "demand", role: "Bonus", pos: "noun", meaning: "wanting a lot", hint: "Also: popularity" }
    ],
    bonusQuiz: [
      { id: "B1", target: "price", type: "Bonus", context: "Check the <u>price</u> tag.", prompt: "<u>Price</u> is ---.", choices: { A: "cost", B: "color", C: "smell", D: "weight" }, ans: "A", hint: "dollars" },
      { id: "B2", target: "collect", type: "Bonus", context: "Kids <u>collect</u> cards.", prompt: "To <u>collect</u> is to ---.", choices: { A: "gather items", B: "break", C: "melt", D: "sweep" }, ans: "A", hint: "keep sets" },
      { id: "B3", target: "rare", type: "Bonus", context: "<u>Rare</u> boxes.", prompt: "<u>Rare</u> means ---.", choices: { A: "hard to find", B: "everywhere", C: "noisy", D: "wet" }, ans: "A", hint: "few left" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Birthday check.", prompt: "Which birthday is Pokemon celebrating?", choices: { A: "30th", B: "5th", C: "100th", D: "1st" }, ans: "A", hint: "Thirty years." }
    ]
  },
  {
    id: "vol10", volLabel: "Vol. 10", theme: "peach", channel: "Real News",
    videoId: "XH5JP_QArM0", videoTitle: "Can Kids Build a Car?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "At Goblin Club, kids build an electric car together from parts, learn about brakes, and try engineering.",
    title: "Can Kids Build a Car?",
    words: [
      { num: 1, word: "electric", role: "Thinker Word", pos: "adj.", meaning: "using electricity to work", hint: "Also: battery/plug" },
      { num: 2, word: "kit", role: "Thinker Word", pos: "noun", meaning: "a set of parts for making something", hint: "Also: build box" },
      { num: 3, word: "brake", role: "Thinker Word", pos: "noun", meaning: "a part that helps a car slow down or stop", hint: "Opp: gas pedal" },
      { num: 4, word: "parts", role: "Thinker Word", pos: "noun", meaning: "things used to make something", hint: "Syn: pieces" },
      { num: 5, word: "engineer", role: "Thinker Word", pos: "noun", meaning: "a person who designs and builds things", hint: "Also: builder" },
      { num: 6, word: "team", role: "Story Word", pos: "noun", meaning: "group working together", hint: "Syn: group" },
      { num: 7, word: "drive", role: "Story Word", pos: "verb", meaning: "steer and move a car", hint: "Also: track" },
      { num: 8, word: "ready", role: "Story Word", pos: "adj.", meaning: "prepared to start", hint: "Syn: set" }
    ],
    quiz: [
      { id: "Q1", target: "electric", type: "Direct", context: "Kids make an <u>electric</u> car.", prompt: "<u>Electric</u> means ---.", choices: { A: "using electricity", B: "made of soup", C: "invisible", D: "sleeping" }, ans: "A", hint: "power plug" },
      { id: "Q2", target: "kit", type: "Direct", context: "Greenpower gives a car <u>kit</u>.", prompt: "What is a <u>kit</u>?", choices: { A: "Set of parts to build", B: "A puddle", C: "A song", D: "A pillow" }, ans: "A", hint: "box of pieces" },
      { id: "Q3", target: "brake", type: "Blank", context: "_____ help a car slow down or stop.", prompt: "Choose the best word to fill in the blank.", choices: { A: "Brakes", B: "Clouds", C: "Spoons", D: "Hats" }, ans: "A", hint: "stopping part" },
      { id: "Q4", target: "parts", type: "Paraphrase", context: "Put car <u>parts</u> together.", prompt: "<u>Parts</u> are ---.", choices: { A: "pieces used to make things", B: "storms", C: "dreams", D: "rivers" }, ans: "A", hint: "pieces" },
      { id: "Q5", target: "engineer", type: "Synonym", context: "A car <u>engineer</u> helps make cars.", prompt: "An <u>engineer</u> ---.", choices: { A: "designs and builds", B: "bakes cakes", C: "sings opera", D: "sleeps" }, ans: "A", hint: "builder" },
      { id: "Q6", target: "team", type: "Direct", context: "Kids work as a <u>team</u>.", prompt: "A <u>team</u> is ---.", choices: { A: "group working together", B: "one rock", C: "a lamp", D: "a coin" }, ans: "A", hint: "together" },
      { id: "Q7", target: "drive", type: "Paraphrase", context: "Soon kids can <u>drive</u>!", prompt: "To <u>drive</u> means ---.", choices: { A: "steer a car", B: "fold paper", C: "grow leaves", D: "nap" }, ans: "A", hint: "go on track" },
      { id: "Q8", target: "ready", type: "Inference", context: "Get the car <u>ready</u>.", prompt: "<u>Ready</u> means ---.", choices: { A: "set to go", B: "lost", C: "broken", D: "wet" }, ans: "A", hint: "prepared" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What do brakes help a car do?", choices: { A: "Slow down or stop", B: "Fly to Mars", C: "Sing", D: "Melt" }, ans: "A", hint: "Safety part." },
      { id: "Q10", skill: "Main Idea", type: "News Check", context: "", prompt: "How do kids build the car?", choices: { A: "Working as a team with a kit", B: "By magic wands", C: "Alone in dark", D: "With water balloons" }, ans: "A", hint: "Teamwork." }
    ],
    retell: ["Get car kit & parts", "Build together as team", "Test brakes & drive"],
    bonusWords: [
      { id: "B1", word: "wheel", role: "Bonus", pos: "noun", meaning: "round rolling part", hint: "Also: tire" },
      { id: "B2", word: "design", role: "Bonus", pos: "verb", meaning: "plan how to make", hint: "Also: blueprint" },
      { id: "B3", word: "test", role: "Bonus", pos: "verb", meaning: "try to check", hint: "Syn: trial" },
      { id: "B4", word: "safety", role: "Bonus", pos: "noun", meaning: "staying unharmed", hint: "Opp: danger" }
    ],
    bonusQuiz: [
      { id: "B1", target: "wheel", type: "Bonus", context: "Four <u>wheels</u> roll.", prompt: "A <u>wheel</u> is ---.", choices: { A: "round rolling part", B: "a hat", C: "a book", D: "a cloud" }, ans: "A", hint: "tire frame" },
      { id: "B2", target: "design", type: "Bonus", context: "<u>Design</u> a car.", prompt: "To <u>design</u> is to ---.", choices: { A: "plan and draw", B: "eat", C: "forget", D: "drop" }, ans: "A", hint: "blueprint" },
      { id: "B3", target: "test", type: "Bonus", context: "<u>Test</u> the car.", prompt: "To <u>test</u> means ---.", choices: { A: "check how it works", B: "hide", C: "paint", D: "sleep" }, ans: "A", hint: "trial" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Club name check.", prompt: "Which club did kids build the car in?", choices: { A: "Goblin Club", B: "Space Club", C: "Moon Club", D: "Ocean Club" }, ans: "A", hint: "Mentioned in text." }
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
  },
  {
    id: "vol12", volLabel: "Vol. 12", theme: "peach", channel: "BBC Newsround",
    videoId: "Y4ny45R0dTs", videoTitle: "Egyptian pharaoh Ramses II's treasures on display in UK",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/DEC 3rd Week(11~15)/ (파일 앱에서 재생)",
    summary: "Ancient Egyptian treasures from Ramesses II visited London, including coffins and animal mummies.",
    title: "Which Treasure Would You See?",
    words: [
      { num: 1, word: "writing", role: "Thinker Word", pos: "noun", meaning: "words written down", hint: "Also: hieroglyphs" },
      { num: 2, word: "coffin", role: "Thinker Word", pos: "noun", meaning: "a box for a body from long ago", hint: "Also: tomb box" },
      { num: 3, word: "temple", role: "Thinker Word", pos: "noun", meaning: "a special building for worship", hint: "Also: historic site" },
      { num: 4, word: "treasures", role: "Thinker Word", pos: "noun", meaning: "special things worth a lot", hint: "Also: museum items" },
      { num: 5, word: "mummy", role: "Thinker Word", pos: "noun", meaning: "an old body kept safe for a long time", hint: "Also: ancient Egypt" },
      { num: 6, word: "king", role: "Story Word", pos: "noun", meaning: "a leader who rules a country", hint: "Syn: ruler" },
      { num: 7, word: "paint", role: "Story Word", pos: "noun", meaning: "color put on a wall or picture", hint: "Also: pigment" },
      { num: 8, word: "inside", role: "Story Word", pos: "prep.", meaning: "in the inner part of something", hint: "Opp: outside" }
    ],
    quiz: [
      { id: "Q1", target: "writing", type: "Direct", context: "Old <u>writing</u> tells his story.", prompt: "What is <u>writing</u>?", choices: { A: "Stone gate", B: "Gold crown", C: "Words written down", D: "Frogs" }, ans: "C", hint: "words written down" },
      { id: "Q2", target: "coffin", type: "Inference", context: "A mummy rests in a <u>coffin</u>.", prompt: "What is a <u>coffin</u>?", choices: { A: "Pillow", B: "Box holding a body from long ago", C: "Boat", D: "Plate" }, ans: "B", hint: "box from long ago" },
      { id: "Q3", target: "temple", type: "Paraphrase", context: "A giant <u>temple</u> in Egypt.", prompt: "What is a <u>temple</u>?", choices: { A: "Tent", B: "Train", C: "Toy shop", D: "Special building for worship" }, ans: "D", hint: "special building" },
      { id: "Q4", target: "treasures", type: "Synonym", context: "Old <u>treasures</u> on show.", prompt: "What are <u>treasures</u>?", choices: { A: "Special things worth a lot", B: "Trash", C: "Plain rocks", D: "Rain" }, ans: "A", hint: "worth a lot" },
      { id: "Q5", target: "mummy", type: "Paraphrase", context: "A cat <u>mummy</u>.", prompt: "What is a <u>mummy</u>?", choices: { A: "Kitten", B: "Chair", C: "Old body kept safe a long time", D: "Song" }, ans: "C", hint: "kept safe" },
      { id: "Q6", target: "king", type: "Synonym", context: "Ramesses II was a <u>king</u>.", prompt: "Who is a <u>king</u>?", choices: { A: "Baker", B: "Student", C: "Leader who rules a country", D: "Bird" }, ans: "C", hint: "rules a country" },
      { id: "Q7", target: "paint", type: "Direct", context: "Old <u>paint</u> on walls.", prompt: "What is <u>paint</u>?", choices: { A: "Color put on a wall or picture", B: "Sand", C: "Water", D: "Cloth" }, ans: "A", hint: "color on walls" },
      { id: "Q8", target: "inside", type: "Inference", context: "Kept <u>inside</u> a coffin.", prompt: "<u>Inside</u> means ---.", choices: { A: "on top", B: "in the inner part", C: "far away", D: "behind a tree" }, ans: "B", hint: "inner part" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "Which two animal mummies are in the story?", choices: { A: "Dog & horse", B: "Lion & bird", C: "Frog & fish", D: "Cat & crocodile" }, ans: "D", hint: "Cat and crocodile." },
      { id: "Q10", skill: "Main Idea", type: "News Check", context: "", prompt: "What is this news story mostly about?", choices: { A: "Sand houses", B: "Old Egyptian treasures in the UK", C: "Pet care", D: "Bedroom walls" }, ans: "B", hint: "Ramesses II treasures." }
    ],
    retell: ["Ramesses II ruled Egypt", "Writing & paint tell stories", "Animal mummies shown in UK"],
    bonusWords: [
      { id: "B1", word: "ancient", role: "Bonus", pos: "adj.", meaning: "very, very old", hint: "Opp: modern / new" },
      { id: "B2", word: "pharaoh", role: "Bonus", pos: "noun", meaning: "king of ancient Egypt", hint: "Also: royal ruler" },
      { id: "B3", word: "statue", role: "Bonus", pos: "noun", meaning: "stone or wood figure", hint: "Also: sculpture" },
      { id: "B4", word: "discovery", role: "Bonus", pos: "noun", meaning: "finding something new", hint: "Also: find" }
    ],
    bonusQuiz: [
      { id: "B1", target: "ancient", skill: "Synonym", type: "Bonus", context: "<u>Ancient</u> Egypt.", prompt: "Another word for <u>ancient</u>?", choices: { A: "New", B: "Very, very old", C: "Squishy", D: "Snowy" }, ans: "B", hint: "very old" },
      { id: "B2", target: "pharaoh", skill: "Direct", type: "Bonus", context: "Famous <u>pharaoh</u>.", prompt: "What is a <u>pharaoh</u>?", choices: { A: "Cat", B: "Boat", C: "Wall", D: "King of ancient Egypt" }, ans: "D", hint: "Egyptian ruler" },
      { id: "B3", target: "statue", skill: "Direct", type: "Bonus", context: "Huge <u>statues</u>.", prompt: "What is a <u>statue</u>?", choices: { A: "Stone or wood figure", B: "Letter", C: "Cake", D: "Blanket" }, ans: "A", hint: "shaped figure" },
      { id: "B4", target: "Video Check!", skill: "Video Check!", type: "Bonus", context: "Animal mummies.", prompt: "Why did ancient Egyptians mummify animals?", choices: { A: "To mail", B: "To hide", C: "Each stood for a god", D: "As pets" }, ans: "C", hint: "Ancient gods." }
    ]
  },
  {
    id: "vol13", volLabel: "Vol. 13", theme: "mint", channel: "Behind the News",
    videoId: "f9PsT6aPB2U", videoTitle: "Are You Buying Dangerous Toys from Online Websites?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/DEC 3rd Week(11~15)/ (파일 앱에서 재생)",
    summary: "Safety tests in Australia checked 24 online toys and found button-battery and fire risks.",
    title: "Are All Toys Safe?",
    words: [
      { num: 1, word: "catch fire", role: "Thinker Word", pos: "verb phrase", meaning: "to start to burn", hint: "Also: flames" },
      { num: 2, word: "covers", role: "Thinker Word", pos: "noun", meaning: "pieces that go over something", hint: "Also: lids" },
      { num: 3, word: "battery", role: "Thinker Word", pos: "noun", meaning: "something that gives power to a toy", hint: "Also: power cell" },
      { num: 4, word: "mouth", role: "Thinker Word", pos: "noun", meaning: "the part of your face you eat with", hint: "Also: swallowing risk" },
      { num: 5, word: "warning", role: "Thinker Word", pos: "noun", meaning: "words that tell you about danger", hint: "Syn: alert" },
      { num: 6, word: "safe", role: "Story Word", pos: "adj.", meaning: "not able to hurt you", hint: "Opp: unsafe / dangerous" },
      { num: 7, word: "easily", role: "Story Word", pos: "adv.", meaning: "without having to try hard", hint: "Opp: with trouble" },
      { num: 8, word: "hurt", role: "Story Word", pos: "verb", meaning: "to cause pain or harm", hint: "Syn: harm" }
    ],
    quiz: [
      { id: "Q1", target: "catch fire", type: "Paraphrase", context: "Could <u>catch fire</u>.", prompt: "<u>Catch fire</u> means ---.", choices: { A: "snow", B: "fly", C: "swim", D: "start burning with flames" }, ans: "D", hint: "flames" },
      { id: "Q2", target: "covers", type: "Inference", context: "Battery <u>covers</u>.", prompt: "Job of <u>covers</u>?", choices: { A: "Sing", B: "Keep batteries closed inside", C: "Paint", D: "Wrap" }, ans: "B", hint: "closed inside" },
      { id: "Q3", target: "battery", type: "Direct", context: "Round <u>battery</u>.", prompt: "What is a <u>battery</u>?", choices: { A: "Pillow", B: "Tag", C: "Gives power to a toy", D: "Box" }, ans: "C", hint: "power" },
      { id: "Q4", target: "mouth", type: "Direct", context: "In their <u>mouth</u>.", prompt: "What is your <u>mouth</u>?", choices: { A: "Part of face you eat with", B: "Foot", C: "Ear", D: "Hand" }, ans: "A", hint: "eat with" },
      { id: "Q5", target: "warning", type: "Paraphrase", context: "No <u>warning</u>.", prompt: "A <u>warning</u> ---.", choices: { A: "shows games", B: "gives date", C: "lists songs", D: "tells about danger" }, ans: "D", hint: "danger" },
      { id: "Q6", target: "safe", type: "Synonym", context: "Not <u>safe</u>.", prompt: "<u>Safe</u> means ---.", choices: { A: "expensive", B: "loud", C: "will not hurt you", D: "breaks" }, ans: "C", hint: "no harm" },
      { id: "Q7", target: "easily", type: "Synonym", context: "Open <u>easily</u>.", prompt: "<u>Easily</u> means ---.", choices: { A: "slowly", B: "with very little work", C: "with hammer", D: "never" }, ans: "B", hint: "little effort" },
      { id: "Q8", target: "hurt", type: "Paraphrase", context: "Can <u>hurt</u>.", prompt: "<u>Hurt</u> means ---.", choices: { A: "laugh", B: "sleep", C: "cause pain or harm", D: "teach" }, ans: "C", hint: "pain" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What did shops do for unsafe toys?", choices: { A: "Stopped selling them", B: "Gave free", C: "Painted green", D: "Hid them" }, ans: "A", hint: "Removed from sale." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why are tiny batteries dangerous?", choices: { A: "Too heavy", B: "Sleepy", C: "Kids could put them in mouth and get hurt", D: "Melt" }, ans: "C", hint: "Swallowing risk." }
    ],
    retell: ["Unsafe toys in Australia", "Fire & battery risks", "Warnings & sales stopped"],
    bonusWords: [
      { id: "B1", word: "flammable", role: "Bonus", pos: "adj.", meaning: "easy to catch fire", hint: "Also: fire risk" },
      { id: "B2", word: "swallow", role: "Bonus", pos: "verb", meaning: "let go down throat", hint: "Also: choking hazard" },
      { id: "B3", word: "burn", role: "Bonus", pos: "verb", meaning: "hurt with heat/fire", hint: "Also: heat injury" },
      { id: "B4", word: "tool", role: "Bonus", pos: "noun", meaning: "helper to open/fix", hint: "Also: screwdriver" }
    ],
    bonusQuiz: [
      { id: "B1", target: "flammable", skill: "Paraphrase", type: "Bonus", context: "<u>Flammable</u> stuffing.", prompt: "<u>Flammable</u> means ---.", choices: { A: "glass", B: "wet", C: "can catch fire easily", D: "sweet" }, ans: "C", hint: "catches fire" },
      { id: "B2", target: "swallow", skill: "Direct", type: "Bonus", context: "Never <u>swallow</u>.", prompt: "<u>Swallow</u> means ---.", choices: { A: "go down throat", B: "clap", C: "blink", D: "stomp" }, ans: "A", hint: "throat" },
      { id: "B3", target: "burn", skill: "Direct", type: "Bonus", context: "Can <u>burn</u>.", prompt: "<u>Burn</u> means ---.", choices: { A: "ice", B: "hurt with fire or heat", C: "wrap", D: "color" }, ans: "B", hint: "heat" },
      { id: "B4", target: "Video Check!", skill: "Video Check!", type: "Bonus", context: "24 toys tested.", prompt: "How many failed button-battery rules?", choices: { A: "2", B: "5", C: "10", D: "17" }, ans: "D", hint: "17 out of 24." }
    ]
  },
  {
    id: "vol14", volLabel: "Vol. 14", theme: "lavender", channel: "Guinness World Records Kids",
    videoId: "fgYnUUQDod8", videoTitle: "Human Calculator mental maths record",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/DEC 3rd Week(11~15)/ (파일 앱에서 재생)",
    summary: "Aaryan Shukla added 100 four-digit numbers in his head in 30.9 seconds.",
    title: "Can a Kid Add all 100 numbers in His Head?",
    words: [
      { num: 1, word: "calculator", role: "Thinker Word", pos: "noun", meaning: "a machine that helps do math", hint: "Also: math device" },
      { num: 2, word: "screen", role: "Thinker Word", pos: "noun", meaning: "shows pictures or numbers", hint: "Also: display" },
      { num: 3, word: "numbers", role: "Thinker Word", pos: "noun", meaning: "what we use to count", hint: "Also: digits" },
      { num: 4, word: "seconds", role: "Thinker Word", pos: "noun", meaning: "very short units of time", hint: "Also: part of minute" },
      { num: 5, word: "finished", role: "Thinker Word", pos: "adj.", meaning: "done with something", hint: "Opp: started / unfinished" },
      { num: 6, word: "add", role: "Story Word", pos: "verb", meaning: "put numbers together for a total", hint: "Opp: subtract" },
      { num: 7, word: "head", role: "Story Word", pos: "noun", meaning: "where your brain thinks", hint: "Also: mental math" },
      { num: 8, word: "fastest", role: "Story Word", pos: "adj.", meaning: "taking less time than all others", hint: "Opp: slowest" }
    ],
    quiz: [
      { id: "Q1", target: "calculator", type: "Direct", context: "Human <u>calculator</u>.", prompt: "What is a <u>calculator</u>?", choices: { A: "Bus", B: "Clock", C: "Machine that helps do math", D: "Notebook" }, ans: "C", hint: "math machine" },
      { id: "Q2", target: "screen", type: "Paraphrase", context: "Big <u>screen</u>.", prompt: "What does a <u>screen</u> do?", choices: { A: "Shows words or numbers", B: "Cools water", C: "Ink", D: "Cuts" }, ans: "A", hint: "displays images" },
      { id: "Q3", target: "numbers", type: "Inference", context: "Big <u>numbers</u>.", prompt: "<u>Numbers</u> are for ---.", choices: { A: "painting", B: "counting and math", C: "baking", D: "washing" }, ans: "B", hint: "math" },
      { id: "Q4", target: "seconds", type: "Synonym", context: "30.9 <u>seconds</u>.", prompt: "What are <u>seconds</u>?", choices: { A: "Summers", B: "Coins", C: "Chairs", D: "Short parts of a minute" }, ans: "D", hint: "short time" },
      { id: "Q5", target: "finished", type: "Paraphrase", context: "<u>Finished</u> all 100.", prompt: "<u>Finished</u> means ---.", choices: { A: "all done", B: "starting", C: "tired", D: "waiting" }, ans: "A", hint: "done" },
      { id: "Q6", target: "add", type: "Direct", context: "<u>Add</u> together.", prompt: "<u>Add</u> means ---.", choices: { A: "erase", B: "guess", C: "put numbers together", D: "hide" }, ans: "C", hint: "total" },
      { id: "Q7", target: "head", type: "Inference", context: "In his <u>head</u>.", prompt: "In your <u>head</u> means ---.", choices: { A: "thinking with no paper", B: "toes", C: "two phones", D: "asking" }, ans: "A", hint: "mind" },
      { id: "Q8", target: "fastest", type: "Synonym", context: "<u>Fastest</u> time.", prompt: "<u>Fastest</u> means ---.", choices: { A: "longest", B: "easiest", C: "loudest", D: "quickest of all" }, ans: "D", hint: "quickest" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "How long did Aaryan take?", choices: { A: "14 min", B: "30.9 seconds", C: "65.1 sec", D: "100 min" }, ans: "B", hint: "30.9s" },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why is he a human calculator?", choices: { A: "Builds them", B: "10 tools", C: "Counts to 10", D: "Adds big numbers fast in his mind" }, ans: "D", hint: "Mental math." }
    ],
    retell: ["Aaryan in Dubai", "100 numbers on screen", "Finished in 30.9s"],
    bonusWords: [
      { id: "B1", word: "mental", role: "Bonus", pos: "adj.", meaning: "in your mind", hint: "Also: no calculator" },
      { id: "B2", word: "champion", role: "Bonus", pos: "noun", meaning: "best winner", hint: "Syn: winner" },
      { id: "B3", word: "attempt", role: "Bonus", pos: "noun", meaning: "a try", hint: "Syn: try" },
      { id: "B4", word: "speed", role: "Bonus", pos: "noun", meaning: "how fast", hint: "Also: pace" }
    ],
    bonusQuiz: [
      { id: "B1", target: "mental", skill: "Paraphrase", type: "Bonus", context: "<u>Mental</u> math.", prompt: "<u>Mental</u> means ---.", choices: { A: "Done in your mind", B: "Wall", C: "Ball", D: "Metal" }, ans: "A", hint: "mind" },
      { id: "B2", target: "champion", skill: "Synonym", type: "Bonus", context: "World <u>champion</u>.", prompt: "<u>Champion</u> is ---.", choices: { A: "watcher", B: "loser", C: "best winner", D: "slow" }, ans: "C", hint: "winner" },
      { id: "B3", target: "attempt", skill: "Direct", type: "Bonus", context: "Record <u>attempt</u>.", prompt: "<u>Attempt</u> is ---.", choices: { A: "prize", B: "bell", C: "light", D: "a try" }, ans: "D", hint: "try" },
      { id: "B4", target: "Video Check!", skill: "Video Check!", type: "Bonus", context: "Record goal.", prompt: "Beat what time?", choices: { A: "10s", B: "50s", C: "5m", D: "1h" }, ans: "B", hint: "50 seconds" }
    ]
  },
  {
    id: "vol15", volLabel: "Vol. 15", theme: "sky", channel: "BBC Newsround",
    videoId: "EN095miAU_4", videoTitle: "Could robots help you in class?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/DEC 3rd Week(11~15)/ (파일 앱에서 재생)",
    summary: "Robot AV Howard joins class with a camera and flashing head so Howard can learn.",
    title: "How Can Howard Be in Class?",
    words: [
      { num: 1, word: "sick", role: "Thinker Word", pos: "adj.", meaning: "not feeling well", hint: "Opp: healthy" },
      { num: 2, word: "hospital", role: "Thinker Word", pos: "noun", meaning: "place where sick people get care", hint: "Also: clinic" },
      { num: 3, word: "camera", role: "Thinker Word", pos: "noun", meaning: "tool that takes pictures or video", hint: "Also: lens" },
      { num: 4, word: "flashes", role: "Thinker Word", pos: "verb", meaning: "lights up again and again", hint: "Also: blinks" },
      { num: 5, word: "learn", role: "Thinker Word", pos: "verb", meaning: "find out something new", hint: "Also: study" },
      { num: 6, word: "robot", role: "Story Word", pos: "noun", meaning: "helper machine that can move", hint: "Also: AV robot" },
      { num: 7, word: "computer", role: "Story Word", pos: "noun", meaning: "machine with a screen", hint: "Also: laptop" },
      { num: 8, word: "carry", role: "Story Word", pos: "verb", meaning: "hold and move to another place", hint: "Also: lift & walk" }
    ],
    quiz: [
      { id: "Q1", target: "sick", type: "Paraphrase", context: "Howard is <u>sick</u>.", prompt: "<u>Sick</u> means ---.", choices: { A: "jumping", B: "not feeling well", C: "running", D: "eating" }, ans: "B", hint: "unwell" },
      { id: "Q2", target: "hospital", type: "Direct", context: "At the <u>hospital</u>.", prompt: "What is a <u>hospital</u>?", choices: { A: "Shop", B: "Park", C: "Desk", D: "Place where sick people get care" }, ans: "D", hint: "care center" },
      { id: "Q3", target: "camera", type: "Inference", context: "Robot <u>camera</u>.", prompt: "<u>Camera</u> helps Howard ---.", choices: { A: "see class on screen", B: "hear music", C: "write", D: "pack lunch" }, ans: "A", hint: "video" },
      { id: "Q4", target: "flashes", type: "Paraphrase", context: "Head <u>flashes</u>.", prompt: "<u>Flashes</u> means ---.", choices: { A: "rings", B: "cools", C: "blinks on and off brightly", D: "dark" }, ans: "C", hint: "blinking light" },
      { id: "Q5", target: "learn", type: "Synonym", context: "<u>Learn</u> together.", prompt: "<u>Learn</u> means ---.", choices: { A: "nap", B: "find out new things", C: "close eyes", D: "drop" }, ans: "B", hint: "new knowledge" },
      { id: "Q6", target: "robot", type: "Inference", context: "A <u>robot</u> sits there.", prompt: "<u>Robot</u> is ---.", choices: { A: "puppy", B: "chair", C: "teacher", D: "helper machine" }, ans: "D", hint: "machine" },
      { id: "Q7", target: "computer", type: "Direct", context: "Howard's <u>computer</u>.", prompt: "<u>Computer</u> is ---.", choices: { A: "pillow", B: "snack", C: "machine with a screen", D: "ball" }, ans: "C", hint: "screen" },
      { id: "Q8", target: "carry", type: "Synonym", context: "Friends <u>carry</u> it.", prompt: "<u>Carry</u> means ---.", choices: { A: "leave", B: "hold and move", C: "paint", D: "kick" }, ans: "B", hint: "move" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why does the robot's head flash?", choices: { A: "Battery empty", B: "Lunch", C: "Howard wants to talk to the teacher", D: "Too cold" }, ans: "C", hint: "Raising hand." },
      { id: "Q10", skill: "Main Idea", type: "News Check", context: "", prompt: "Main idea?", choices: { A: "Robot helps sick boy join class", B: "Toy kit", C: "Painting", D: "Playgrounds" }, ans: "A", hint: "AV Howard." }
    ],
    retell: ["Howard was sick", "Robot camera showed class", "Friends carried robot"],
    bonusWords: [
      { id: "B1", word: "illness", role: "Bonus", pos: "noun", meaning: "sickness", hint: "Syn: sickness" },
      { id: "B2", word: "laptop", role: "Bonus", pos: "noun", meaning: "portable computer", hint: "Also: notebook PC" },
      { id: "B3", word: "notify", role: "Bonus", pos: "verb", meaning: "tell someone", hint: "Syn: inform" },
      { id: "B4", word: "corridor", role: "Bonus", pos: "noun", meaning: "school hall", hint: "Syn: hallway" }
    ],
    bonusQuiz: [
      { id: "B1", target: "illness", skill: "Synonym", type: "Bonus", context: "An <u>illness</u>.", prompt: "<u>Illness</u> means ---.", choices: { A: "holiday", B: "tie", C: "game", D: "sickness" }, ans: "D", hint: "sickness" },
      { id: "B2", target: "laptop", skill: "Direct", type: "Bonus", context: "His <u>laptop</u>.", prompt: "<u>Laptop</u> is ---.", choices: { A: "hat", B: "small computer you carry", C: "box", D: "shoes" }, ans: "B", hint: "portable" },
      { id: "B3", target: "notify", skill: "Paraphrase", type: "Bonus", context: "<u>Notify</u> teacher.", prompt: "<u>Notify</u> means ---.", choices: { A: "tell someone", B: "hide", C: "sleep", D: "draw" }, ans: "A", hint: "alert" },
      { id: "B4", target: "Video Check!", skill: "Video Check!", type: "Bonus", context: "In the hall.", prompt: "What do kids say?", choices: { A: "Run", B: "Cook", C: "Hi, AV Howard!", D: "Lights off" }, ans: "C", hint: "Friendly greeting." },

  {
    id: "vol16", volLabel: "Vol. 16", theme: "sky", channel: "BBC Newsround",
    videoId: "3pIMiONHHL4", videoTitle: "It's Important for me to sign with Santa - The Deaf Village Winter Wonderland",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "At the Deaf Village Winter Wonderland in Blackburn, everyone including Santa and the elves uses British Sign Language so deaf kids can share their wishes.",
    title: "Can Santa Use Sign Language?",
    words: [
      { num: 1, word: "communicate", pos: "verb", meaning: "to share ideas or feelings with someone", hint: "Syn: talk / express" },
      { num: 2, word: "gesture", pos: "noun", meaning: "a hand or body movement that shows meaning", hint: "Also: sign language" },
      { num: 3, word: "request", pos: "verb", meaning: "to ask for something politely", hint: "Syn: ask for" },
      { num: 4, word: "custom", pos: "noun", meaning: "a tradition people do at special times", hint: "Also: holiday habit" },
      { num: 5, word: "imagine", pos: "verb", meaning: "to picture something in your mind", hint: "Also: pretend" },
      { num: 6, word: "deaf", pos: "adj.", meaning: "unable to hear or able to hear very little", hint: "Opp: hearing" },
      { num: 7, word: "roast", pos: "verb", meaning: "to cook food over or near a fire", hint: "Also: marshmallows" },
      { num: 8, word: "letter", pos: "noun", meaning: "a written message sent to someone", hint: "Also: note" }
    ],
    quiz: [
      { id: "Q1", target: "communicate", type: "Direct", context: "Deaf kids <u>communicate</u> using their hands.", prompt: "What does <u>communicate</u> mean?", choices: { A: "To share ideas or feelings", B: "To bake a pie", C: "To hide a toy", D: "To tie shoes" }, ans: "A", hint: "share ideas" },
      { id: "Q2", target: "gesture", type: "Paraphrase", context: "A wave is a friendly <u>gesture</u>.", prompt: "What is a <u>gesture</u>?", choices: { A: "A loud bell", B: "A hand or body move with meaning", C: "A warm coat", D: "A snow track" }, ans: "B", hint: "hand movement" },
      { id: "Q3", target: "request", type: "Blank", context: "One child makes a _____ for a Frozen gift.", prompt: "Choose the best word to fill in the blank.", choices: { A: "letter", B: "custom", C: "request", D: "gesture" }, ans: "C", hint: "ask for something" },
      { id: "Q4", target: "custom", type: "Synonym", context: "Sending letters is a winter <u>custom</u>.", prompt: "Another word for <u>custom</u> is ---.", choices: { A: "tradition", B: "engine", C: "ticket", D: "basket" }, ans: "A", hint: "holiday habit" },
      { id: "Q5", target: "imagine", type: "Inference", context: "Kids <u>imagine</u> what Santa's workshop looks like.", prompt: "To <u>imagine</u> means to ---.", choices: { A: "wash dishes", B: "picture it in your mind", C: "lock a door", D: "count coins" }, ans: "B", hint: "in your mind" },
      { id: "Q6", target: "deaf", type: "Direct", context: "Some <u>deaf</u> kids use sign language to talk.", prompt: "What does <u>deaf</u> mean?", choices: { A: "Very sleepy", B: "Unable to hear or hearing very little", C: "Too tall", D: "Always hungry" }, ans: "B", hint: "hearing" },
      { id: "Q7", target: "roast", type: "Blank", context: "Kids _____ marshmallows over a warm fire.", prompt: "Choose the best word to fill in the blank.", choices: { A: "roast", B: "request", C: "imagine", D: "promise" }, ans: "A", hint: "cook over fire" },
      { id: "Q8", target: "letter", type: "Paraphrase", context: "Kids write a <u>letter</u> to Santa.", prompt: "What is a <u>letter</u>?", choices: { A: "A written message to someone", B: "A toy train", C: "A cold drink", D: "A tree branch" }, ans: "A", hint: "written note" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "How do some deaf kids talk to Santa?", choices: { A: "They use sign language", B: "They ring a bell", C: "They ride a train", D: "They paint a fence" }, ans: "A", hint: "Hands and face." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why is sign language helpful for deaf kids?", choices: { A: "It melts snow", B: "It lets them share wishes clearly", C: "It bakes cookies", D: "It fixes lights" }, ans: "B", hint: "Clear communication." }
    ],
    retell: ["Kids visit Deaf Village in Blackburn", "Everyone including Santa uses sign language", "Deaf kids roast marshmallows and ask for gifts"],
    bonusWords: [
      { id: "B1", word: "gift", pos: "noun", meaning: "something you give to someone", hint: "Syn: present" },
      { id: "B2", word: "transform", pos: "verb", meaning: "to change completely into something new", hint: "Also: magical scene" },
      { id: "B3", word: "cozy", pos: "adj.", meaning: "warm, comfortable, and safe", hint: "Also: next to a fire" },
      { id: "B4", word: "village", pos: "noun", meaning: "a small community where people gather", hint: "Also: Deaf Village" }
    ],
    bonusQuiz: [
      { id: "B1", target: "gift", type: "Bonus", context: "A wrapped <u>gift</u> sits under the tree.", prompt: "Another word for <u>gift</u> is ---.", choices: { A: "present", B: "shovel", C: "ladder", D: "cloud" }, ans: "A", hint: "give to someone" },
      { id: "B2", target: "transform", type: "Bonus", context: "Workers <u>transform</u> the room into a Winter Wonderland.", prompt: "To <u>transform</u> means to ---.", choices: { A: "hide", B: "change into something new", C: "freeze", D: "sweep" }, ans: "B", hint: "change completely" },
      { id: "B3", target: "cozy", type: "Bonus", context: "Kids sit by a <u>cozy</u> fire in Santa's grotto.", prompt: "What does <u>cozy</u> mean?", choices: { A: "Warm and comfortable", B: "Wet and windy", C: "Cold and hard", D: "Loud and sharp" }, ans: "A", hint: "warm fire" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Deaf Village Winter Wonderland.", prompt: "Which town is the Deaf Village Winter Wonderland in?", choices: { A: "Blackburn", B: "Sydney", C: "Toronto", D: "Seoul" }, ans: "A", hint: "Check the start of the video." }
    ]
  },
  {
    id: "vol17", volLabel: "Vol. 17", theme: "peach", channel: "BBC Newsround",
    videoId: "LszwCUz-H2s", videoTitle: "Who invented Lego?",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "LEGO started in Denmark in 1932 making wooden toys like a duck, and later patented the 1958 plastic brick still used today.",
    title: "How Did LEGO Toys Change?",
    words: [
      { num: 1, word: "evolve", pos: "verb", meaning: "to change and grow over time", hint: "Syn: develop" },
      { num: 2, word: "material", pos: "noun", meaning: "what something is made from", hint: "Also: wood or plastic" },
      { num: 3, word: "connect", pos: "verb", meaning: "to join pieces together", hint: "Opp: separate" },
      { num: 4, word: "design", pos: "verb", meaning: "to plan how something looks and works", hint: "Also: build plan" },
      { num: 5, word: "durable", pos: "adj.", meaning: "strong and able to last a long time", hint: "Opp: fragile" },
      { num: 6, word: "wooden", pos: "adj.", meaning: "made of wood", hint: "Also: tree material" },
      { num: 7, word: "bricks", pos: "noun", meaning: "small blocks used to build things", hint: "Also: building pieces" },
      { num: 8, word: "different", pos: "adj.", meaning: "not the same", hint: "Opp: same" }
    ],
    quiz: [
      { id: "Q1", target: "evolve", type: "Direct", context: "Toy makers <u>evolve</u> their ideas over years.", prompt: "What does <u>evolve</u> mean?", choices: { A: "Change and grow over time", B: "Go to sleep", C: "Drop a cup", D: "Turn off lights" }, ans: "A", hint: "change over time" },
      { id: "Q2", target: "material", type: "Blank", context: "Plastic is a strong _____ used for toys.", prompt: "Choose the best word to fill in the blank.", choices: { A: "song", B: "material", C: "dream", D: "bridge" }, ans: "B", hint: "made from" },
      { id: "Q3", target: "connect", type: "Synonym", context: "New bricks <u>connect</u> tightly.", prompt: "Another word for <u>connect</u> is ---.", choices: { A: "break", B: "join", C: "melt", D: "lose" }, ans: "B", hint: "put together" },
      { id: "Q4", target: "design", type: "Paraphrase", context: "Engineers <u>design</u> better bricks.", prompt: "To <u>design</u> means to ---.", choices: { A: "plan how it works", B: "eat lunch", C: "sweep sand", D: "nap late" }, ans: "A", hint: "plan and make" },
      { id: "Q5", target: "durable", type: "Inference", context: "The 1958 bricks stayed together in a <u>durable</u> way.", prompt: "A <u>durable</u> toy is ---.", choices: { A: "strong and long-lasting", B: "made of paper", C: "very wet", D: "invisible" }, ans: "A", hint: "lasts long" },
      { id: "Q6", target: "wooden", type: "Direct", context: "Early LEGO made a <u>wooden</u> duck.", prompt: "What is a <u>wooden</u> toy?", choices: { A: "Made of wood", B: "Made of ice", C: "Made of air", D: "A loud horn" }, ans: "A", hint: "wood" },
      { id: "Q7", target: "bricks", type: "Blank", context: "Kids stack _____ to build towers.", prompt: "Choose the best word to fill in the blank.", choices: { A: "bricks", B: "clouds", C: "rivers", D: "shoes" }, ans: "A", hint: "building blocks" },
      { id: "Q8", target: "different", type: "Paraphrase", context: "The duck was <u>different</u> from bricks.", prompt: "If two things are <u>different</u>, they are ---.", choices: { A: "not the same", B: "identical twins", C: "in one jar", D: "sleeping" }, ans: "A", hint: "not alike" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What did LEGO make long ago?", choices: { A: "Wooden toys like a duck", B: "Space rockets", C: "Paper boats", D: "Glass clocks" }, ans: "A", hint: "Check the first panel." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why did LEGO make the 1958 brick?", choices: { A: "So bricks stayed together better", B: "To make soup", C: "To fly kites", D: "To paint walls" }, ans: "A", hint: "Stronger fit." }
    ],
    retell: ["Started in Denmark in 1932 with wooden toys", "Made plastic binding bricks in 1949", "Patented the 1958 brick still used today"],
    bonusWords: [
      { id: "B1", word: "plastic", pos: "noun", meaning: "material used for bottles and toys", hint: "Also: molded" },
      { id: "B2", word: "invent", pos: "verb", meaning: "to create something new for the first time", hint: "Also: 1958 brick" },
      { id: "B3", word: "carpenter", pos: "noun", meaning: "a worker who builds things out of wood", hint: "Also: Ole Kirk Christiansen" },
      { id: "B4", word: "patent", pos: "verb", meaning: "to protect a new idea from being copied", hint: "Also: official right" }
    ],
    bonusQuiz: [
      { id: "B1", target: "plastic", type: "Bonus", context: "Many toys use <u>plastic</u>.", prompt: "What is <u>plastic</u>?", choices: { A: "A material for bottles and toys", B: "A bird nest", C: "A rain cloud", D: "A song" }, ans: "A", hint: "man-made material" },
      { id: "B2", target: "invent", type: "Bonus", context: "LEGO helped <u>invent</u> interlocking bricks.", prompt: "To <u>invent</u> means to ---.", choices: { A: "create something new", B: "erase", C: "spill", D: "fold" }, ans: "A", hint: "first time" },
      { id: "B3", target: "carpenter", type: "Bonus", context: "A master <u>carpenter</u> started the company.", prompt: "What does a <u>carpenter</u> do?", choices: { A: "Builds things with wood", B: "Flies airplanes", C: "Cooks pasta", D: "Fixes teeth" }, ans: "A", hint: "wood worker" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "LEGO origin.", prompt: "What does the Danish name 'Leg Godt' mean?", choices: { A: "Play well", B: "Run fast", C: "Build tall", D: "Sleep tight" }, ans: "A", hint: "Check the video at 0:49." }
    ]
  },
  {
    id: "vol18", volLabel: "Vol. 18", theme: "mint", channel: "Behind the News",
    videoId: "tgJWAjIfiaA", videoTitle: "Human-Powered Vehicles",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Students in Victoria race pedal-powered cars in a 24-hour race, training on bikes, steering with sticks, and working as a team.",
    title: "How Can Kids Get Ready to Race?",
    words: [
      { num: 1, word: "cooperate", pos: "verb", meaning: "to work together toward a goal", hint: "Syn: team up" },
      { num: 2, word: "endurance", pos: "noun", meaning: "the power to keep going for a long time", hint: "Also: 24-hour race" },
      { num: 3, word: "prepare", pos: "verb", meaning: "to get ready ahead of time", hint: "Syn: practice" },
      { num: 4, word: "repair", pos: "verb", meaning: "to fix something that is broken", hint: "Syn: mend" },
      { num: 5, word: "anxious", pos: "adj.", meaning: "feeling nervous or a little scared", hint: "Syn: worried" },
      { num: 6, word: "riders", pos: "noun", meaning: "people who ride bikes or pedal cars", hint: "Also: racers" },
      { num: 7, word: "track", pos: "noun", meaning: "a path made for racing", hint: "Also: race loop" },
      { num: 8, word: "flat", pos: "adj.", meaning: "having little or no air inside", hint: "Also: flat tire" }
    ],
    quiz: [
      { id: "Q1", target: "cooperate", type: "Direct", context: "Teammates <u>cooperate</u> during the race.", prompt: "What does <u>cooperate</u> mean?", choices: { A: "Work together as a team", B: "Sleep through lunch", C: "Drop the wheel", D: "Close the track" }, ans: "A", hint: "work together" },
      { id: "Q2", target: "endurance", type: "Paraphrase", context: "A 24-hour race takes strong <u>endurance</u>.", prompt: "What is <u>endurance</u>?", choices: { A: "Keeping going for a long time", B: "A paint brush", C: "A paper hat", D: "A tiny spoon" }, ans: "A", hint: "long time" },
      { id: "Q3", target: "prepare", type: "Blank", context: "Kids _____ on bikes before the big race.", prompt: "Choose the best word to fill in the blank.", choices: { A: "prepare", B: "freeze", C: "borrow", D: "whisper" }, ans: "A", hint: "get ready" },
      { id: "Q4", target: "repair", type: "Synonym", context: "Racers <u>repair</u> flat tires fast.", prompt: "Another word for <u>repair</u> is ---.", choices: { A: "fix", B: "lose", C: "burn", D: "fold" }, ans: "A", hint: "mend" },
      { id: "Q5", target: "anxious", type: "Inference", context: "A rider feels <u>anxious</u> at the start line.", prompt: "Someone who feels <u>anxious</u> is ---.", choices: { A: "nervous or worried", B: "fast asleep", C: "made of stone", D: "eating soup" }, ans: "A", hint: "worried" },
      { id: "Q6", target: "riders", type: "Direct", context: "The <u>riders</u> push pedals to move.", prompt: "Who are <u>riders</u>?", choices: { A: "People riding bikes or race cars", B: "Store clerks", C: "Bakers", D: "Painters" }, ans: "A", hint: "racers" },
      { id: "Q7", target: "track", type: "Blank", context: "Teams drive around the _____ many times.", prompt: "Choose the best word to fill in the blank.", choices: { A: "track", B: "pillow", C: "envelope", D: "teapot" }, ans: "A", hint: "racing path" },
      { id: "Q8", target: "flat", type: "Paraphrase", context: "A <u>flat</u> tire needs air.", prompt: "A <u>flat</u> tire has ---.", choices: { A: "little or no air inside", B: "extra candy", C: "bright feathers", D: "loud music" }, ans: "A", hint: "no air" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "How long does the race go on?", choices: { A: "For 24 hours", B: "For 5 minutes", C: "For 1 hour", D: "For 1 week" }, ans: "A", hint: "Check the second panel." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "What helps a rider who feels scared before the race?", choices: { A: "Talking with friends", B: "Hiding the car", C: "Skipping practice", D: "Popping tires" }, ans: "A", hint: "Team support." }
    ],
    retell: ["Students train on push bikes and in cars", "Steer with sticks and pedal without stopping", "Race 24 hours in South Australia"],
    bonusWords: [
      { id: "B1", word: "pedal", pos: "noun", meaning: "foot part that moves a bike", hint: "Also: push with foot" },
      { id: "B2", word: "steer", pos: "verb", meaning: "to guide where a vehicle goes", hint: "Also: steering sticks" },
      { id: "B3", word: "confidence", pos: "noun", meaning: "feeling sure that you can do well", hint: "Also: leadership" },
      { id: "B4", word: "maintenance", pos: "noun", meaning: "taking care of tools or vehicles so they work", hint: "Also: fixing brakes" }
    ],
    bonusQuiz: [
      { id: "B1", target: "pedal", type: "Bonus", context: "Riders push each <u>pedal</u>.", prompt: "What is a <u>pedal</u>?", choices: { A: "A part you push with your foot", B: "A soup bowl", C: "A winter coat", D: "A book cover" }, ans: "A", hint: "foot part" },
      { id: "B2", target: "steer", type: "Bonus", context: "Two sticks help riders <u>steer</u> the car.", prompt: "To <u>steer</u> means to ---.", choices: { A: "guide which way it goes", B: "stop breathing", C: "paint wheels", D: "take a nap" }, ans: "A", hint: "turn left or right" },
      { id: "B3", target: "confidence", type: "Bonus", context: "Racing helped the student grow <u>confidence</u>.", prompt: "What is <u>confidence</u>?", choices: { A: "Feeling sure you can do well", B: "Being lost", C: "A flat tire", D: "A loud bell" }, ans: "A", hint: "believe in yourself" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Human-Powered Vehicles.", prompt: "What do the kids use inside the car to turn?", choices: { A: "Two steering sticks", B: "A boat sail", C: "A horse rope", D: "A computer mouse" }, ans: "A", hint: "Check the inside of the car." }
    ]
  },
  {
    id: "vol19", volLabel: "Vol. 19", theme: "lavender", channel: "Behind the News",
    videoId: "vPHDU2_M7G4", videoTitle: "Food Standards",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "Food standards require clear labels showing ingredients and origin, and tests investigate whether products like tomatoes match their claims.",
    title: "What Is on a Food Label?",
    words: [
      { num: 1, word: "verify", pos: "verb", meaning: "to check if something is true", hint: "Syn: test / confirm" },
      { num: 2, word: "accurate", pos: "adj.", meaning: "correct and without mistakes", hint: "Opp: wrong" },
      { num: 3, word: "origin", pos: "noun", meaning: "where something comes from", hint: "Also: country source" },
      { num: 4, word: "hazard", pos: "noun", meaning: "a danger that can make people sick", hint: "Also: germs or nuts" },
      { num: 5, word: "contaminate", pos: "verb", meaning: "to make food dirty or unsafe", hint: "Also: germs get in" },
      { num: 6, word: "tested", pos: "verb", meaning: "checked carefully to find out more", hint: "Also: lab check" },
      { num: 7, word: "wrong", pos: "adj.", meaning: "not right or not true", hint: "Opp: right" },
      { num: 8, word: "germs", pos: "noun", meaning: "tiny things that can make people sick", hint: "Also: wash hands" }
    ],
    quiz: [
      { id: "Q1", target: "verify", type: "Direct", context: "Reporters <u>verify</u> where tomatoes grow.", prompt: "What does <u>verify</u> mean?", choices: { A: "Check if something is true", B: "Eat dessert", C: "Fold a shirt", D: "Ring a bell" }, ans: "A", hint: "check truth" },
      { id: "Q2", target: "accurate", type: "Synonym", context: "Labels should be <u>accurate</u>.", prompt: "Another word for <u>accurate</u> is ---.", choices: { A: "correct", B: "noisy", C: "purple", D: "melted" }, ans: "A", hint: "no mistakes" },
      { id: "Q3", target: "origin", type: "Blank", context: "A food label can show the _____ of tomatoes.", prompt: "Choose the best word to fill in the blank.", choices: { A: "origin", B: "pillow", C: "ladder", D: "whisper" }, ans: "A", hint: "where it comes from" },
      { id: "Q4", target: "hazard", type: "Paraphrase", context: "Hidden nuts can be a <u>hazard</u>.", prompt: "What is a <u>hazard</u>?", choices: { A: "A danger that can hurt people", B: "A happy song", C: "A clean spoon", D: "A sunny park" }, ans: "A", hint: "danger" },
      { id: "Q5", target: "contaminate", type: "Inference", context: "Dirty hands can <u>contaminate</u> snacks.", prompt: "To <u>contaminate</u> food means to ---.", choices: { A: "make it dirty or unsafe", B: "wrap it in ribbon", C: "cool it with ice", D: "read it aloud" }, ans: "A", hint: "make unsafe" },
      { id: "Q6", target: "tested", type: "Direct", context: "A news team <u>tested</u> tomato food.", prompt: "What does <u>tested</u> mean here?", choices: { A: "Checked to find out more", B: "Threw on the roof", C: "Painted green", D: "Sold for toys" }, ans: "A", hint: "lab check" },
      { id: "Q7", target: "wrong", type: "Blank", context: "Some companies said the news was _____.", prompt: "Choose the best word to fill in the blank.", choices: { A: "wrong", B: "tall", C: "round", D: "quiet" }, ans: "A", hint: "not right" },
      { id: "Q8", target: "germs", type: "Paraphrase", context: "<u>Germs</u> can spread in dirty places.", prompt: "What are <u>germs</u>?", choices: { A: "Tiny things that can make people sick", B: "Big trucks", C: "Warm blankets", D: "Paper stars" }, ans: "A", hint: "tiny microbes" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What do food labels tell us?", choices: { A: "What is in food and where it comes from", B: "How fast a car drives", C: "Which movie wins", D: "How to tie skates" }, ans: "A", hint: "Check the label panel." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why can missing nut labels be risky?", choices: { A: "Some people get sick from nuts", B: "Boxes turn blue", C: "Spoons melt", D: "Doors lock" }, ans: "A", hint: "Allergy safety." }
    ],
    retell: ["Labels must show ingredients and origin", "Tests checked tomato labels in Australia", "Authorities inspect businesses for safety"],
    bonusWords: [
      { id: "B1", word: "ingredients", pos: "noun", meaning: "the foods used to make a dish or product", hint: "Also: on food labels" },
      { id: "B2", word: "allergy", pos: "noun", meaning: "when a food makes your body sick", hint: "Also: nuts" },
      { id: "B3", word: "inspect", pos: "verb", meaning: "look closely at something", hint: "Syn: examine" },
      { id: "B4", word: "standards", pos: "noun", meaning: "official rules that keep food safe", hint: "Also: food laws" }
    ],
    bonusQuiz: [
      { id: "B1", target: "ingredients", type: "Bonus", context: "Labels list the <u>ingredients</u> inside.", prompt: "What are <u>ingredients</u>?", choices: { A: "Foods used to make a dish", B: "Metal coins", C: "Snow boots", D: "Toy drums" }, ans: "A", hint: "what's inside" },
      { id: "B2", target: "allergy", type: "Bonus", context: "People with a nut <u>allergy</u> must read labels.", prompt: "Why do people check for an <u>allergy</u>?", choices: { A: "A food could make them sick", B: "It makes boxes shine", C: "It plays music", D: "It cooks faster" }, ans: "A", hint: "stay safe" },
      { id: "B3", target: "inspect", type: "Bonus", context: "Regulators <u>inspect</u> food businesses.", prompt: "To <u>inspect</u> means to ---.", choices: { A: "look closely at", B: "throw away", C: "sing to", D: "bury" }, ans: "A", hint: "look closely" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Food Standards.", prompt: "Which rule tells companies to label what is inside food?", choices: { A: "Food standards (it is the law)", B: "Sports rules", C: "Movie ratings", D: "Bus schedules" }, ans: "A", hint: "Check the video at 0:55." }
    ]
  },
  {
    id: "vol20", volLabel: "Vol. 20", theme: "sky", channel: "BBC Newsround",
    videoId: "xdqHOWTQU_o", videoTitle: "How to Recycle Tech: Find Hidden Treasure!",
    nasHint: "/네트워크 저장공간/SATURDAYTNAS200/media/Lucas/Newsletter/ (파일 앱에서 재생)",
    summary: "UK kids hunt for old electricals like phones and Christmas lights to recover precious metals like copper, gold, and lithium and prevent battery fires.",
    title: "What Can We Do With Old Phones?",
    words: [
      { num: 1, word: "conserve", pos: "verb", meaning: "to save and protect useful things", hint: "Syn: save" },
      { num: 2, word: "reuse", pos: "verb", meaning: "to use old parts again for new things", hint: "Also: recycle" },
      { num: 3, word: "prevent", pos: "verb", meaning: "to stop something bad from happening", hint: "Syn: avoid" },
      { num: 4, word: "component", pos: "noun", meaning: "a piece that makes up a machine", hint: "Syn: part" },
      { num: 5, word: "discard", pos: "verb", meaning: "to throw away as trash", hint: "Opp: keep" },
      { num: 6, word: "metal", pos: "noun", meaning: "a strong material used for tools or wire", hint: "Also: copper / gold" },
      { num: 7, word: "batteries", pos: "noun", meaning: "small objects that give power", hint: "Also: power cells" },
      { num: 8, word: "recycle", pos: "verb", meaning: "to make old things into new things", hint: "Also: green bin" }
    ],
    quiz: [
      { id: "Q1", target: "conserve", type: "Direct", context: "Recycling helps <u>conserve</u> metal.", prompt: "What does <u>conserve</u> mean?", choices: { A: "Save and protect useful things", B: "Break glass", C: "Lose keys", D: "Skip dinner" }, ans: "A", hint: "save" },
      { id: "Q2", target: "reuse", type: "Synonym", context: "People <u>reuse</u> working phone parts.", prompt: "Another word for <u>reuse</u> is ---.", choices: { A: "use again", B: "melt away", C: "hide forever", D: "dig up" }, ans: "A", hint: "again" },
      { id: "Q3", target: "prevent", type: "Blank", context: "Safe sorting can _____ trash fires.", prompt: "Choose the best word to fill in the blank.", choices: { A: "prevent", B: "borrow", C: "paint", D: "whisper" }, ans: "A", hint: "stop bad events" },
      { id: "Q4", target: "component", type: "Paraphrase", context: "A battery is a key <u>component</u>.", prompt: "What is a <u>component</u>?", choices: { A: "A part that makes up something", B: "A snow cone", C: "A bedtime story", D: "A garden fence" }, ans: "A", hint: "part" },
      { id: "Q5", target: "discard", type: "Inference", context: "Do not <u>discard</u> old batteries in normal bins.", prompt: "To <u>discard</u> means to ---.", choices: { A: "throw away as trash", B: "polish gold", C: "plant seeds", D: "read aloud" }, ans: "A", hint: "throw out" },
      { id: "Q6", target: "metal", type: "Direct", context: "Phones have useful <u>metal</u> inside.", prompt: "What is <u>metal</u>?", choices: { A: "A material used for spoons or wires", B: "A cloud", C: "A puppy", D: "A blanket" }, ans: "A", hint: "material" },
      { id: "Q7", target: "batteries", type: "Blank", context: "Old phones hold _____ that give power.", prompt: "Choose the best word to fill in the blank.", choices: { A: "batteries", B: "cookies", C: "hats", D: "flowers" }, ans: "A", hint: "power" },
      { id: "Q8", target: "recycle", type: "Paraphrase", context: "Kids <u>recycle</u> lights and phones.", prompt: "To <u>recycle</u> means to ---.", choices: { A: "make old things into new things", B: "burn paper", C: "sleep late", D: "lock gates" }, ans: "A", hint: "new things" }
    ],
    newsCheck: [
      { id: "Q9", skill: "Key Detail", type: "News Check", context: "", prompt: "What can kids recycle in the story?", choices: { A: "Phones, lights, and batteries", B: "Only ice cream", C: "Sand castles", D: "Tree trunks" }, ans: "A", hint: "Check the bottom panel." },
      { id: "Q10", skill: "Cause & Effect", type: "News Check", context: "", prompt: "Why can batteries in the trash be dangerous?", choices: { A: "They can start fires", B: "They turn into cake", C: "They float away", D: "They sing songs" }, ans: "A", hint: "Fire risk." }
    ],
    retell: ["Old tech hides precious metals", "Trash batteries caused over 1,000 UK fires", "Recycle anything with a plug, battery, or cable"],
    bonusWords: [
      { id: "B1", word: "electricals", pos: "noun", meaning: "things with a plug, battery, or cable", hint: "Also: phones & hairdryers" },
      { id: "B2", word: "precious", pos: "adj.", meaning: "very valuable and worth saving", hint: "Also: gold & copper" },
      { id: "B3", word: "cable", pos: "noun", meaning: "a wire that carries power to a device", hint: "Also: charger cord" },
      { id: "B4", word: "recover", pos: "verb", meaning: "get back useful materials", hint: "Also: reuse" }
    ],
    bonusQuiz: [
      { id: "B1", target: "electricals", type: "Bonus", context: "Old <u>electricals</u> can be recycled.", prompt: "What are <u>electricals</u>?", choices: { A: "Items with a plug, battery, or cable", B: "Mud pies", C: "Paper clips", D: "Wooden spoons" }, ans: "A", hint: "plugs & cables" },
      { id: "B2", target: "precious", type: "Bonus", context: "Phones hold <u>precious</u> metals like gold.", prompt: "What does <u>precious</u> mean?", choices: { A: "Very valuable and worth saving", B: "Very loud", C: "Cheap and broken", D: "Wet and soft" }, ans: "A", hint: "valuable" },
      { id: "B3", target: "recover", type: "Bonus", context: "Labs <u>recover</u> copper from wires.", prompt: "To <u>recover</u> means to ---.", choices: { A: "get back useful materials", B: "drop into mud", C: "forget", D: "break" }, ans: "A", hint: "get back" },
      { id: "B4", target: "Video Check!", type: "Bonus", context: "Hidden Treasure Hunt.", prompt: "About how much of old electronics can be recycled into new products?", choices: { A: "About 75%", B: "Only 5%", C: "0%", D: "About 10%" }, ans: "A", hint: "Check the video at 1:14." }
    ]
  }

    ]
  }
];
