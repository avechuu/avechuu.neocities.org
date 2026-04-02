document.body.style.opacity = 0;
window.onload = () => {
  setTimeout(() => {
    document.body.style.transition = "opacity 0.6s";
    document.body.style.opacity = 1;
  }, 300);
};

const screen = document.getElementById("screen");
const toggleCenterBtn = document.getElementById("toggleCenterBtn");
const focusLetterBtn = document.getElementById("focusLetterBtn");

const chatLog = document.getElementById("chatLog");

const letterStatus = document.getElementById("letterStatus");
const letterSectionsContainer = document.getElementById("letterSections");

const codeInput = document.querySelector(".code-input");
const submitBtn = document.querySelector(".action-btn");

const SUCCESS_MESSAGES = [
  "Good job my love~! Onto the next one",
  "I'm so proud of you <3 next one?",
  "Well done, you're smarter than you look /J!!",
  "Is the puzzle too easy or are you too smart?"
];

const FAIL_MESSAGES = [
  "Ehrm... try again my love",
  "It's okay... keep trying!",
  "Are... are you sure that's the answer...?",
  "T-... That's not it..."
];

let lastSuccessMessage = "";
let lastFailMessage = "";

function getRandomMessage(pool, type = "generic") {
  let lastMessage = "";

  if (type === "success") lastMessage = lastSuccessMessage;
  if (type === "fail") lastMessage = lastFailMessage;

  let options = pool;

  if (pool.length > 1) {
    options = pool.filter((msg) => msg !== lastMessage);
  }

  const chosen = options[Math.floor(Math.random() * options.length)];

  if (type === "success") lastSuccessMessage = chosen;
  if (type === "fail") lastFailMessage = chosen;

  return chosen;
}

/* =========================================================
   PANEL CONTROLS
========================================================= */

let letterFocus = false;

toggleCenterBtn?.addEventListener("click", () => {
  letterFocus = !letterFocus;
  screen.classList.toggle("letter-focus", letterFocus);
});

focusLetterBtn?.addEventListener("click", () => {
  letterFocus = !letterFocus;
  screen.classList.toggle("letter-focus", letterFocus);
});

/* =========================================================
   CHAT SYSTEM
========================================================= */

function scrollChatToBottom() {
  chatLog.scrollTop = chatLog.scrollHeight;
}

function createChatLine(text = "", speaker = "system") {
  const line = document.createElement("div");
  line.classList.add("chat-line", speaker);
  line.textContent = text;
  return line;
}

function addChatMessage(text, speaker = "system") {
  const line = createChatLine(text, speaker);
  chatLog.appendChild(line);
  scrollChatToBottom();
  return line;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function typeChatMessage(text, speaker = "system", speed = 18) {
  const line = createChatLine("", speaker);
  line.classList.add("typing");
  chatLog.appendChild(line);
  scrollChatToBottom();

  for (let i = 0; i < text.length; i++) {
    line.textContent += text[i];
    scrollChatToBottom();
    await sleep(speed);
  }

  line.classList.remove("typing");
  return line;
}

async function playChatSequence(messages = []) {
  for (const msg of messages) {
    const { text = "", speaker = "system", typewriter = true, speed = 18, delayAfter = 500 } = msg;

    if (typewriter) {
      await typeChatMessage(text, speaker, speed);
    } else {
      addChatMessage(text, speaker);
    }

    await sleep(delayAfter);
  }
}

/* =========================================================
   LETTER DATA
========================================================= */

const letterFragments = [
  {
    title: "The Entree",
    content: `
            <p>Dear Jay,</p>
            <p>
                I hope this letter finds you well. Unfortunately for you, because it can't
                just be as simple as reading the letter, you're going to have solve puzzles to unlock these okay?
            </p>
        `
  },
  {
    title: "The Gift in Question",
    content: `
            <p>
               HAPPY WHITE DAY &lt;333 I STILL CAN'T BELIEVE YOU MANAGED
               TO KEEP IT HIDDEN FOR ALMOST A WHOLE MONTH THAT YOU WERE THE ONE WHO
               GAVE ME THAT CHOCOLATE, YOU SNEAKY LIL' DEVIL
            </p>
            <p>
                But honestly, I’m glad you did. And I’m also SORRY FOR NOT BEING ABLE
                TO GIVE YOU AN ACTUAL PHYSICAL GIFT THIS IS THE BEST I CAN DO WITH SUCH
                A SHORT TIMEFRAME :&lt;&lt;&lt;&lt;
            </p>
            <p>
                Still, even if this isn’t something you can hold in your hands, I hope
                you can still feel how much love I’m trying to put into it
            </p>
        `
  },
  {
    title: "In The Morning I Think of You",
    content: `
            <p>
              I don’t think you realize just how much you mean to me, both before and
              after we started dating. Every morning, one of the first things I do is
              check my phone to see if you've texted me
            </p>
            <p>
              I literally let myself look like a complete idiot by giggling in class
              over your messages. Especially after we started dating, my mom has started
              to question on what the hell could I possibly giggling at!! Wh9o knows how long I
              can keep hiding this...
            </p>
            <p>
              And a lot of moments at school has suddenly became more valuable to me, and only
              because you were there. Even if we weren't talking, even if we weren't sitting close,
              I still savor those moments
            </p>
            <p>
              I originally wanted to save everything I’ve been feeling and let it all
              spill out on White Day, but life had other plans and I kinda lowkey
              already spilled a majority of it to you in the days before... heh...
            </p>
        `
  },
  {
    title: "The Xrd Confession",
    content: `
            <p>But regardless, I still want to say it properly</p>
            <p>
                My dear Jay, Ivan, Tifa, and all your other names,
                I LOVEEEEEEEEEEEEEEE YOU WITH ALL MY HEART
            </p>
            <p>
                I don’t care what you say about yourself (well I do care), you are as PERFECT as perfect
                can get, and I will keep saying that no matter how many times it takes until you get it permanently
                engraved in your head
            </p>
            <p>
                You asked me before to name five things I love about you, but honestly,
                I could go on forever, but here a few more okay my love?
            </p>
        `
  },
  {
    title: "What you are",
    content: `
            <p>
                I love how supportive you are. You always push me to be a better
                version of myself, even when there’s nothing in it for you
            </p>
            <p>
                I love how humble you are, I think you downplay yourself way
                too much. You have every right to brag, and yet you never do
            </p>
            <p>
                And okay, maybe this shouldn’t count as one, but I refuse to be
                dishonest: I LOVE HOW GENEROUS YOU ARE TO ME
            </p>
            <p>
              When you got me that Dog Day plushie I was genuinely so touched, you
              remembered I have a Catnap plushie... that's thought... put into my birthday
            </p>
            <p>
              That was the first time anyone had given a thought to my birthday gift, usually they just
              give me money. The fact that you bought something that you had thought to be associated to me
              is just really... amazing...
            </p>
        `
  },
  {
    title: "How you are",
    content: `
            <p>
                I love how you tolerate my shit. Enough said. I know I can be a lot to
                deal with sometimes, but even with all of that, you still chose to be
                friends with me... and then you chose to DATE me?? UHM HELLO??
            </p>
            <p>
                And maybe this is slightly embarrassing to admit, but I also kind of
                love how you <em>don’t</em> tolerate my shit sometimes
            </p>
            <p>
                It doesn’t happen often, but there are moments where you get assertive,
                and GODDD let me tell you... it does things to me
            </p>
            <p>
               And you try to understand me... you try to understand what kind of person I
               am and why I do the things I do, you don't just assume what I am, you want
               to know why I am the way I am
            </p>
        `
  },
  {
    title: "The Dessert",
    content: `
            <p>
                Every moment with you feels special. Even when I think back to the days
                when we weren’t that close yet, if you were there, those days somehow
                feel more important to me now
            </p>
            <p>You’re the first person who’s ever truly <em>gotten</em> me.</p>
            <p>I still can’t believe you chose me. Despite everything</p>
            <p>
                I know things won’t always be as easy or as happy as they are right
                now. But if it’s you, then I want to try. I want to keep choosing you
                the same way you chose me
            </p>
            <p>
                So if this little puzzle-filled letter has to be my White Day return
                gift, let it at least serve as proof of one thing:
            </p>
            <p><strong>I am completely, genuinely, and fully in love with you.</strong></p>
            <p>Happy White Day, my love</p>
            <div class="letter-signoff">
                <p>Your dearest,</p>
                <p>Avery + Evan + Fauzan</p>
            </div>
        `
  }
];

/* =========================================================
   LETTER SYSTEM
========================================================= */

let unlockedCount = 1; // first section visible by default

function getReconstructionPercent() {
  return Math.round((unlockedCount / letterFragments.length) * 100);
}

function updateLetterStatus() {
  letterStatus.textContent = `RECONSTRUCTION: ${getReconstructionPercent()}%`;
}

function createLetterSection(fragment, index) {
  const sectionNumber = index + 1;
  const isUnlocked = sectionNumber <= unlockedCount;
  const isExpanded = sectionNumber === 1;

  const section = document.createElement("div");
  section.className = `letter-section ${isUnlocked ? "unlocked" : "locked"} ${isExpanded ? "expanded" : ""}`;
  section.dataset.section = sectionNumber;

  section.innerHTML = `
        <button class="letter-section-header" type="button">
            <span class="letter-section-title">${fragment.title}</span>
            <span class="letter-section-meta">${isUnlocked ? `[FRAGMENT ${sectionNumber}]` : "[LOCKED]"}</span>
        </button>
        <div class="letter-section-body">
            <div class="letter-section-content">
                ${isUnlocked ? fragment.content : `<p>[ DATA CORRUPTED — COMPLETE MEMORY RECOVERY TO RESTORE THIS FRAGMENT ]</p>`}
            </div>
        </div>
    `;

  return section;
}

function renderLetterSections() {
  letterSectionsContainer.innerHTML = "";

  letterFragments.forEach((fragment, index) => {
    const section = createLetterSection(fragment, index);
    letterSectionsContainer.appendChild(section);
  });

  bindLetterAccordion();
  updateLetterStatus();
}

function bindLetterAccordion() {
  const sections = Array.from(document.querySelectorAll(".letter-section"));

  sections.forEach((section) => {
    const header = section.querySelector(".letter-section-header");

    header.addEventListener("click", () => {
      if (!section.classList.contains("unlocked")) return;

      const alreadyExpanded = section.classList.contains("expanded");

      sections.forEach((s) => s.classList.remove("expanded"));

      if (!alreadyExpanded) {
        section.classList.add("expanded");
      }
    });
  });
}

function unlockLetterSection(sectionNumber) {
  if (sectionNumber < 1 || sectionNumber > letterFragments.length) return false;
  if (sectionNumber <= unlockedCount) return false;

  unlockedCount = sectionNumber;
  renderLetterSections();

  const section = document.querySelector(`.letter-section[data-section="${sectionNumber}"]`);
  if (section) {
    section.classList.add("newly-unlocked", "expanded");

    const meta = section.querySelector(".letter-section-meta");
    const content = section.querySelector(".letter-section-content");

    if (meta) meta.textContent = `[FRAGMENT ${sectionNumber}]`;
    if (content) content.innerHTML = letterFragments[sectionNumber - 1].content;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    setTimeout(() => {
      section.classList.remove("newly-unlocked");
    }, 900);
  }

  return true;
}

function unlockNextLetterSection() {
  return unlockLetterSection(unlockedCount + 1);
}

function isLetterComplete() {
  return unlockedCount >= letterFragments.length;
}

/* =========================================================
   PUZZLE / PROGRESSION SYSTEM
========================================================= */

const puzzles = [
  {
    id: 1,
    type: "input",
    title: "Fragment Recovery 01",
    description: "Who does Avery love most?",
    prompt: "You might know this person very well",
    answer: "JAY",
    aliases: ["IVAN", "TIFA", "MY LOVE", "CROMIUM", "CROCHACHO", "WIDYADHANA"]
  },
  {
    id: 2,
    type: "input",
    title: "Fragment Recovery 02",
    description: "What 3 words can solve every puzzle in my heart?",
    prompt: "We've said these words too much hehe",
    answer: "I love you",
    aliases: ["Ily"]
  },
  {
    id: 3,
    type: "choice",
    title: "Fragment Recovery 03",
    description: "A little birdie' told me once that you're the only one for me",
    question: "What type of bird do I associate you with?",
    options: ["Mockingbird", "Hummingbird", "Stork", "Eagle"],
    answer: "Mockingbird"
  },
  {
    id: 4,
    type: "choice",
    title: "Fragment Recovery 04",
    description: "Hmmm this should be very easy, no looking it up!",
    question: "At what hour and minute were we officially dating?",
    options: ["07:24 PM", "07:42 AN", "67:67 TS", "07:24 AM"],
    answer: "07:24 AM"
  },
  {
    id: 5,
    type: "input",
    title: "Fragment Recovery 05",
    description: "What do I love about you the most?",
    prompt: "Don't overthink this one",
    answer: "everything",
    aliases: ["all"]
  },
  {
    id: 6,
    type: "input",
    title: "Fragment Recovery 06",
    description: "Now that you’ve solved everything… what have I been trying to tell you this whole time?",
    prompt: "heh...",
    answer: "I LOVE YOU",
    aliases: ["LOVE", "ILOVEYOU"]
  }
];

let currentPuzzleIndex = 0;

function getCurrentPuzzle() {
  return puzzles[currentPuzzleIndex] || null;
}

function renderCurrentPuzzle() {
  const puzzle = getCurrentPuzzle();
  const memoryCard = document.querySelector(".memory-card");

  if (!memoryCard) return;

  if (!puzzle) {
    memoryCard.innerHTML = `
      <div class="memory-label">ACTIVE MODULE</div>
      <h2>All Fragments Recovered</h2>
      <p>The letter has been fully restored. You may now read the complete transmission.</p>
      <div class="mini-game">
        <p class="mini-game-label">STATUS</p>
        <p style="margin:0; color: var(--text-main); font-family: var(--font-body);">
          Reconstruction complete.
        </p>
      </div>
    `;
    return;
  }

  if (puzzle.type === "input") {
    renderInputPuzzle(memoryCard, puzzle);
  } else if (puzzle.type === "choice") {
    renderChoicePuzzle(memoryCard, puzzle);
  } else if (puzzle.type === "sequence") {
    renderSequencePuzzle(memoryCard, puzzle);
  }
}

function renderInputPuzzle(memoryCard, puzzle) {
  memoryCard.innerHTML = `
    <div class="memory-label">ACTIVE MODULE</div>
    <h2>${puzzle.title}</h2>
    <p>${puzzle.description}</p>

    <div class="mini-game">
      <p class="mini-game-label">${puzzle.prompt}</p>
      <input type="text" class="code-input" placeholder="...." />
      <button class="action-btn">SUBMIT</button>
    </div>
  `;

  bindInputPuzzle();
}

function renderChoicePuzzle(memoryCard, puzzle) {
  const optionsHTML = puzzle.options
    .map(
      (option) => `
        <button class="choice-btn" data-value="${option}">
          ${option}
        </button>
      `
    )
    .join("");

  memoryCard.innerHTML = `
    <div class="memory-label">ACTIVE MODULE</div>
    <h2>${puzzle.title}</h2>
    <p>${puzzle.description}</p>

    <div class="mini-game">
      ${puzzle.sequenceText ? `<p class="mini-game-label">${puzzle.sequenceText}</p>` : ""}
      <p class="choice-question">${puzzle.question}</p>
      <div class="choice-grid">
        ${optionsHTML}
      </div>
    </div>
  `;

  bindChoicePuzzle();
}

function renderSequencePuzzle(memoryCard, puzzle) {
  const itemsHTML = puzzle.items
    .map(
      (item, index) => `
        <button class="sequence-btn" data-index="${index}" data-value="${item}">
          ${item}
        </button>
      `
    )
    .join("");

  memoryCard.innerHTML = `
    <div class="memory-label">ACTIVE MODULE</div>
    <h2>${puzzle.title}</h2>
    <p>${puzzle.description}</p>

    <div class="mini-game">
      <p class="mini-game-label">${puzzle.question}</p>
      <div class="sequence-progress">Selected: <span class="sequence-output">—</span></div>
      <div class="sequence-grid">
        ${itemsHTML}
      </div>
      <div class="sequence-actions">
        <button class="action-btn sequence-submit">SUBMIT ORDER</button>
        <button class="action-btn secondary sequence-reset">RESET</button>
      </div>
    </div>
  `;

  bindSequencePuzzle();
}

function bindInputPuzzle() {
  const input = document.querySelector(".code-input");
  const button = document.querySelector(".action-btn");

  if (!input || !button) return;

  const submit = async () => {
    const puzzle = getCurrentPuzzle();
    if (!puzzle) return;

    const value = input.value.trim().toUpperCase();
    const validAnswers = [puzzle.answer, ...(puzzle.aliases || [])].map((a) => a.toUpperCase());

    if (validAnswers.includes(value)) {
      input.disabled = true;
      button.disabled = true;

      await completePuzzle(puzzle.id);
    } else {
      input.value = "";
      input.placeholder = "ACCESS DENIED";

      await playChatSequence([
        {
          text: "[SYS] Invalid access code.",
          speaker: "system",
          speed: 14,
          delayAfter: 250
        },
        {
          text: getRandomMessage(FAIL_MESSAGES, "fail"),
          speaker: "you",
          speed: 20,
          delayAfter: 250
        }
      ]);
    }
  };

  button.addEventListener("click", submit);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submit();
  });
}

function bindChoicePuzzle() {
  const buttons = Array.from(document.querySelectorAll(".choice-btn"));
  const puzzle = getCurrentPuzzle();

  if (!buttons.length || !puzzle) return;

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.value;

      buttons.forEach((btn) => (btn.disabled = true));

      if (value === puzzle.answer) {
        button.classList.add("correct");
        await completePuzzle(puzzle.id);
      } else {
        button.classList.add("wrong");

        await playChatSequence([
          {
            text: "[SYS] Selection mismatch.",
            speaker: "system",
            speed: 14,
            delayAfter: 250
          },
          {
            text: getRandomMessage(FAIL_MESSAGES, "fail"),
            speaker: "you",
            speed: 20,
            delayAfter: 250
          }
        ]);

        buttons.forEach((btn) => {
          btn.disabled = false;
          btn.classList.remove("wrong");
        });
      }
    });
  });
}

function bindSequencePuzzle() {
  const puzzle = getCurrentPuzzle();
  const buttons = Array.from(document.querySelectorAll(".sequence-btn"));
  const submitBtn = document.querySelector(".sequence-submit");
  const resetBtn = document.querySelector(".sequence-reset");
  const output = document.querySelector(".sequence-output");

  if (!puzzle || !buttons.length || !submitBtn || !resetBtn || !output) return;

  let selectedOrder = [];

  function updateOutput() {
    output.textContent = selectedOrder.length ? selectedOrder.join(" → ") : "—";
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.value;

      if (selectedOrder.includes(value)) return;

      selectedOrder.push(value);
      button.disabled = true;
      button.classList.add("selected");
      updateOutput();
    });
  });

  resetBtn.addEventListener("click", () => {
    selectedOrder = [];
    buttons.forEach((button) => {
      button.disabled = false;
      button.classList.remove("selected", "wrong");
    });
    updateOutput();
  });

  submitBtn.addEventListener("click", async () => {
    const correctOrder = puzzle.items;

    const isCorrect =
      selectedOrder.length === correctOrder.length &&
      selectedOrder.every((item, index) => item === correctOrder[index]);

    if (isCorrect) {
      buttons.forEach((button) => (button.disabled = true));
      submitBtn.disabled = true;
      resetBtn.disabled = true;

      await completePuzzle(puzzle.id);
    } else {
      buttons.forEach((button) => button.classList.add("wrong"));

      await playChatSequence([
        {
          text: "[SYS] Sequence integrity failure.",
          speaker: "system",
          speed: 14,
          delayAfter: 250
        },
        {
          text: getRandomMessage(FAIL_MESSAGES, "fail"),
          speaker: "you",
          speed: 20,
          delayAfter: 250
        }
      ]);

      selectedOrder = [];
      buttons.forEach((button) => {
        button.disabled = false;
        button.classList.remove("selected", "wrong");
      });
      updateOutput();
    }
  });
}

async function completePuzzle(puzzleId) {
  const unlocked = unlockNextLetterSection();

  await playChatSequence([
    {
      text: `[SYS] Puzzle ${puzzleId} complete.`,
      speaker: "system",
      speed: 14,
      delayAfter: 250
    },
    {
      text: unlocked ? "[SYS] Letter fragment restored." : "[SYS] No further fragments available.",
      speaker: "notice",
      speed: 14,
      delayAfter: 250
    },
    {
      text: getRandomMessage(SUCCESS_MESSAGES, "success"),
      speaker: "you",
      speed: 20,
      delayAfter: 350
    }
  ]);

  currentPuzzleIndex++;

  if (isLetterComplete()) {
    renderCurrentPuzzle();

    await playChatSequence([
      {
        text: "[SYS] All document fragments recovered.",
        speaker: "notice",
        speed: 14,
        delayAfter: 300
      },
      {
        text: "[YOU] Okay... now you have the whole thing. Read it properly, okay? <3",
        speaker: "you",
        speed: 18,
        delayAfter: 400
      }
    ]);

    return;
  }

  renderCurrentPuzzle();

  await playChatSequence([
    {
      text: `[SYS] Next memory trace prepared.`,
      speaker: "system",
      speed: 14,
      delayAfter: 250
    }
  ]);
}

/* =========================================================
   BOOT
========================================================= */

async function boot() {
  renderLetterSections();
  renderCurrentPuzzle();

  await playChatSequence([
    {
      text: "[SYS] Connection established.",
      speaker: "system",
      speed: 14,
      delayAfter: 350
    },
    {
      text: "[SYS] Recipient profile loaded.",
      speaker: "system",
      speed: 14,
      delayAfter: 450
    },
    {
      text: "Hello my love!!",
      speaker: "you",
      speed: 20,
      delayAfter: 650
    },
    {
      text: "I hope you have fun doing these !! <3",
      speaker: "you",
      speed: 20,
      delayAfter: 700
    }
  ]);
}

boot();

/* =========================================================
   DEBUG (optional)
   Press U to unlock next section manually
========================================================= */

/* document.addEventListener("keydown", async (e) => {
  if (e.key.toLowerCase() === "u") {
    const unlocked = unlockNextLetterSection();

    if (unlocked) {
      await playChatSequence([
        {
          text: "[SYS] Debug override accepted.",
          speaker: "system",
          speed: 14,
          delayAfter: 200
        },
        {
          text: "[SYS] Letter fragment restored.",
          speaker: "notice",
          speed: 14,
          delayAfter: 200
        }
      ]);
    }
  }
}); */
