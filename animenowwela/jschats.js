(() => {
  const bg = document.getElementById('bg');
  const aoiSprite = document.getElementById('aoiSprite');
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('line');
  const choicesEl = document.getElementById('choices');
  const nextBtn = document.getElementById('nextBtn');

  const IMG = {
    bg1: 'фон/фон1.png',
    bg2: 'фон/фон2.png',
    aoiTalk: 'girls/girls talk.png',
    aoiShy: 'girls/girlitswow.png',
    aoiSad: 'girls/girls sad.png'
  };

  const scenes = {
    start: {
      bg: IMG.bg2,
      aoi: IMG.aoiTalk,
      steps: [
        { who: 'Сэмпай', text: 'Кстати, Аой, ты дорисовала плакат для фестиваля?' },
        { who: 'Аой', text: 'Да, почти! Староста класса вчера помог с разметкой букв. Сэмпай, а ты пойдёшь на открытие?' },
        { who: 'Сэмпай', text: 'Придётся. Мой клуб дежурит у ворот в первой половине дня. О, чуть не забыл. Ты просила конспекты по истории — я оставил их на стойке.' },
        { who: 'Аой', text: 'Спасибо! Ты меня спасаешь, тест уже во вторник...' },

        { action: 'aoiShy' },
        { who: 'Аой', text: ' (пауза, голос становится тише) А ты... ты будешь свободен после дежурства?' },

        { action: 'bg1' },
        { who: 'Аой', text: ' (резко встаёт, стул громко отодвигается)' },
        { who: 'Сэмпай', text: 'Аой? Всё в порядке?' },
        { who: 'Аой', text: ' (сжимает подол юбки, лицо мгновенно заливается краской, взгляд опущен в пол) С-сэмпай!.. Я... я больше не могу говорить только об учёбе.' },
        { who: 'Аой', text: ' (зажмуривается, делает шаг вперёд)' },
        { who: 'Аой', text: ' Ты постоянно мне помогаешь... Ты добрый, и твоя улыбка... В общем, сэмпай, ты мне очень нравишься! Пожалуйста, давай встретимся на фестивале!' },

        {
          choices: [
            { id: 'true', label: 'Я тоже давно хотел тебе это сказать', nextScene: 'schoolYardEveningKiss' },
            { id: 'drama', label: 'Прости, я вижу в тебе только младшую подругу', nextScene: 'drama' },
            { id: 'comedy', label: 'Э-э... это шутка такая?', nextScene: 'comedy' }
          ]
        }
      ]
    },

    // Согласие -> funyeeeee -> конф.зал -> поцелуй -> конец
    agreeFunAndKiss: {
      bg: IMG.bg1,
      aoi: IMG.aoiTalk,
      steps: [
        { who: 'Сэмпай', text: ' (улыбаясь) Я тоже давно хотел тебе это сказать.' },
        { who: 'Аой', text: ' (смеётся, чуть краснея) Ты... правда?' },
        { who: 'Сэмпай', text: ' Правда. Давай встретимся на фестивале.' },
        { action: 'aoiShy' },
        { who: 'Аой', text: ' (шепчет) Тогда... после фестиваля...' },
        { who: 'Система', text: 'Переход: funyeeeee-момент.' }
      ]
    },

    kissConfHall: {
      bg: 'фон/конф.зал.png',
      aoi: 'girls/funyeeeee-no-bg-preview (carve.photos).png',
      steps: [
        { who: 'Сэмпай', text: ' Т-секунду...' },
        { who: 'Аой', text: ' (тянется ближе) Я ждала.' },
        { who: 'Сэмпай', text: ' (смущённо) Ты правда...' },
        { who: 'Система', text: 'Мини-кадр перед поцелуем.' }
      ]
    },

    kissWin: {
      bg: 'фон/конф.зал.png',
      aoi: 'girls/kisswin-no-bg-preview (carve.photos) (1).png',
      steps: [
        { who: 'Сэмпай', text: ' (тихо) Аой...' },
        { who: 'Аой', text: ' (закрывает глаза) Сэмпай...' },
        { who: 'Система', text: 'Конец: Поцелуй в конф.зале.' }
      ]
    },

    // Школьный двор, вечер + финальный поцелуй (kisswin + funyeeeee)
    schoolYardEveningKiss: {
      bg: IMG.bg2,
      aoi: 'girls/kisswin-no-bg-preview (carve.photos) (1).png',
      steps: [
        { who: 'Сэмпай', text: ' (смотрит на небо) Похоже, мы пропустили самый финал салюта из-за этой толпы. Извини.' },
        { who: 'Аой', text: ' (тихо улыбается, качает головой) Всё хорошо. Зато здесь тихо. И... мы вдвоём.' },
        { who: 'Сэмпай', text: ' (поворачивается к ней, замечает, как дрожат её плечи) Ты замёрзла? Ветер стал холоднее.' },
        { who: 'Аой', text: ' Немного... (робко делает шаг ближе, почти касаясь его плеча) Сэмпай... помнишь, что я сказала в библиотеке?' },
        { who: 'Сэмпай', text: ' Такое разве забудешь. Я тогда сильно разволновался.' },
        { who: 'Аой', text: ' (краснеет, смотрит снизу вверх прямо ему в глаза) Моё сердце до сих пор стучит так же сильно. Прямо сейчас. Слышишь?' },
        { who: 'Сэмпай', text: ' (смягчается, аккуратно берет её за руку) Моё, кажется, тоже.' },
        { who: 'Аой', text: ' (затаив дыхание, прикрывает глаза и чуть тянется вверх) Сэмпай... пожалуйста...' },
        { who: 'Сэмпай', text: ' (тихо) Аой...' },
        { who: 'Система', text: ' Экран плавно приближается к лицам персонажей. Музыка затихает, остаётся только далёкий гул фестиваля.' },
        { who: 'Сэмпай', text: ' (аккуратно берет её за подбородок и наклоняется) ' },
        { who: 'Аой', text: ' (прижимается в лпотную к экрану, типо целуя) М-мм... Сэмпай, ты... ты просто невероятный... так аой kisswin есть!' },
        { who: 'Система', text: ' На фоне вспыхивает последний яркий залп фейерверка — на мгновение озаряя школьный двор. В кадре funyeeeee радуется.' }
      ]
    },

    trueEnd: { 

      bg: IMG.bg1,
      aoi: IMG.aoiShy,
      steps: [
        { who: 'Сэмпай', text: ' (тихо, но уверенно) Я тоже давно хотел тебе это сказать.' },
        { who: 'Сэмпай', text: ' После дежурства я буду свободен — давай встретимся на фестивале.' },
        { who: 'Аой', text: ' (светится от радости) Сэмпай...' },
        { who: 'Сэмпай', text: ' Правда? Тогда договорились.' },
        { who: 'Система', text: 'Конец: True End.' }
      ]
    },

    drama: {
      bg: IMG.bg1,
      aoi: IMG.aoiSad,
      steps: [
        { who: 'Сэмпай', text: ' (осторожно) Прости... я вижу в тебе только младшую подругу.' },
        { who: 'Аой', text: ' (мгновенно дрожит, глаза наполняются слезами) П-почему...' },
        { who: 'Аой', text: ' (резко отворачивается и убегает) Я... я не могу...' },
        { who: 'Сэмпай', text: ' (в тишине) Мне правда жаль.' },
        { who: 'Система', text: 'Конец: Драматическая ветка.' }
      ]
    },

    comedy: {
      bg: IMG.bg1,
      aoi: IMG.aoiShy,
      steps: [
        { who: 'Сэмпай', text: 'Э-э... это шутка такая?' },
        { who: 'Аой', text: ' (вздыхает сквозь стиснутые зубы) Дурак...' },
        { who: 'Аой', text: ' (комкает ручку, начинает сердито говорить) Я же... прямо сказала!' },
        { who: 'Сэмпай', text: ' Подожди... То есть ты всерьёз?' },
        { who: 'Аой', text: ' Да! Сэмпай, ты реально не понимаешь!' },
        { who: 'Система', text: 'Конец: Комедийная ветка.' }
      ]
    }
  };

  let current = null;
  let idx = 0;
  let awaitingChoices = false;
  let fadeToken = 0;

  // --- Music (запуск только по клику, чтобы браузер разрешил звук) ---
  const MUSIC_FILE = 'sound/Doki_Doki_Literature_Club_-_Club_Theme_(SkySound.cc).mp3';
  const musicBtn = document.getElementById('musicBtn');
  const audioEl = new Audio(MUSIC_FILE);
  audioEl.loop = true;
  audioEl.volume = 0.45;

  let musicEnabled = false;

  function syncMusicButton() {
    if (!musicBtn) return;
    musicBtn.textContent = `Music: ${musicEnabled ? 'On' : 'Off'}`;
  }

  async function toggleMusic() {
    if (!musicEnabled) {
      try {
        audioEl.currentTime = 0;
        await audioEl.play();
        musicEnabled = true;
      } catch (e) {
        musicEnabled = false;
      }
    } else {
      audioEl.pause();
      musicEnabled = false;
    }

    // на случай, если play() сработал, но музыка не успела отразиться в musicEnabled
    if (!audioEl.paused) {
      musicEnabled = true;
    }

    syncMusicButton();
  }



  if (musicBtn) {
    musicBtn.addEventListener('click', toggleMusic);
    syncMusicButton();
  }


  function fadeSwap(setter, value) {
    fadeToken++;
    const token = fadeToken;

    // мгновенный старт фейда
    bg.classList.remove('fade-in');
    aoiSprite.classList.remove('fade-in');

    // На фон — контролируем класс через bg
    // На спрайт — контролируем класс через aoiSprite
    if (setter === setBg) {
      bg.classList.add('fade-out');
    } else {
      aoiSprite.classList.add('fade-out');
    }

    const done = () => {
      if (token !== fadeToken) return;
      setter(value);
      if (setter === setBg) {
        bg.classList.remove('fade-out');
        bg.classList.add('fade-in');
      } else {
        aoiSprite.classList.remove('fade-out');
        aoiSprite.classList.add('fade-in');
      }
    };

    window.setTimeout(done, 140);
  }

  function setBg(path) {
    bg.style.backgroundImage = `url('${path}')`;
  }

  function setAoi(path) {
    aoiSprite.src = path;
  }

  function setSpeaker(who) {
    speakerEl.textContent = who || '';
  }

  function setLine(text) {
    // Плавный выход текста
    lineEl.classList.remove('fade-in-text');
    lineEl.classList.add('fade-out-text');

    window.setTimeout(() => {
      lineEl.textContent = text || '';
      lineEl.classList.remove('fade-out-text');
      lineEl.classList.add('fade-in-text');
    }, 110);
  }

  function showChoices(choices) {
    awaitingChoices = true;
    choicesEl.innerHTML = '';
    choicesEl.hidden = false;

    for (const c of choices) {
      const btn = document.createElement('button');
      btn.className = 'btn choiceBtn';
      btn.textContent = c.label;
      btn.addEventListener('click', () => {
        awaitingChoices = false;
        choicesEl.hidden = true;
        nextBtn.disabled = false;
        startScene(c.nextScene);
      });
      choicesEl.appendChild(btn);
    }
  }

  function step() {
    if (!current) return;
    if (awaitingChoices) return;

    const s = current.steps[idx];
    if (!s) return;

    // события
    if (s.bg) fadeSwap(setBg, s.bg);

    if (s.action === 'aoiShy') fadeSwap(setAoi, IMG.aoiShy);
    if (s.action === 'aoiTalk') fadeSwap(setAoi, IMG.aoiTalk);
    if (s.action === 'aoiSad') fadeSwap(setAoi, IMG.aoiSad);
    if (s.action === 'bg1') fadeSwap(setBg, IMG.bg1);
    if (s.action === 'bg2') fadeSwap(setBg, IMG.bg2);

    if (s.choices) {
      showChoices(s.choices);
      return;
    }

    setSpeaker(s.who);
    setLine(s.text);

    idx++;

    if (idx >= current.steps.length) {
      nextBtn.disabled = true;
    }
  }

  function startScene(sceneName) {
    current = scenes[sceneName];
    idx = 0;
    awaitingChoices = false;
    choicesEl.hidden = true;
    nextBtn.disabled = false;

    // без фейда при старте, чтобы не мигало на первом кадре
    setBg(current.bg || IMG.bg2);
    setAoi(current.aoi || IMG.aoiTalk);

    setSpeaker('');
    setLine('');
    step();
  }

  // Чтобы текст не мигал при старте/переходах
  setLine('');

  nextBtn.addEventListener('click', () => step());


  startScene('start');
})();

