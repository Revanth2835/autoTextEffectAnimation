const containerEl = document.querySelector(".container");

const careers = ["Student","Software Developer","Instructor", "FrontEnd Developer", "Backend Developer", "Fullstack Developer"];

let careerIndex = 0;

let letterCount = 1;

typedText();
function typedText() {
  let currentCareer = careers[careerIndex];

  let typedWord = currentCareer.slice(0, letterCount);
  let article = "a";
  if (currentCareer[0] === "I") {
    article = "an";
  }

  containerEl.innerHTML = `<h1>I am ${article} ${typedWord}</h1>`;
  letterCount++;

  if (letterCount > currentCareer.length) {
    letterCount = 1;
    careerIndex++;
  }

  if (careerIndex === careers.length) {
    careerIndex = 0;
  }

  setTimeout(() => {
    typedText();
  }, 400);
}
