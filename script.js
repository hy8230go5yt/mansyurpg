const places = [
  {
    id: "fengtian",
    label: "奉天駅",
    year: "1931.9",
    title: "夜の線路沿いで",
    location: "奉天近郊・柳条湖付近",
    text: "あなたは奉天の新聞社で働く見習い記者。南満州鉄道の線路付近で爆発音があった夜、軍の発表、住民の証言、現場の状態が少しずつ食い違っていることに気づく。",
    clue: "1931年9月18日夜、柳条湖付近で南満州鉄道の線路が爆破された。日本の関東軍はこれを中国側の仕業として軍事行動を拡大した。",
    person: "主人公: 事実を急いで断定せず、複数の証言と資料を照合しようとする見習い記者。",
    scene: "rail",
    unlocks: ["barracks"]
  },
  {
    id: "barracks",
    label: "関東軍司令部",
    year: "1931.9",
    title: "発表文の余白",
    location: "関東軍の建物",
    text: "軍の広報官は『自衛のための行動』だと強く語る。だが、同僚記者は『展開があまりに速い』と小声で言う。あなたは発表文の言葉をそのまま記事にするか、裏取りを続けるかを迫られる。",
    clue: "関東軍は現地軍として強い独自行動を取り、満州各地へ軍事行動を広げた。東京政府が事態を完全に制御できていたとは言いにくい。",
    person: "石原莞爾: 関東軍参謀。満州での軍事行動や構想に深く関わった人物として知られる。",
    scene: "office",
    unlocks: ["market"]
  },
  {
    id: "market",
    label: "奉天の市場",
    year: "1931.9",
    title: "暮らしの側から見る",
    location: "奉天市街",
    text: "商人、鉄道員、学生が不安げに話している。軍事行動のニュースは、地図上の矢印ではなく、商売、通学、家族の移動に直接の影響を与えていた。",
    clue: "満州には多様な民族と利害が重なっていた。日本人居留民、中国人住民、朝鮮人、ロシア系住民など、それぞれの生活が緊張に巻き込まれた。",
    person: "奉天の学生: 大きな政治決定を遠くから眺めるだけでなく、自分の学校や家族の安全を心配している。",
    scene: "market",
    unlocks: ["changchun"]
  },
  {
    id: "changchun",
    label: "新国家の首都",
    year: "1932.3",
    title: "満洲国という名前",
    location: "長春・のちの新京",
    text: "街では新しい国の旗と式典の準備が進む。『独立国家』という言葉の一方で、日本軍の影響力は非常に大きい。あなたは式典の記事に、何を書き、何を書かないのかを考える。",
    clue: "1932年3月、満洲国が建国された。国際的には、日本の強い影響下で作られた国家として疑問視された。",
    person: "溥儀: 清朝最後の皇帝。満洲国の執政、のち皇帝として担ぎ出された。",
    scene: "capital",
    unlocks: ["league", "village"]
  },
  {
    id: "village",
    label: "農村",
    year: "1932",
    title: "紙面に載りにくい声",
    location: "満州の農村",
    text: "村人は徴発、治安作戦、移動制限について語る。事件を追うほど、政治や軍の説明だけでは見えない被害と恐怖が積み重なっているとわかる。",
    clue: "軍事占領や治安政策は、現地住民の生活に大きな負担を与えた。歴史を学ぶ時は、国家や軍だけでなく民間人の経験も見る必要がある。",
    person: "農村の女性: 家族を守りながら、突然変わる支配や命令に対応せざるを得ない。",
    scene: "village",
    unlocks: ["league"]
  },
  {
    id: "league",
    label: "国際連盟調査",
    year: "1932",
    title: "リットン調査団",
    location: "調査団の聞き取り会場",
    text: "国際連盟の調査団が関係者から聞き取りを行う。あなたは現場で集めた資料を整理し、どの証言が何を示しているのかをまとめる。",
    clue: "国際連盟はリットン調査団を派遣し、1932年に報告書をまとめた。報告書は満洲国を日本の影響下にあるものとして扱った。",
    person: "リットン卿: 国際連盟の調査団を率いたイギリスの人物。報告書は国際社会の判断材料になった。",
    scene: "hearing",
    unlocks: ["tokyo"]
  },
  {
    id: "tokyo",
    label: "東京の編集部",
    year: "1933",
    title: "国際社会からの孤立",
    location: "東京",
    text: "編集部に、国際連盟総会での採択と日本代表団の退場の知らせが届く。あなたの記事は、熱狂を煽るのではなく、何が起き、何を見落としてはいけないのかを伝える必要がある。",
    clue: "1933年、日本は国際連盟を脱退すると通告した。満州事変は日本の国際的孤立を深める大きな転機となった。",
    person: "松岡洋右: 国際連盟で日本代表を務め、総会後に退場したことで知られる。",
    scene: "press",
    unlocks: ["archive"]
  },
  {
    id: "archive",
    label: "資料室",
    year: "まとめ",
    title: "記者のノート",
    location: "資料室",
    text: "あなたは集めた資料を時系列に並べる。満州事変は一夜の爆発だけではなく、軍の独走、占領、国家建設、国際問題、民間人の被害がつながる出来事だった。",
    clue: "満州事変を理解するには、柳条湖事件、関東軍の行動、満洲国建国、国際連盟、現地住民の経験を合わせて見ることが重要。",
    person: "読者: 歴史を単純な善悪の物語だけにせず、証拠と複数の視点から考える人。",
    scene: "archive",
    unlocks: []
  }
];

const quiz = [
  {
    place: "fengtian",
    question: "柳条湖事件が起きた日付は？",
    answers: [
      { text: "1931年9月18日", ok: true },
      { text: "1932年3月1日", ok: false },
      { text: "1933年2月24日", ok: false }
    ]
  },
  {
    place: "changchun",
    question: "満洲国について国際社会で問題にされた点は？",
    answers: [
      { text: "日本軍の強い影響下で作られたこと", ok: true },
      { text: "鉄道が存在しなかったこと", ok: false },
      { text: "国際連盟が建国を命令したこと", ok: false }
    ]
  },
  {
    place: "league",
    question: "国際連盟が派遣した調査団は一般に何と呼ばれる？",
    answers: [
      { text: "リットン調査団", ok: true },
      { text: "ワシントン調査団", ok: false },
      { text: "ポーツマス調査団", ok: false }
    ]
  }
];

const state = {
  current: "fengtian",
  unlocked: new Set(["fengtian"]),
  clues: new Set(),
  people: new Set(),
  trust: 1,
  tab: "facts",
  answered: new Set()
};

const mapGrid = document.querySelector("#mapGrid");
const sceneArt = document.querySelector("#sceneArt");
const locationName = document.querySelector("#locationName");
const sceneTitle = document.querySelector("#sceneTitle");
const sceneText = document.querySelector("#sceneText");
const actions = document.querySelector("#actions");
const clueCount = document.querySelector("#clueCount");
const trustCount = document.querySelector("#trustCount");
const chapterBadge = document.querySelector("#chapterBadge");
const journalContent = document.querySelector("#journalContent");
const factsTab = document.querySelector("#factsTab");
const peopleTab = document.querySelector("#peopleTab");
const modal = document.querySelector("#modal");
const modalKicker = document.querySelector("#modalKicker");
const modalTitle = document.querySelector("#modalTitle");
const modalBody = document.querySelector("#modalBody");
const modalActions = document.querySelector("#modalActions");

function render() {
  const place = places.find((item) => item.id === state.current);
  locationName.textContent = `${place.location} / ${place.year}`;
  sceneTitle.textContent = place.title;
  sceneText.textContent = place.text;
  sceneArt.innerHTML = art(place.scene);
  clueCount.textContent = state.clues.size;
  trustCount.textContent = state.trust;
  chapterBadge.textContent = place.year;
  renderMap();
  renderActions(place);
  renderJournal();
}

function renderMap() {
  mapGrid.innerHTML = "";
  places.forEach((place) => {
    const button = document.createElement("button");
    const locked = !state.unlocked.has(place.id);
    button.className = [
      "tile",
      state.current === place.id ? "active" : "",
      locked ? "locked" : "",
      state.clues.has(place.id) ? "has-clue" : "",
      state.people.has(place.id) ? "has-person" : ""
    ].join(" ");
    button.type = "button";
    button.disabled = locked;
    button.innerHTML = `<span class="tile-mark"></span><b>${place.label}</b><small>${locked ? "未解放" : place.year}</small>`;
    button.addEventListener("click", () => {
      state.current = place.id;
      render();
    });
    mapGrid.appendChild(button);
  });
}

function renderActions(place) {
  actions.innerHTML = "";
  addAction("資料を調べる", () => collectClue(place), "primary");
  addAction("人物と話す", () => collectPerson(place), "");
  const question = quiz.find((item) => item.place === place.id && !state.answered.has(item.place));
  if (question) {
    addAction("問いに答える", () => openQuiz(question), "");
  }
  if (place.unlocks.length > 0) {
    const nextPlaces = place.unlocks.map((id) => places.find((item) => item.id === id));
    nextPlaces.forEach((nextPlace, index) => {
      const label = nextPlaces.length === 1 ? `次へ: ${nextPlace.label}` : `移動: ${nextPlace.label}`;
      addAction(label, () => goToPlace(place, nextPlace.id), index === 0 ? "" : "secondary");
    });
  } else if (place.id === "archive") {
    addAction("年表を完成する", showEnding, "primary");
  }
}

function addAction(label, handler, extraClass) {
  const button = document.createElement("button");
  button.className = `action-button ${extraClass}`;
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", handler);
  actions.appendChild(button);
}

function collectClue(place) {
  state.clues.add(place.id);
  openModal("資料カード", place.title, place.clue, [{ text: "ノートに貼る", action: closeModal }]);
  render();
}

function collectPerson(place) {
  state.people.add(place.id);
  openModal("人物カード", place.label, place.person, [{ text: "記録する", action: closeModal }]);
  render();
}

function goToPlace(place, nextId) {
  place.unlocks.forEach((id) => state.unlocked.add(id));
  state.current = nextId;
  render();
}

function openQuiz(question) {
  modalKicker.textContent = "理解チェック";
  modalTitle.textContent = question.question;
  modalBody.textContent = "正しいと思う答えを選んでください。正解すると信頼が上がり、記事に説得力が出ます。";
  modalActions.innerHTML = "";
  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer.text;
    button.addEventListener("click", () => {
      state.answered.add(question.place);
      if (answer.ok) {
        state.trust += 1;
        openModal("正解", "資料の読み取りが深まりました", "日付や因果関係を押さえると、出来事を単なる暗記ではなく流れとして理解できます。", [{ text: "続ける", action: closeModal }]);
      } else {
        openModal("確認", "もう一度ノートを見直そう", "違う答えでした。史実カードを読み返すと、出来事の順番がつかみやすくなります。", [{ text: "続ける", action: closeModal }]);
      }
      render();
    });
    modalActions.appendChild(button);
  });
  modal.classList.remove("hidden");
}

function openModal(kicker, title, body, buttons) {
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modalActions.innerHTML = "";
  buttons.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.text;
    button.addEventListener("click", item.action);
    modalActions.appendChild(button);
  });
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

function renderJournal() {
  factsTab.classList.toggle("active", state.tab === "facts");
  peopleTab.classList.toggle("active", state.tab === "people");
  const ids = state.tab === "facts" ? [...state.clues] : [...state.people];
  if (ids.length === 0) {
    journalContent.innerHTML = `<p class="empty-note">まだ記録がありません。現場で資料を調べたり人物と話したりすると、ここにカードが増えます。</p>`;
    return;
  }
  journalContent.innerHTML = ids.map((id) => {
    const place = places.find((item) => item.id === id);
    const body = state.tab === "facts" ? place.clue : place.person;
    return `<article class="note"><h3>${place.label}</h3><p>${body}</p></article>`;
  }).join("");
}

function showEnding() {
  const score = state.clues.size + state.people.size + state.trust;
  const rank = score >= 17 ? "調査報道の完成" : score >= 12 ? "よく整理された記事" : "未完成の草稿";
  openModal(
    "エンディング",
    rank,
    "満州事変は、柳条湖事件、関東軍の拡大行動、満洲国建国、国際連盟での対立、そして現地の人々の経験が重なった歴史です。集めたカードを読み返すと、出来事のつながりが見えてきます。",
    [{ text: "もう一度調べる", action: closeModal }]
  );
}

function art(type) {
  const scene = scenes[type] || scenes.archive;
  return `
    <svg viewBox="0 0 960 520" role="img" aria-label="${scene.label}">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="${scene.skyTop}"/>
          <stop offset="1" stop-color="${scene.skyBottom}"/>
        </linearGradient>
        <filter id="paperGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.13"/>
          </feComponentTransfer>
        </filter>
      </defs>
      <rect width="960" height="520" fill="url(#sky)"/>
      ${scene.background}
      ${scene.midground}
      ${scene.foreground}
      <rect width="960" height="520" filter="url(#paperGrain)" opacity=".34"/>
      <path d="M0 0 H960 V520 H0Z" fill="none" stroke="rgba(242,239,229,.22)" stroke-width="2"/>
    </svg>`;
}

const figure = (x, y, coat = "#233039", face = "#c7a27a") => `
  <g transform="translate(${x} ${y})">
    <circle cx="0" cy="-42" r="18" fill="${face}"/>
    <path d="M-22 -22 H22 L32 70 H-32Z" fill="${coat}"/>
    <path d="M-20 8 L-52 52 M20 8 L52 52" stroke="${coat}" stroke-width="12" stroke-linecap="round"/>
    <path d="M-15 70 L-24 120 M15 70 L24 120" stroke="#151a1d" stroke-width="12" stroke-linecap="round"/>
    <path d="M-18 -58 H18 L28 -42 H-28Z" fill="#151a1d"/>
  </g>`;

const scenes = {
  rail: {
    label: "夜の柳条湖付近、線路と爆発跡",
    skyTop: "#17212a",
    skyBottom: "#2f3432",
    background: `
      <circle cx="760" cy="88" r="46" fill="#d9c37a" opacity=".7"/>
      <path d="M0 260 C170 210 260 245 390 205 S710 170 960 230 V520 H0Z" fill="#1b2426"/>
      <path d="M70 278 C180 250 255 268 340 236" stroke="#516067" stroke-width="7" fill="none" opacity=".7"/>
      <path d="M640 196 L880 155" stroke="#2d383d" stroke-width="8" opacity=".7"/>`,
    midground: `
      <path d="M120 500 L500 206 M270 520 L630 206" stroke="#a88942" stroke-width="13"/>
      <path d="M188 448 H420 M236 410 H470 M284 372 H520 M332 334 H570 M380 296 H620" stroke="#5f6a6b" stroke-width="9"/>
      <path d="M506 224 C540 188 594 196 617 231 C586 225 552 231 526 252Z" fill="#111517"/>
      <path d="M514 224 C568 210 607 220 632 260" stroke="#c66f52" stroke-width="10" fill="none" opacity=".8"/>
      <rect x="625" y="262" width="178" height="94" fill="#2a3438"/>
      <rect x="658" y="224" width="110" height="54" fill="#8d9aa0"/>
      <path d="M637 357 H815" stroke="#151a1d" stroke-width="16"/>`,
    foreground: `
      ${figure(232, 335, "#263744")}
      ${figure(715, 333, "#3a342a")}
      <path d="M518 272 L564 248 L590 272 L552 294Z" fill="#0f1315" opacity=".8"/>
      <path d="M80 465 C210 425 350 490 500 450 S775 420 900 466" stroke="#344044" stroke-width="22" fill="none" opacity=".85"/>`
  },
  office: {
    label: "関東軍司令部の会議室",
    skyTop: "#24303a",
    skyBottom: "#192125",
    background: `
      <rect x="118" y="76" width="724" height="344" fill="#2a343b"/>
      <path d="M118 160 H842 M118 250 H842 M236 76 V420 M724 76 V420" stroke="#56636a" stroke-width="4" opacity=".45"/>
      <rect x="340" y="104" width="280" height="94" fill="#192125" stroke="#80909a"/>
      <path d="M378 158 C420 122 462 146 496 128 S572 132 592 114" stroke="#d7b45d" stroke-width="5" fill="none"/>
      <path d="M620 198 L715 235 L620 272Z" fill="#a95d51"/>`,
    midground: `
      <rect x="225" y="305" width="510" height="116" fill="#5b422c"/>
      <path d="M250 328 H710 M300 360 H660" stroke="#c7a474" stroke-width="5"/>
      <rect x="410" y="250" width="140" height="62" fill="#d8c7a0"/>
      <path d="M430 270 H530 M430 288 H510" stroke="#685b46" stroke-width="5"/>`,
    foreground: `
      ${figure(330, 278, "#293c45")}
      ${figure(482, 264, "#303743")}
      ${figure(630, 278, "#3c3327")}
      <path d="M735 350 L800 330 L815 350 L748 374Z" fill="#d8c7a0"/>
      <path d="M756 350 H800" stroke="#685b46" stroke-width="4"/>`
  },
  market: {
    label: "奉天の市場、行き交う住民と号外",
    skyTop: "#34413d",
    skyBottom: "#242b29",
    background: `
      <path d="M70 210 H888 L830 126 H132Z" fill="#a95d51"/>
      <rect x="105" y="210" width="190" height="184" fill="#384744"/>
      <rect x="385" y="210" width="190" height="184" fill="#3b4d52"/>
      <rect x="665" y="210" width="190" height="184" fill="#384744"/>
      <path d="M150 250 H250 M430 250 H530 M710 250 H810" stroke="#d7b45d" stroke-width="8"/>
      <path d="M0 405 H960 V520 H0Z" fill="#1c2323"/>`,
    midground: `
      <rect x="185" y="332" width="155" height="44" fill="#b58b4e"/>
      <circle cx="222" cy="320" r="18" fill="#d7b45d"/>
      <circle cx="268" cy="318" r="20" fill="#67b0a1"/>
      <circle cx="308" cy="320" r="17" fill="#c96f5f"/>
      <rect x="610" y="305" width="150" height="76" fill="#d8c7a0"/>
      <path d="M630 325 H738 M630 348 H720" stroke="#4e4030" stroke-width="8"/>`,
    foreground: `
      ${figure(170, 348, "#2b3f45")}
      ${figure(472, 344, "#4d3330")}
      ${figure(710, 350, "#303f34")}
      <path d="M780 345 L845 330 L858 378 L794 394Z" fill="#d8c7a0"/>
      <path d="M794 356 H842 M799 374 H835" stroke="#5e5344" stroke-width="5"/>`
  },
  capital: {
    label: "満洲国建国式典の街路",
    skyTop: "#313b42",
    skyBottom: "#22282d",
    background: `
      <rect x="258" y="106" width="444" height="312" fill="#55666a"/>
      <path d="M230 106 H730 L480 40Z" fill="#d7b45d"/>
      <rect x="300" y="165" width="86" height="96" fill="#24303a"/>
      <rect x="437" y="165" width="86" height="96" fill="#24303a"/>
      <rect x="574" y="165" width="86" height="96" fill="#24303a"/>
      <rect x="454" y="296" width="52" height="122" fill="#151a1d"/>
      <path d="M142 140 V405 M818 140 V405" stroke="#6b4b30" stroke-width="11"/>
      <path d="M154 150 L260 190 L154 230Z M806 150 L700 190 L806 230Z" fill="#c96f5f"/>`,
    midground: `
      <path d="M0 416 H960 V520 H0Z" fill="#182022"/>
      <path d="M240 420 C350 360 610 360 720 420" fill="#2b383a"/>
      <rect x="340" y="332" width="280" height="62" fill="#9c6b3f"/>
      <path d="M380 350 H580 M410 372 H552" stroke="#d8c7a0" stroke-width="5"/>`,
    foreground: `
      ${figure(330, 344, "#2b3740")}
      ${figure(480, 326, "#5a4634")}
      ${figure(630, 344, "#2f3d36")}
      <path d="M228 430 H732" stroke="#d7b45d" stroke-width="10" opacity=".8"/>`
  },
  village: {
    label: "満州の農村と聞き取り",
    skyTop: "#334236",
    skyBottom: "#252f29",
    background: `
      <path d="M0 306 C165 260 270 292 390 250 S720 220 960 278 V520 H0Z" fill="#1d2a22"/>
      <path d="M154 300 L278 204 L402 300Z" fill="#8f6a3d"/>
      <rect x="188" y="300" width="180" height="112" fill="#4b5a48"/>
      <path d="M568 292 L668 218 L768 292Z" fill="#8f6a3d"/>
      <rect x="592" y="292" width="152" height="120" fill="#53624c"/>
      <path d="M90 440 C250 394 340 486 500 432 S740 390 892 438" stroke="#67b0a1" stroke-width="15" fill="none" opacity=".55"/>`,
    midground: `
      <path d="M250 412 C340 355 435 365 505 422" fill="#2f3f33"/>
      <path d="M132 370 H338 M590 362 H782" stroke="#d8c7a0" stroke-width="7" opacity=".55"/>
      <rect x="440" y="312" width="86" height="74" fill="#d8c7a0"/>
      <path d="M455 332 H510 M455 352 H500" stroke="#635642" stroke-width="5"/>`,
    foreground: `
      ${figure(268, 348, "#34443a")}
      ${figure(486, 346, "#4b3330")}
      ${figure(670, 350, "#303d44")}
      <path d="M80 476 C235 430 365 506 520 462 S760 430 900 474" stroke="#29362f" stroke-width="18" fill="none"/>`
  },
  hearing: {
    label: "国際連盟調査団の聞き取り会場",
    skyTop: "#303743",
    skyBottom: "#1f252b",
    background: `
      <rect x="135" y="90" width="690" height="316" fill="#3a4148"/>
      <rect x="185" y="128" width="590" height="72" fill="#222a30" stroke="#7f8d95"/>
      <path d="M225 164 H735" stroke="#d7b45d" stroke-width="7"/>
      <rect x="230" y="238" width="500" height="104" fill="#5b422c"/>
      <path d="M270 268 H690 M270 304 H650" stroke="#d8c7a0" stroke-width="6"/>`,
    midground: `
      <rect x="165" y="355" width="630" height="60" fill="#273139"/>
      <rect x="220" y="282" width="94" height="84" fill="#d8c7a0"/>
      <rect x="434" y="282" width="94" height="84" fill="#d8c7a0"/>
      <rect x="648" y="282" width="94" height="84" fill="#d8c7a0"/>
      <path d="M238 306 H296 M452 306 H510 M666 306 H724" stroke="#665846" stroke-width="5"/>`,
    foreground: `
      ${figure(252, 338, "#263744")}
      ${figure(480, 338, "#423a32")}
      ${figure(704, 338, "#2f3d44")}
      <path d="M360 432 H604" stroke="#6c90b7" stroke-width="10" opacity=".8"/>`
  },
  press: {
    label: "東京の新聞編集部",
    skyTop: "#3a352d",
    skyBottom: "#1e2225",
    background: `
      <rect x="112" y="88" width="736" height="344" fill="#303539"/>
      <rect x="170" y="130" width="260" height="182" fill="#d8c7a0"/>
      <path d="M200 168 H398 M200 204 H380 M200 240 H410 M200 276 H350" stroke="#574c3f" stroke-width="10"/>
      <rect x="500" y="130" width="260" height="182" fill="#22282d"/>
      <path d="M540 178 C580 144 640 208 700 156" stroke="#d7b45d" stroke-width="8" fill="none"/>
      <path d="M0 432 H960 V520 H0Z" fill="#151a1d"/>`,
    midground: `
      <rect x="225" y="345" width="510" height="74" fill="#5b422c"/>
      <path d="M255 365 H705 M300 392 H660" stroke="#d8c7a0" stroke-width="5"/>
      <circle cx="725" cy="355" r="34" fill="#6c90b7"/>
      <path d="M690 392 L760 320" stroke="#6c90b7" stroke-width="10"/>`,
    foreground: `
      ${figure(340, 335, "#263744")}
      ${figure(485, 329, "#3f332b")}
      ${figure(628, 335, "#303d44")}
      <path d="M745 405 C805 372 858 394 900 418" stroke="#d7b45d" stroke-width="9" fill="none"/>`
  },
  archive: {
    label: "資料室で年表を整理する机",
    skyTop: "#263033",
    skyBottom: "#1b2022",
    background: `
      <rect x="82" y="84" width="172" height="342" fill="#394144"/>
      <rect x="292" y="84" width="172" height="342" fill="#394144"/>
      <rect x="706" y="84" width="172" height="342" fill="#394144"/>
      <path d="M110 140 H226 M110 196 H226 M110 252 H226 M320 140 H436 M320 196 H436 M734 140 H850 M734 196 H850 M734 252 H850" stroke="#d7b45d" stroke-width="7" opacity=".65"/>
      <rect x="500" y="96" width="158" height="235" fill="#273139"/>
      <path d="M530 138 H628 M530 180 H628 M530 222 H600" stroke="#d8c7a0" stroke-width="8"/>`,
    midground: `
      <rect x="250" y="344" width="460" height="88" fill="#5b422c"/>
      <rect x="322" y="300" width="130" height="90" fill="#d8c7a0"/>
      <rect x="494" y="292" width="150" height="104" fill="#d8c7a0"/>
      <path d="M342 326 H430 M342 350 H410 M516 322 H622 M516 350 H602" stroke="#665846" stroke-width="6"/>`,
    foreground: `
      ${figure(480, 340, "#263744")}
      <path d="M258 450 C375 425 520 468 640 432 S815 428 898 462" stroke="#67b0a1" stroke-width="11" fill="none" opacity=".75"/>
      <path d="M304 396 H684" stroke="#d7b45d" stroke-width="8" opacity=".75"/>`
  }
};

factsTab.addEventListener("click", () => {
  state.tab = "facts";
  renderJournal();
});

peopleTab.addEventListener("click", () => {
  state.tab = "people";
  renderJournal();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

render();
