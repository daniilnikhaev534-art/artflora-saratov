const BOUQUETS = [
  {
    name: "Монобукет из французских роз",
    category: "mono",
    tag: "МОНОБУКЕТ",
    price: 3400,
    desc: "Свежие вывернутые розы в матовой бумаге, оттенок согласуем по фото."
  },
  {
    name: "Сборный сезонный букет",
    category: "mix",
    tag: "АВТОРСКИЙ",
    price: 4200,
    desc: "Хризантема, кустовая роза, эвкалипт и сезонные акценты."
  },
  {
    name: "Композиция в шляпной коробке",
    category: "box",
    tag: "В КОРОБКЕ",
    price: 5500,
    desc: "Удобно дарить без вазы: цветы на флористической губке долго держат свежесть."
  },
  {
    name: "Хризантема с эвкалиптом",
    category: "mono",
    tag: "МОНОБУКЕТ",
    price: 2900,
    desc: "Стойкий объёмный букет на каждый день или поздравление коллег."
  },
  {
    name: "Подарочная корзина «Утро»",
    category: "box",
    tag: "В КОРЗИНЕ",
    price: 7800,
    desc: "Крупная композиция для юбилея или выписки с открыткой."
  },
  {
    name: "Контрастный букет с гортензией",
    category: "mix",
    tag: "АВТОРСКИЙ",
    price: 5900,
    desc: "Пышная гортензия в сочетании с диантусами и розой."
  }
];

const listEl = document.getElementById("catalog-list");
const budgetEl = document.getElementById("budget-limit");
const bouquetInput = document.getElementById("f-bouquet");
let activeCategory = "all";

function renderBouquets() {
  const maxPrice = budgetEl.value === "all" ? Infinity : Number(budgetEl.value);
  const filtered = BOUQUETS.filter(
    (b) => (activeCategory === "all" || b.category === activeCategory) && b.price <= maxPrice
  );

  if (filtered.length === 0) {
    listEl.innerHTML = `<p>Под выбранный бюджет сейчас нет позиций — выберите другой фильтр или опишите желаемую сумму в форме ниже.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      (b) => `
      <article class="bouquet-item">
        <div>
          <div class="bouquet-top">
            <h3>${b.name}</h3>
            <span class="bouquet-price">от ${b.price.toLocaleString("ru-RU")} ₽</span>
          </div>
          <p class="bouquet-desc">${b.desc}</p>
        </div>
        <div class="bouquet-foot">
          <span class="bouquet-tag">${b.tag}</span>
          <button type="button" class="pick-bouquet" data-name="${b.name} (от ${b.price} ₽)">Выбрать</button>
        </div>
      </article>
    `
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    renderBouquets();
  });
});

budgetEl.addEventListener("change", renderBouquets);

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".pick-bouquet");
  if (!btn) return;
  bouquetInput.value = btn.dataset.name;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  bouquetInput.focus();
});

// Заявка
const form = document.getElementById("flower-form");
const resultEl = document.getElementById("order-result");
const previewEl = document.getElementById("order-preview");
const mailtoEl = document.getElementById("order-mailto");
const copyBtn = document.getElementById("order-copy");
const statusEl = document.getElementById("order-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("f-name").value.trim();
  const phone = document.getElementById("f-phone").value.trim();
  const bouquet = bouquetInput.value.trim();
  const address = document.getElementById("f-address").value.trim();
  const consent = document.getElementById("f-consent").checked;

  if (!name || !phone || !bouquet || !consent) {
    resultEl.hidden = false;
    previewEl.textContent = "Заполните имя, телефон, букет и подтвердите согласие.";
    statusEl.textContent = "";
    return;
  }

  const text = [
    "Заказ букета в АртФлора (Саратов)",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Букет: ${bouquet}`,
    `Доставка / адрес: ${address || "уточнить по телефону"}`
  ].join("\n");

  previewEl.textContent = text;
  resultEl.hidden = false;
  statusEl.textContent = "";
  mailtoEl.href = `mailto:artflora2024@yandex.ru?subject=${encodeURIComponent("Заказ букета: " + name)}&body=${encodeURIComponent(text)}`;
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(previewEl.textContent);
    statusEl.textContent = "Текст заказа скопирован. Телефон мастерской: +7 (937) 960-30-32.";
  } catch {
    statusEl.textContent = "Выделите текст вручную для копирования.";
  }
});

// Модальные окна
document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.getElementById(trigger.dataset.modal);
    if (modal) modal.hidden = false;
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.hasAttribute("data-close")) {
      modal.hidden = true;
    }
  });
});

renderBouquets();
