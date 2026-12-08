// ============================================
// PROGRESS
// ============================================

let progress = 20;

const progressFill =
  document.getElementById("progressFill");

const progressText =
  document.getElementById("progressText");


function updateProgress(amount) {

  progress = Math.min(
    100,
    progress + amount
  );

  progressFill.style.width =
    progress + "%";

  progressText.textContent =
    progress + "% complete";
}


// ============================================
// QUESTION 1
// ============================================

const checkAnswer =
  document.getElementById("checkAnswer");

const feedback =
  document.getElementById("feedback");


checkAnswer.addEventListener("click", () => {

  const selected =
    document.querySelector(
      'input[name="question1"]:checked'
    );


  if (!selected) {

    feedback.textContent =
      "Please select an answer.";

    feedback.style.color =
      "#b52a35";

    return;
  }


  const answers =
    document.querySelectorAll(
      'input[name="question1"]'
    );


  answers.forEach((input) => {

    input
      .closest(".answer")
      .classList.remove(
        "correct",
        "incorrect"
      );

  });


  if (selected.value === "let") {

    selected
      .closest(".answer")
      .classList.add("correct");


    feedback.textContent =
      "Correct! let is used to declare a variable.";


    feedback.style.color =
      "#27834b";


    updateProgress(10);

  } else {

    selected
      .closest(".answer")
      .classList.add("incorrect");


    feedback.textContent =
      "Not quite. Try again.";

    feedback.style.color =
      "#b52a35";
  }

});


// ============================================
// QUESTION 2
// ============================================

const checkAnswer2 =
  document.getElementById("checkAnswer2");

const feedback2 =
  document.getElementById("feedback2");


checkAnswer2.addEventListener("click", () => {

  const selected =
    document.querySelector(
      'input[name="question2"]:checked'
    );


  if (!selected) {

    feedback2.textContent =
      "Please select an answer.";

    feedback2.style.color =
      "#b52a35";

    return;
  }


  const answers =
    document.querySelectorAll(
      'input[name="question2"]'
    );


  answers.forEach((input) => {

    input
      .closest(".answer")
      .classList.remove(
        "correct",
        "incorrect"
      );

  });


  if (selected.value === "userAge") {

    selected
      .closest(".answer")
      .classList.add("correct");


    feedback2.textContent =
      "Correct! userAge clearly describes the value.";

    feedback2.style.color =
      "#27834b";


    updateProgress(10);

  } else {

    selected
      .closest(".answer")
      .classList.add("incorrect");


    feedback2.textContent =
      "Not quite. A descriptive name is usually better.";

    feedback2.style.color =
      "#b52a35";
  }

});


// ============================================
// COPY CODE BUTTONS
// ============================================

const copyButtons =
  document.querySelectorAll(".copy-button");


copyButtons.forEach((button) => {

  button.addEventListener("click", async () => {

    const code =
      button.getAttribute("data-code");


    try {

      await navigator.clipboard.writeText(code);

      const original =
        button.textContent;

      button.textContent =
        "Copied!";

      setTimeout(() => {

        button.textContent =
          original;

      }, 1500);

    } catch (error) {

      button.textContent =
        "Copy failed";

    }

  });

});


// ============================================
// CODE CHALLENGE
// ============================================

const codeEditor =
  document.getElementById("codeEditor");

const runCode =
  document.getElementById("runCode");

const resetCode =
  document.getElementById("resetCode");

const outputText =
  document.getElementById("outputText");


const originalCode =
`let userName = "Alex";`;


runCode.addEventListener("click", () => {

  const code =
    codeEditor.value.trim();


  if (code === "") {

    outputText.textContent =
      "Please enter some JavaScript.";

    return;
  }


  try {

    let capturedOutput = "";


    const originalLog =
      console.log;


    console.log = function (...args) {

      capturedOutput +=
        args.join(" ") + "\n";

    };


    const result =
      Function(code)();


    console.log =
      originalLog;


    if (capturedOutput) {

      outputText.textContent =
        capturedOutput;

    } else if (result !== undefined) {

      outputText.textContent =
        String(result);

    } else {

      outputText.textContent =
        "Code executed successfully.";

    }


    updateProgress(5);

  } catch (error) {

    outputText.textContent =
      "Error: " + error.message;

  }

});


resetCode.addEventListener("click", () => {

  codeEditor.value =
    originalCode;

  outputText.textContent =
    "Your output will appear here.";

});


// ============================================
// INTERACTIVE EDITOR MODAL
// ============================================

const editorButton =
  document.getElementById("editorButton");

const editorModal =
  document.getElementById("editorModal");

const closeModal =
  document.getElementById("closeModal");

const modalEditor =
  document.getElementById("modalEditor");

const modalRun =
  document.getElementById("modalRun");

const modalOutput =
  document.getElementById("modalOutput");


// Open editor

editorButton.addEventListener("click", () => {

  editorModal.classList.add("show");

  modalEditor.focus();

});


// Close editor

closeModal.addEventListener("click", () => {

  editorModal.classList.remove("show");

});


// Close when clicking outside

editorModal.addEventListener("click", (event) => {

  if (event.target === editorModal) {

    editorModal.classList.remove("show");

  }

});


// Run modal JavaScript

modalRun.addEventListener("click", () => {

  const code =
    modalEditor.value;


  let output = "";


  try {

    const fakeConsole = {

      log: (...args) => {

        output +=
          args.join(" ") + "\n";

      }

    };


    const execute =
      new Function(
        "console",
        code
      );


    execute(fakeConsole);


    if (output === "") {

      output =
        "Code executed successfully.";

    }


    modalOutput.textContent =
      output;

  } catch (error) {

    modalOutput.textContent =
      "Error: " +
      error.message;

  }

});


// ============================================
// KEYBOARD SHORTCUT
// ============================================

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      editorModal.classList.contains("show")
    ) {

      editorModal.classList.remove("show");

    }

  }
);


// ============================================
// PREVIOUS / NEXT LESSON
// ============================================

document
  .getElementById("previousLesson")
  .addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });


document
  .getElementById("nextLesson")
  .addEventListener("click", () => {

    updateProgress(5);

    alert(
      "Great job! The next JavaScript lesson would open here."
    );

  });