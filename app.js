const wishes = {
  "SUN-001": {
    name: "Степа",
    text: "C тобой мы подружились еще в первый день, когда ты помог нам с кондиционером. Скажу честно, для меня ты мой самый первый и самый любимый ребенок в лагере. Я очень рада, что им оказался именно ты на самом деле. Ты очень хороший человек, да, бывало, косячил, бывало давала подзатыльники, орала на тебя, но это не из-за того, что я пыталась тебя оскорбить или задеть, я просто искренне переживаю за тебя. Пожалуйста, не перерабатывай на шабашках и т. д., все-таки здоровье за деньги не купишь. Пожалуйста, оставайся всегда таким хорошим, не теряй в себе свет. Также мой совет, завяжи с курением, пока не поздно, у тебя еще вся жизнь впереди. Продолжай заниматься спортом, продолжай заниматься тем, чем нравится, я верю в тебя, ты станешь успешным человеком, ведь в тебе есть все необходимые качества. Помни, ты лидер, а лидеры не сдаются. Если что-то случится, ты всегда можешь мне написать или позвонить, я, конечно, отругаю, но помогу, чем смогу. Люблю тебя, ребенок"
  },
  "SUN-002": {
    name: "Добрый маршрут",
    text: "Желаем найти здесь своих людей, попробовать то, что давно хотелось, и увезти домой целую коллекцию теплых воспоминаний."
  },
  "SUN-003": {
    name: "Большое открытие",
    text: "Пусть этот сезон станет временем открытий: в себе, в друзьях и в мире вокруг. Больше смеха, света и уверенности!"
  },
  "CAMP-777": {
    name: "Особый код",
    text: "Ты на своем месте. Пусть рядом будут поддержка, вдохновение и ощущение, что впереди много хорошего."
  }
};

function normalizeCode(value) {
  return value.trim().replace(/\s+/g, "").toUpperCase();
}

function setupHomePage() {
  const form = document.querySelector("#codeForm");
  const input = document.querySelector("#codeInput");
  const note = document.querySelector("#formNote");

  if (!form || !input || !note) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const code = normalizeCode(input.value);
    if (!code) {
      note.textContent = "Введите код с карточки.";
      input.focus();
      return;
    }

    if (!wishes[code]) {
      note.textContent = "Такой код не найден. Проверьте написание.";
      input.focus();
      return;
    }

    window.location.href = `wish.html?code=${encodeURIComponent(code)}`;
  });

  input.addEventListener("input", () => {
    input.value = input.value.toUpperCase();
    note.textContent = "";
  });
}

function setupWishPage() {
  const panel = document.querySelector("#wishPanel");
  const badge = document.querySelector("#wishBadge");
  const title = document.querySelector("#wishTitle");
  const text = document.querySelector("#wishText");

  if (!panel || !badge || !title || !text) return;

  const params = new URLSearchParams(window.location.search);
  const code = normalizeCode(params.get("code") || "");
  const wish = wishes[code];

  if (!wish) {
    panel.classList.add("is-error");
    badge.textContent = "Код не найден";
    title.textContent = "Пожелание не открылось";
    text.textContent = "Проверьте код и попробуйте еще раз.";
    return;
  }

  badge.textContent = code;
  title.textContent = wish.name;
  text.textContent = wish.text;
  document.title = wish.name;
}

setupHomePage();
setupWishPage();
