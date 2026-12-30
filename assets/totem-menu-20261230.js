const kitchenRestaurants = [
  { title: "Chef’s Choice", pages: [
    [
      {
        title: "Закуски",
        items: [
          ["Картофель фри", "", 295],
          ["Куриные наггетсы", "Подаются с картофелем фри.", 350],
          ["Крылышки BBQ", "Подаются с маринованным луком.", 745],
          ["Хумус", "", 460],
        ],
      },
      {
        title: "Салаты",
        items: [
          ["Цезарь с курицей", "", 745],
          ["Цезарь с креветками", "", 890],
          ["Буррата с томатами", "", 895],
          ["Стейк-салат", "", 999],
        ],
      },
    ],
    [
      {
        title: "Бургеры",
        serving: "Все бургеры подаются с картофелем фри и кетчупом.",
        items: [
          ["Чизбургер с мраморной говядиной", "", 790],
          ["Бургер с курицей", "", 495],
          ["Бургер с говяжьей вырезкой", "", 895],
          ["Бургер от шефа", "", 845],
        ],
      },
      {
        title: "Горячие блюда",
        items: [
          ["Шашлык из курицы", "С маринованным луком и аджикой.", 745],
          ["Каре ягнёнка", "С запечённым картофелем и грибным соусом.", 1290],
        ],
      },
    ],
    [
      {
        title: "Стейки",
        items: [
          ["Стейк «Лукум»", "", 1850],
          ["Стейк «Рибай»", "", 2890],
        ],
      },
      {
        title: "Рыба",
        items: [
          ["Сибас на гриле", "", 1350],
          ["Сёмга на гриле", "", 1590],
        ],
      },
    ],
    [
      {
        title: "Гарниры",
        items: [
          ["Запечённый картофель с сыром", "", 295],
          ["Овощи на гриле", "", 650],
        ],
      },
      {
        title: "Пиде",
        items: [
          ["С сыром и яйцом", "", 695],
          ["С рубленой телятиной", "", 780],
        ],
      },
    ],
    [
      {
        title: "Соусы",
        items: [
          ["Грибной сливочный", "", 230],
          ["Фирменный соус от шефа", "", 185],
          ["Кетчуп", "", 115],
        ],
      },
    ],
  ] },
  { title: "Kikuhana", pages: [
    [
      {
        title: "Закуски",
        items: [
          ["Эдамаме с солью", "", 330],
          ["Битые огурцы", "", 490],
          ["Креветки в соусе васаби", "", 990],
        ],
      },
      {
        title: "Лапша",
        items: [
          ["Удон Том Ям", "", 1200],
        ],
      },
    ],
    [
      {
        title: "Супы",
        items: [
          ["Том Ям", "", 995],
        ],
      },
      {
        title: "Роллы",
        items: [
          ["Филадельфия", "", 850],
          ["Калифорния с креветками", "", 650],
          ["Дракон", "", 670],
          ["Вулкан", "", 670],
          ["Майами Бич", "", 890],
          ["Каеси Яки", "", 570],
        ],
      },
    ],
    [
      {
        title: "Сеты",
        items: [
          ["Умэ", "", 799],
          ["Классика", "", 950],
          ["Токио", "", 2600],
        ],
      },
      {
        title: "Десерты",
        items: [
          ["Анна Павлова", "", 780],
          ["Пудинг «Котик»", "", 450],
        ],
      },
    ],
  ] },
];

const drinkPages = [
  [
    {
      title: "Лимонады",
      items: [
        ["Грейпфрут — розовый перец", "", 500, 900],
        ["Кактус — ренет", "", 500, 900],
        ["Слива — рислинг", "", 500, 900],
        ["Ежевика — гранат", "", 500, 900],
        ["Фуджи — сакура", "", 500, 900],
        ["Ананас — лемонграсс", "", 500, 900],
        ["Черника — лаванда", "", 500, 900],
        ["Манго — маракуйя", "", 500, 900],
      ],
    },
    {
      title: "Лимонады на мёде",
      items: [
        ["Ананас — каламанси", ""],
        ["Цитрус — лемонграсс", ""],
      ],
    },
  ],
  [
    {
      title: "Безалкогольные напитки",
      items: [
        ["Coca-Cola Classic","",400],
        ["Coca-Cola Zero","",400],
        ["Red Bull","",500],
        ["Rich Indian Tonic",""],
        ["Тоник The Gardenist","",350],
        ["Соки Rich","",350],
      ],
    },
    {
      title: "Вода",
      items: [
        ["Tatni газированная",""],
        ["Tatni негазированная",""],
        ["Tatni минеральная",""],
      ],
    },
  ],
  [
    {
      title: "Улуны",
      items: [
        ["Женьшень улун", ""],
        ["Молочный улун", "", 700],
        ["Те Гуань Инь", "", 700],
        ["Да Хун Пао Нун Сян", ""],
      ],
    },
    {
      title: "Габа",
      items: [
        ["Габа Алишань", ""],
        ["Габа Мисян Хуа Сян", ""],
        ["Габа «Зелёная комета»", ""],
      ],
    },
  ],
  [
    {
      title: "Зелёные и жасминовые чаи",
      items: [
        ["Лун Цзин", ""],
        ["Мао Цзянь", ""],
        ["Моли Мао Цзянь", ""],
      ],
    },
    {
      title: "Белые чаи",
      items: [
        ["Бай Му Дань", ""],
        ["Бай Сяо Лун", ""],
      ],
    },
  ],
  [
    {
      title: "Красные и чёрные чаи",
      items: [
        ["Дэжу Ассам", ""],
        ["Эрл Грей", "", 700],
        ["Кимун", ""],
        ["Дянь Хун «Золотая обезьяна»", ""],
        ["Янь Сюнь Тань Ян Тун Му", ""],
        ["Чжунго Хун", ""],
      ],
    },
    {
      title: "Пуэры",
      items: [
        ["Мьен Дьен Е Шен Шу Ча · 2013", ""],
        ["Мо Гу То Шу · 2000", ""],
        ["Мэнсун Еньши Чанку · 2009", ""],
        ["Лао шэн Тун Син Хао · 2005", ""],
        ["Лао шэн Янь Сюнь · 2006", "Копчёный"],
      ],
    },
  ],
  [
    {
      title: "Травы и гречишный чай",
      items: [
        ["Иранская мята", ""],
        ["Тимьян", ""],
        ["Ку Цяо", "Гречишный чай", 700],
        ["Саган-дайля", ""],
      ],
    },
    {
      title: "Фруктовые чаи",
      items: [
        ["Облепиха — апельсин", ""],
        ["Манго — маракуйя", ""],
        ["Клубника — чёрная смородина", ""],
        ["Пряная вишня", ""],
      ],
    },
  ],
  [
    {
      title: "Кофе",
      items: [
        ["Американо","",350],
        ["Эспрессо","",350],
        ["Капучино","",450],
        ["Латте","",450],
        ["Флэт Уайт","",450],
        ["Раф", ""],
        ["Какао с маршмеллоу","",500],
        ["Эспрессо-тоник","",500],
      ],
    },
  ],
  [
    {
      title: "Пиво — стандарт",
      items: [
        ["Bud","",450],
        ["Corona Extra","",500],
        ["Spaten","",500],
        ["Hoegaarden","",450],
        ["Krušovice","",400],
        ["La Costa Fresca — безалкогольное",""],
      ],
    },
    {
      title: "Пиво — премиум",
      items: [
        ["Leffe Blonde",""],
        ["Leffe Brune",""],
        ["Paulaner Weissbier",""],
        ["Peroni Nastro Azzurro",""],
        ["Guinness Draught",""],
      ],
    },
  ],
];

const hookah = {
  title: "Кальян",
  items: [
    ["Классика","1–3 человека",2500],
    ["Премиум","1–3 человека",3000],
    ["Сигара","1–3 человека",4000],
    ["Грейпфрут","1–3 человека",3000],
    ["Комплект: 2 кальяна","4–5 человек",4600],
  ],
};

const siteRoot = new URL('../', import.meta.url);
const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

function renderItem([name, note, ...prices]) {
  return `<li class="menu-price-row">
    <span>${name}${note ? `<small>${note}</small>` : ''}</span>
    ${prices.length ? `<span class="menu-price">${prices.map(price => rubles.format(price)).join(' / ')}</span>` : ''}
  </li>`;
}

function renderGroup({ title, items, serving }) {
  return `<section class="menu-print-group"><h3>${title}</h3>
    ${serving ? `<p class="menu-serving">${serving}</p>` : ''}
    <ul>${items.map(renderItem).join('')}</ul>
  </section>`;
}

function renderPages(pages, title, section = '') {
  return pages.map((groups, index) => `<article class="menu-print-page">
    ${index === 0 && section ? `<p class="menu-serving">${section}</p>` : ''}
    ${index === 0 ? `<h2>${title}</h2>` : groups[0].title === 'Улуны' ? '<h2>Чайная карта</h2>' : ''}
    <div class="menu-print-columns">${groups.map(renderGroup).join('')}</div>
  </article>`).join('');
}

function renderPhoto(file, title = '') {
  return `<figure class="menu-editorial-photo${title ? ' menu-editorial-cover' : ''}">
    <img src="${new URL('images/' + file, siteRoot)}" alt="" ${title ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    ${title ? `<h1>${title}</h1>` : ''}
  </figure>`;
}

export function mountMenuGallery(root, close) {
  root.innerHTML = `
    <button class="pdf-close" type="button" aria-label="Закрыть меню">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 5l14 14m0-14L5 19" stroke="currentColor" stroke-width="1.5"/>
      </svg>
    </button>
    <div class="pdf-gallery-scroll" tabindex="0" role="region" aria-label="Страницы меню">
      <div class="menu-editorial">
        ${renderPhoto('menu-steak.jpg', 'Меню')}
        ${kitchenRestaurants.map(({ title, pages }, index) =>
          renderPages(pages, title, index === 0 ? 'Кухня' : '')).join('')}
        ${renderPhoto('menu-drink.jpg')}
        ${renderPages(drinkPages, 'Напитки')}
        <article class="menu-print-page">${renderGroup(hookah)}</article>
      </div>
    </div>`;
  root.querySelector('.pdf-close').addEventListener('click', close);
  const scroll = root.querySelector('.pdf-gallery-scroll');
  scroll.addEventListener('click', event => {
    if (event.target === scroll) close();
  });
}

const standalone = document.querySelector('#standalone-gallery');
if (standalone) {
  const close = () => { location.href = new URL('?edit=1#taste', siteRoot).href; };
  mountMenuGallery(standalone, close);
  standalone.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
}
