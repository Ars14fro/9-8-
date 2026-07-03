const exercisesData = {
  daily: [
    { id: 'ex11', title: 'Язык к нёбу (Мьюинг)', icon: '👅', target: 'Тонус мышц дна ротовой полости', steps: ['Произнесите звук "Н-Н-Н" или "Sing".', 'Плотно прижмите всю поверхность языка (от кончика до корня) к верхнему нёбу.', 'Кончик языка находится за передними зубами, но не касается их.', 'Слегка сомкните зубы, губы сомкнуты. Дышите через нос.'], tips: 'Сначала может казаться сложным прижимать корень языка. Практикуйтесь, и это войдет в привычку!', reps: '20 сек', timer: 20 }
  ],
  block1: [
    { id: 'ex1', title: 'Втягивание подбородка', icon: '🐢', target: 'Шея и осанка', steps: ['Сядьте или встаньте прямо, взгляд перед собой.', 'Плавно сдвиньте голову и шею назад (как черепаха втягивает голову в панцирь).', 'Не наклоняйте голову вниз.', 'Задержитесь на 5-10 секунд и плавно вернитесь.'], tips: 'Движение строго горизонтально назад. Уши должны оставаться на одной линии с плечами.', reps: '15 раз' },
    { id: 'ex2', title: 'Поцелуй потолку', icon: '💋', target: 'Растяжение платизмы', steps: ['Аккуратно запрокиньте голову назад, посмотрите в потолок.', 'Вытяните губы в трубочку, как для поцелуя.', 'Слегка выдвиньте нижнюю челюсть вперед для усиления эффекта.', 'Удерживайте положение 5-10 секунд.'], tips: 'Старайтесь не морщить лоб во время выполнения. Делайте плавно.', reps: '15 раз' },
    { id: 'ex3', title: 'Подъём шеи лёжа', icon: '🛏', target: 'Укрепление передних мышц шеи', steps: ['Лягте на спину (на пол или кровать).', 'Плотно прижмите всю поверхность языка к верхнему нёбу.', 'Медленно оторвите голову от пола на 2-3 см.', 'Задержитесь в верхней точке на 2-3 секунды и опустите.'], tips: 'Не делайте резких рывков. Работает только шея, плечи прижаты к полу.', reps: '10 раз' },
    { id: 'ex4', title: 'Упражнение с мячом', icon: '🎾', target: 'Нагрузка на мышцы подбородка', steps: ['Поместите небольшой упругий мячик под подбородок.', 'Начните медленно и с усилием нажимать подбородком на мяч.', 'Задержите максимальное давление на 1-2 секунды, затем ослабьте.'], tips: 'Не наклоняйте голову вперед, давите строго вниз.', reps: '30 нажатий' }
  ],
  block2: [
    { id: 'ex5', title: 'Рыбье лицо', icon: '🐟', target: 'Щечные мышцы', steps: ['Слегка втяните щеки внутрь, как будто изображаете рыбу.', 'Задержитесь в этом положении на 5-10 секунд.', 'Постарайтесь в этом положении улыбнуться, чтобы еще сильнее задействовать мышцы.'], tips: 'Не переусердствуйте, чтобы не создавать заломов в уголках губ.', reps: '10 раз' },
    { id: 'ex6', title: 'Перекатывание воздуха', icon: '🎈', target: 'Тонус мышц щек', steps: ['Наберите в рот воздух, надув обе щеки. Плотно сожмите губы.', 'Удерживайте это положение 5-10 секунд.', 'Медленно "перекатывайте" воздух из одной щеки в другую.'], tips: 'Выполняйте плавно, чтобы не вызывать головокружение.', reps: '60 сек', timer: 60 },
    { id: 'ex7', title: 'Улыбка с сопротивлением', icon: '😊', target: 'Лифтинг щёк и скул', steps: ['Откройте рот, формируя губами овал "О". Прижмите верхнюю губу к зубам.', 'Попытайтесь широко улыбнуться, поднимая уголки рта и щеки вверх.', 'Положите пальцы на скулы для сопротивления.', 'Поднимайте и опускайте щеки, работая "лифтом".'], tips: 'Следите, чтобы не щуриться и не создавать морщинки вокруг глаз.', reps: '15 раз' },
    { id: 'ex12', title: 'Гласные "О - Е"', icon: '🗣', target: 'Круговая мышца рта', steps: ['Произнесите звук "О" с напряжением, вытягивая губы вперед.', 'Не закрывая рта, произнесите "Е", максимально растягивая уголки губ.', 'Чередуйте "О" и "Е", чувствуя работу мышц.'], tips: '', reps: '20 раз' }
  ],
  block3: [
    { id: 'ex8', title: 'Сопротивление для челюсти', icon: '✊', target: 'Жевательные мышцы', steps: ['Поставьте локоть на стол. Сожмите руку в кулак и подоприте им подбородок снизу.', 'С силой пытайтесь открыть рот, оказывая сопротивление кулаком.', 'Удерживайте статическое напряжение 5-10 секунд.'], tips: 'При малейшем дискомфорте или щелчках в суставе челюсти прекратите упражнение!', reps: '10 раз' },
    { id: 'ex9', title: 'Выдвижение челюсти', icon: '🦤', target: 'Мышцы под подбородком', steps: ['Сядьте прямо. Слегка запрокиньте голову назад.', 'Выдвиньте нижнюю челюсть вперед (нижние зубы перед верхними).', 'Почувствуйте натяжение под подбородком и задержитесь на 5-10 секунд.', 'Медленно вернитесь в исходное.'], tips: 'Для усиления эффекта можно слегка повернуть голову на 45 градусов.', reps: '12 раз' }
  ],
  block4: [
    { id: 'ex10', title: 'Поза Льва', icon: '🦁', target: 'Комплексный тонус', steps: ['Сделайте глубокий вдох через нос.', 'На выдохе широко откройте рот и максимально высуньте язык вниз к подбородку.', 'Широко распахните глаза, напрягите все мышцы лица и шеи (можно издать звук "ха-а-а").', 'Удерживайте "рычащее" выражение около 10 секунд.'], tips: 'Несмотря на простоту, это мощное энергозатратное упражнение, снимающее стресс.', reps: '7 раз' }
  ],
  block5: [
    { id: 'ex13', title: 'Прокачка передней мышцы', icon: '🏋️‍♂️', target: 'Кивательная мышца шеи', steps: ['Перед выполнением сделайте разминку (кивки и круговые движения стоя).', 'Лягте на спину ровно, голова должна свисать с края.', 'Поднимайте голову, касаясь подбородком груди.', 'После выполнения обязательно промните мышцы для избежания спазмов.'], tips: 'Со временем можно добавить давление руками на лоб или утяжеление (блин 1.25-2.5 кг).', reps: '4х15 раз' },
    { id: 'ex14', title: 'Neck Curl', icon: '💪', target: 'Передние шейные мышцы', steps: ['Лягте на спину ровно.', 'Выполняйте горизонтальный кивок: прижимайте подбородок к шее (а не к груди).', 'Можно делать после разминки из обычных 10-15 кивков к груди.'], tips: 'Это горизонтальный chin tucks с акцентом на шею.', reps: '4х15 раз' },
    { id: 'ex15', title: 'Прокачка задней мышцы', icon: '🐢', target: 'Задние мышцы шеи', steps: ['Лягте ровно на живот, голова должна свисать с края.', 'Поднимайте голову вверх.', 'В конце обязательно промните мышцы шеи.'], tips: 'Рекомендуется делать сразу после прокачки передней мышцы.', reps: '4х15 раз' },
    { id: 'ex16', title: 'Прокачка боковых мышц', icon: '🛏', target: 'Боковые мышцы шеи', steps: ['Лягте на бок, голова свисает с края.', 'Поднимайте свисающую голову к плечу.', 'Сделайте подходы на одну сторону, затем перевернитесь на другой бок.'], tips: 'Выполняйте плавно, без резких рывков.', reps: '4х15 раз' }
  ],
  block6: [
    { id: 'ex17', title: 'Стенной Chin Tucks', icon: '🧱', target: 'Вторые подбородки', steps: ['Встаньте к стене, упритесь затылком.', 'Прижмите подбородок к шее и сильно давите языком на нёбо (Хард Мьюинг).', 'Держите напряжение 20 секунд, затем поднимите подбородок.'], tips: 'Главное — не шоркайте затылком по стене! Дополнительно можно сделать 5 холостых глотков, давя хардмьюинг.', reps: '2х10 раз' },
    { id: 'ex18', title: 'Задний Chin Tucks', icon: '🟥', target: 'Вторые подбородки', steps: ['Делается без стены. Слегка запрокиньте голову назад.', 'Прижмите челюсть, давите хардмьюинг (язык с силой на нёбо).', 'Держите позицию 20 секунд.'], tips: 'Этот вариант чуть легче стенного, но тоже крайне эффективен.', reps: '2х10 раз' },
    { id: 'ex19', title: 'Подбородокмаксинг', icon: '🗿', target: 'Подбородочная мышца', steps: ['Положите пальцы на подбородок (лучше использовать ткань или ватный диск).', 'Напрягайте подбородочную мышцу, чувствуя сопротивление пальцев.', 'В конце тренировки помассируйте и разомните подбородок.'], tips: 'Подбородок придает мужественности лицу и улучшает профиль.', reps: '4х15 раз' },
    { id: 'ex20', title: 'Zygopulling (Зигопулинг)', icon: '👁', target: 'Скуловые кости', steps: ['Встаньте ровно. Положите пальцы в рот и нащупайте скуловую кость.', 'Сделайте массаж (30-40 сек) для расслабления фасции.', 'Давите на кость вверх и наружу в течение 30 секунд.'], tips: 'Не давите со всей дури! Давите с комфортом, тихо и не спеша.', reps: '4х30 сек' },
    { id: 'ex21', title: 'Thumbpulling (От стола)', icon: '👍', target: 'Верхняя челюсть (Максилла)', steps: ['Сядьте за стол, упритесь локтями в стол для стабилизации нагрузки.', 'Поместите большие пальцы в рот на верхнее нёбо.', 'Равномерно давите пальцами на обе стороны нёба вверх и вперед.'], tips: 'Стол помогает сделать нагрузку безопасной и равномерной.', reps: '4х30 сек' }
  ]
};

const blocksInfo = {
  daily: { title: 'Ежедневная привычка (Мьюинг)', icon: '💎', type: 'Каждый день' },
  block1: { title: 'Блок 1: Шея и подбородок', icon: '🟦', type: 'Пн, Чт' },
  block2: { title: 'Блок 2: Щёки и скулы', icon: '🟩', type: 'Вт, Пт' },
  block3: { title: 'Блок 3: Линия челюсти', icon: '🟧', type: 'Ср, Сб' },
  block4: { title: 'Блок 4: Комплекс (Статика)', icon: '🟪', type: 'Ср, Сб' },
  block5: { title: 'Блок 5: Хардкор Шея', icon: '🏋️‍♂️', type: 'Ср, Вск' },
  block6: { title: 'Блок 6: Мьюинг PRO', icon: '🗿', type: 'Пн, Чт' }
};

const weeklySchedule = [
  { day: 'Воскресенье', type: '🧘‍♀️ Отдых + Шея', blocks: ['block5', 'daily'] },
  { day: 'Понедельник', type: '⚡ Основная + PRO', blocks: ['block1', 'block6', 'daily'] },
  { day: 'Вторник', type: '⚡ Основная', blocks: ['block2', 'daily'] },
  { day: 'Среда', type: '🔥 Интенсив', blocks: ['block3', 'block4', 'block5', 'daily'] },
  { day: 'Четверг', type: '⚡ Основная + PRO', blocks: ['block1', 'block6', 'daily'] },
  { day: 'Пятница', type: '⚡ Основная', blocks: ['block2', 'daily'] },
  { day: 'Суббота', type: '🔥 Интенсив', blocks: ['block3', 'block4', 'daily'] }
];

let currentWorkoutQueue = [];
let currentExerciseIndex = 0;
let timerInterval = null;
let timeRemaining = 0;

function initApp() {
  const todayNum = new Date().getDay();
  const todayData = weeklySchedule[todayNum];
  
  document.getElementById('day-title').innerText = `${todayData.day} - ${todayData.type}`;
  
  const todayContainer = document.getElementById('today-blocks');
  todayData.blocks.forEach(blockId => {
    todayContainer.appendChild(createBlockCard(blockId, false));
  });

  const allContainer = document.getElementById('all-blocks');
  Object.keys(blocksInfo).forEach(blockId => {
    allContainer.appendChild(createBlockCard(blockId, true));
  });
}

function createBlockCard(blockId, isLibrary) {
  const info = blocksInfo[blockId];
  const div = document.createElement('div');
  div.className = 'block-card';
  div.onclick = () => startWorkoutBlock(blockId);
  div.innerHTML = `
    <div class="block-info">
      <h4>${info.title}</h4>
      <p>${isLibrary ? info.type : 'Начать тренировку'}</p>
    </div>
    <div class="block-icon">${info.icon}</div>
  `;
  return div;
}

function switchScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  clearInterval(timerInterval);
  switchScreen('home-screen');
}

function startWorkoutBlock(blockId) {
  currentWorkoutQueue = [...exercisesData[blockId]];
  currentExerciseIndex = 0;
  showExercise();
  switchScreen('workout-screen');
}

function showExercise() {
  if (currentExerciseIndex >= currentWorkoutQueue.length) {
    alert('🎉 Отличная работа! Блок упражнений завершен!');
    goHome();
    return;
  }
  
  const ex = currentWorkoutQueue[currentExerciseIndex];
  document.getElementById('ex-title').innerText = ex.title;
  document.getElementById('ex-icon').innerText = ex.icon;
  document.getElementById('ex-target').innerText = ex.target;
  
  const stepsUl = document.getElementById('ex-steps');
  stepsUl.innerHTML = '';
  ex.steps.forEach(step => {
    const li = document.createElement('li');
    li.innerText = step;
    stepsUl.appendChild(li);
  });

  const tipsBox = document.getElementById('ex-tips-box');
  if (ex.tips) {
    tipsBox.style.display = 'block';
    document.getElementById('ex-tips').innerText = ex.tips;
  } else {
    tipsBox.style.display = 'none';
  }

  const btn = document.getElementById('action-btn');
  const timerDisplay = document.getElementById('timer-display');
  const repsDisplay = document.getElementById('reps-display');
  
  clearInterval(timerInterval);
  btn.className = 'main-btn';
  
  if (ex.timer) {
    timerDisplay.classList.remove('hidden');
    repsDisplay.classList.add('hidden');
    timerDisplay.innerText = `00:${ex.timer.toString().padStart(2, '0')}`;
    btn.innerText = 'Запустить таймер';
    btn.onclick = () => startTimerAction(ex);
  } else {
    timerDisplay.classList.add('hidden');
    repsDisplay.classList.remove('hidden');
    repsDisplay.innerText = `x${ex.reps}`;
    btn.innerText = 'Выполнил! Далее';
    btn.onclick = nextExercise;
  }
}

function startTimerAction(ex) {
  const btn = document.getElementById('action-btn');
  const timerDisplay = document.getElementById('timer-display');
  
  btn.innerText = 'В процессе...';
  btn.onclick = null;
  timeRemaining = ex.timer;
  
  timerInterval = setInterval(() => {
    timeRemaining--;
    timerDisplay.innerText = `00:${timeRemaining.toString().padStart(2, '0')}`;
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      playBeep();
      btn.innerText = 'Завершить. Далее';
      btn.className = 'main-btn success';
      btn.onclick = nextExercise;
    }
  }, 1000);
}

function nextExercise() {
  currentExerciseIndex++;
  showExercise();
}

function playBeep() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.connect(ctx.destination);
    osc.frequency.value = 800;
    osc.start();
    setTimeout(() => osc.stop(), 200);
  } catch(e) { console.log('Аудио не поддерживается'); }
}

document.addEventListener('DOMContentLoaded', initApp);
