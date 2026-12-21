// The element in app.html where we show every screen.
const app = document.querySelector('#app');

// The exact disclaimer the client asked for.
const DISCLAIMER = 'Овој советник дава општи предлози за нега, не медицински совет. За проблеми со кожата, консултирајте дерматолог.';

// rules.js describes missing products in English. These are the Macedonian texts for the customer.
const MISSING_TEXTS = {
  'Lavender soap (not on the shop yet)': 'Рутината вклучува и Сапун Лаванда, кој сè уште не е достапен во продавницата.'
};

// What the app remembers. It is never saved or sent.
let answers = {};
let currentIndex = 0;

// ---------- Small helpers ----------

// Makes one HTML element with a class and a text.
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// Makes a button that runs onClick when it is clicked.
function makeButton(className, text, onClick) {
  const button = makeElement('button', className, text);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

// Replaces the old screen with a new one and goes to the top of the page.
function showScreen(screen) {
  app.replaceChildren(screen);
  window.scrollTo(0, 0);

  // Move the focus to the heading, so screen readers read the new screen.
  const title = screen.querySelector('h1');
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}

// ---------- Welcome screen ----------

// Shows the welcome screen: a heading, one sentence and the start button.
function start() {
  const screen = makeElement('section', 'welcome', '');
  screen.append(
    makeElement('h1', '', 'Најдете ја вистинската нега за вашата кожа'),
    makeElement('p', '', 'Одговорете на неколку прашања и добијте рутина со производи од Pura Perla.'),
    makeButton('button-main', 'Започни', showQuestion)
  );
  showScreen(screen);
}

// Forgets all answers and goes back to the welcome screen.
function restart() {
  answers = {};
  currentIndex = 0;
  start();
}

// ---------- Question screens ----------

// Shows the question at currentIndex.
function showQuestion() {
  const question = QUESTIONS[currentIndex];
  const screen = makeElement('section', 'question', '');

  screen.append(
    makeProgressBar(),
    makeElement('p', 'progress-text', `Прашање ${currentIndex + 1} од ${QUESTIONS.length}`),
    makeElement('p', 'group', question.group),
    makeElement('h1', '', question.text)
  );
  if (question.multiple) {
    screen.append(makeElement('p', 'hint', 'Може да изберете повеќе одговори.'));
  }
  screen.append(makeOptions(question), makeBottomBar());
  showScreen(screen);
}

// Makes the thin line that shows how far the customer is.
function makeProgressBar() {
  const bar = makeElement('div', 'progress', '');
  const fill = makeElement('div', 'progress-fill', '');
  fill.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
  bar.append(fill);
  return bar;
}

// Makes the list with one button for every option of the question.
function makeOptions(question) {
  const list = makeElement('div', 'options', '');
  question.options.forEach(option => {
    const button = makeButton('option', option.label, event => {
      // Ignore the second click of a double click, so it can't answer the next question.
      if (event.detail > 1) return;
      chooseOption(question, option.value, button);
    });
    button.setAttribute('aria-pressed', isChosen(question, option.value));
    list.append(button);
  });
  return list;
}

// Makes the bar at the bottom: the message, "Назад" and "Продолжи".
function makeBottomBar() {
  const bar = makeElement('div', 'bottom-bar', '');
  const message = makeElement('p', 'message', '');
  message.setAttribute('role', 'alert');
  bar.append(
    message,
    makeButton('button-back', 'Назад', goBack),
    makeButton('button-main', 'Продолжи', goNext)
  );
  return bar;
}

// Saves the clicked option. Single choice goes on, multiple choice stays on the screen.
function chooseOption(question, value, button) {
  if (question.multiple) {
    toggleAnswer(question.id, value);
    button.setAttribute('aria-pressed', isChosen(question, value));
    showMessage('');
  } else {
    answers[question.id] = value;
    goNext();
  }
}

// Adds the value to the list of answers, or removes it if it is already there.
function toggleAnswer(id, value) {
  const chosen = answers[id] || [];
  if (chosen.includes(value)) {
    answers[id] = chosen.filter(item => item !== value);
  } else {
    answers[id] = chosen.concat(value);
  }
}

// Returns true if the customer has picked this option.
function isChosen(question, value) {
  const answer = answers[question.id];
  if (question.multiple) {
    return (answer || []).includes(value);
  }
  return answer === value;
}

// Returns true if at least one option of the question is picked.
function hasAnswer(question) {
  return question.options.some(option => isChosen(question, option.value));
}

// Shows a message above the bottom buttons. An empty text clears it.
function showMessage(text) {
  document.querySelector('.message').textContent = text;
}

// Goes to the next question, or to the result when the questions are over.
function goNext() {
  const question = QUESTIONS[currentIndex];
  if (!hasAnswer(question)) {
    showMessage('Ве молиме изберете одговор за да продолжите.');
    return;
  }

  const isNormalSkin = question.id === 'skinType' && answers.skinType === 'normal';
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  if (isNormalSkin || isLastQuestion) {
    showResult(answers);
  } else {
    currentIndex = currentIndex + 1;
    showQuestion();
  }
}

// Goes one question back. From the first question it goes to the welcome screen.
function goBack() {
  if (currentIndex === 0) {
    start();
  } else {
    currentIndex = currentIndex - 1;
    showQuestion();
  }
}

// ---------- Routine logic ----------

// Turns the answers into true/false flags. The rules are in FLAGS (rules.js).
function getFlags(answers) {
  const problems = answers.problems || [];

  return {
    oily: answers.skinType === 'oily',
    dry: answers.skinType === 'dry',
    tight: answers.afterWash === 'tight' || answers.afterWash === 'partly-tight',
    sensitive: answers.sensitivity === 'often' || answers.sensitivity === 'very',
    pores: problems.includes('pores'),
    peeling: problems.includes('dry-peeling'),
    spots: problems.includes('pigment-spots') || problems.includes('acne-marks'),
    // "!== undefined" means: the question is answered.
    blackheads: answers.blackheads !== undefined && answers.blackheads !== 'no',
    acneRed: answers.acne === 'red',
    acneWhiteOrNone: answers.acne === 'white' || answers.acne === 'none',
    anyAcne: problems.includes('acne') || (answers.acne !== undefined && answers.acne !== 'none'),
    under14: answers.age === 'under-14',
    over20: answers.age !== undefined && answers.age !== 'under-14' && answers.age !== '14-20',
    shortRoutine: answers.routineTime === '2-3-min',
    longRoutine: answers.routineTime === '10-min'
  };
}

// Returns the first routine set that fits the answers, or the Basic routine.
function findSet(answers) {
  if (answers.skinType === 'normal') {
    return BASIC_ROUTINE;
  }
  const flags = getFlags(answers);
  const match = ROUTINE_SETS.find(set =>
    set.needs.every(flag => flags[flag]) && !set.mustNot.some(flag => flags[flag])
  );
  return match || BASIC_ROUTINE;
}

// Returns the routine for the answers: the set id, the full products and what is missing.
function getRoutine(answers) {
  const set = findSet(answers);
  return {
    id: set.id,
    products: set.products.map(id => PRODUCTS.find(product => product.id === id)),
    missing: set.missing
  };
}

// ---------- Result screen ----------

// Shows the routine: product cards, missing products, the disclaimer and "Почни одново".
function showResult(answers) {
  const routine = getRoutine(answers);
  const screen = makeElement('section', 'result', '');

  screen.append(
    makeElement('h1', '', 'Вашата рутина за нега'),
    makeElement('p', 'intro', 'Според вашите одговори, ви ги предлагаме овие производи од Pura Perla.')
  );
  routine.products.forEach(product => screen.append(makeCard(product)));
  routine.missing.forEach(item => {
    screen.append(makeElement('p', 'missing', MISSING_TEXTS[item] || item));
  });
  screen.append(
    makeElement('p', 'disclaimer', DISCLAIMER),
    makeButton('button-main', 'Почни одново', restart)
  );
  showScreen(screen);
}

// Makes the card for one product.
function makeCard(product) {
  const card = makeElement('article', 'card', '');
  card.append(
    makePhoto(product),
    makeElement('p', 'collection', product.collection),
    makeElement('h2', '', product.name)
  );
  if (!product.inStock) {
    card.append(makeElement('p', 'out-of-stock', 'Моментално нема на залиха'));
  }
  card.append(
    makeElement('p', 'price', `Ориентациона цена: ${product.price} ден`),
    makeShopLink(product)
  );
  return card;
}

// Makes the product photo. If the photo can't load, it is removed and the card stays.
function makePhoto(product) {
  const photo = makeElement('img', 'photo', '');
  photo.alt = product.name;
  photo.width = 1024;
  photo.height = 683;
  photo.addEventListener('error', () => photo.remove());
  photo.src = product.image;
  return photo;
}

// Makes the link to the product page. It opens in a new tab.
function makeShopLink(product) {
  const link = makeElement('a', 'shop-link', 'Види на puraperla.mk');
  link.href = product.url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

start();
