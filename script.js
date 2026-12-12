const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

const snowLayer = document.querySelector('#holiday-snow');
if (snowLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 28; i += 1) {
    const flake = document.createElement('i');
    flake.className = 'snowflake';
    flake.style.setProperty('--left', `${Math.random() * 100}%`);
    flake.style.setProperty('--size', `${2 + Math.random() * 4}px`);
    flake.style.setProperty('--fall-time', `${13 + Math.random() * 17}s`);
    flake.style.setProperty('--delay', `${-Math.random() * 28}s`);
    flake.style.setProperty('--drift', `${-35 + Math.random() * 70}px`);
    snowLayer.append(flake);
  }
}

document.querySelectorAll('.hero-copy h1, .section-head h2, .about-copy h2, .contact-copy h2').forEach((heading, index) => {
  heading.classList.add('growth-chart-host');
  const chart = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  chart.setAttribute('class', 'growth-chart');
  chart.setAttribute('viewBox', '0 0 100 100');
  chart.setAttribute('preserveAspectRatio', 'none');
  chart.setAttribute('aria-hidden', 'true');
  chart.innerHTML = '<path class="growth-chart-grid" d="M0 25H100 M0 50H100 M0 75H100 M25 0V100 M50 0V100 M75 0V100"/><path class="growth-chart-line" d="M0 84 L8 74 L16 78 L24 61 L32 67 L40 52 L48 58 L56 45 L64 51 L72 37 L80 43 L88 27 L100 20"><animate attributeName="d" dur="4.8s" repeatCount="indefinite" values="M0 84 L8 74 L16 78 L24 61 L32 67 L40 52 L48 58 L56 45 L64 51 L72 37 L80 43 L88 27 L100 20;M0 78 L8 71 L16 76 L24 57 L32 64 L40 48 L48 54 L56 40 L64 47 L72 32 L80 38 L88 22 L100 16;M0 87 L8 79 L16 82 L24 69 L32 73 L40 58 L48 63 L56 51 L64 56 L72 43 L80 48 L88 34 L100 28;M0 81 L8 73 L16 79 L24 60 L32 68 L40 50 L48 57 L56 43 L64 49 L72 35 L80 41 L88 24 L100 18;M0 84 L8 74 L16 78 L24 61 L32 67 L40 52 L48 58 L56 45 L64 51 L72 37 L80 43 L88 27 L100 20"/></path><circle class="growth-chart-dot" cx="0" cy="84" r="2.4"><animate attributeName="cx" dur="5.8s" repeatCount="indefinite" values="0;8;16;24;32;40;48;56;64;72;80;88;100;0"/><animate attributeName="cy" dur="5.8s" repeatCount="indefinite" values="84;74;78;61;67;52;58;45;51;37;43;27;20;84"/><animate attributeName="opacity" dur="5.8s" repeatCount="indefinite" values="1;1;1;1;1;1;1;1;1;1;1;1;0;0"/></circle>';
  chart.style.setProperty('--chart-delay', `${index * -0.8}s`);
  heading.prepend(chart);
});

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}));

const helpAiPanel = document.querySelector('#help-ai-panel');
const helpAiInput = document.querySelector('#help-ai-input');
const helpAiMessages = document.querySelector('#help-ai-messages');
document.querySelector('#help-ai-toggle').addEventListener('click', () => {
  helpAiPanel.hidden = !helpAiPanel.hidden;
  if (!helpAiPanel.hidden) helpAiInput.focus();
});
document.querySelector('#help-ai-close').addEventListener('click', () => {
  helpAiPanel.hidden = true;
});
function addHelpAiMessage(english, bulgarian, className) {
  const message = document.createElement('div');
  message.className = `help-ai-message ${className}`;
  const englishLine = document.createElement('span');
  englishLine.textContent = english;
  const bulgarianLine = document.createElement('span');
  bulgarianLine.className = 'bg-translation';
  bulgarianLine.textContent = `(${bulgarian})`;
  message.append(englishLine, bulgarianLine);
  helpAiMessages.append(message);
  helpAiMessages.scrollTop = helpAiMessages.scrollHeight;
}
function getHelpAiReply(question) {
  const text = question.toLowerCase();
  if (text.includes('price') || text.includes('cost') || text.includes('цена') || text.includes('колко')) return ['Starting prices: gaming logos €4.99, thumbnails €4.99, stream/server art €7.99, video editing €9.99, and one custom design €9.99. AI image creation is coming soon. Card payment is not available yet.', 'Начални цени: гейминг лого €4,99, миниатюра €4,99, стрийм/сървър арт €7,99, видео монтаж €9,99 и един персонален дизайн €9,99. AI генерирането предстои. Плащането с карта още не е достъпно.'];
  if (text.includes('logo') || text.includes('thumbnail') || text.includes('thumb') || text.includes('stream') || text.includes('video') || text.includes('дизайн') || text.includes('лого')) return ['Choose a service card to see examples, or open Create Your Own to select one design type and describe your idea.', 'Избери карта с услуга, за да видиш примери, или отвори Create Your Own, избери вид дизайн и опиши идеята си.'];
  if (text.includes('image') || text.includes('picture') || text.includes('photo') || text.includes('снимка')) return ['For Create Your Own or AI NEXT LEVEL, you can choose reference pictures from your folder. They stay in this browser and are not uploaded.', 'При Create Your Own или AI NEXT LEVEL можеш да избереш примерни снимки от папката си. Те остават в браузъра и не се качват никъде.'];
  if (text.includes('pc') || text.includes('computer') || text.includes('компют') || text.includes('конфигурац')) return ['Open PC Config AI in the main menu, enter your budget in euros, and choose what you will use the PC for. It gives sample parts, not live prices.', 'Отвори PC Config AI от главното меню, въведи бюджет в евро и избери за какво ще използваш компютъра. Ще видиш примерни части, не актуални цени.'];
  if (text.includes('ai') || text.includes('generate') || text.includes('изкуствен')) return ['AI NEXT LEVEL currently prepares a design request preview. A live AI image generator is not connected yet.', 'AI NEXT LEVEL засега подготвя преглед на заявката за дизайн. Истински AI генератор на изображения още не е свързан.'];
  if (text.includes('order') || text.includes('buy') || text.includes('pay') || text.includes('поръч') || text.includes('плащ')) return ['The inquiry form currently shows a preview only. It does not send an order or accept payment yet.', 'Формата за запитване засега показва само преглед. Все още не изпраща поръчка и не приема плащане.'];
  return ['You can ask me about the design services, starting prices, adding reference images, or the AI NEXT LEVEL option.', 'Можеш да попиташ за услугите за дизайн, началните цени, добавянето на примерни снимки или опцията AI NEXT LEVEL.'];
}
document.querySelector('#help-ai-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const question = helpAiInput.value.trim();
  if (!question) return;
  addHelpAiMessage(question, question, 'user-message');
  const [reply, replyBg] = getHelpAiReply(question);
  addHelpAiMessage(reply, replyBg, 'assistant-message');
  helpAiInput.value = '';
  helpAiInput.focus();
});

document.querySelector('#pc-config-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const budget = Number(formData.get('budget'));
  const use = String(formData.get('use'));
  const result = document.querySelector('#pc-config-result');
  if (!Number.isFinite(budget) || budget < 300 || budget > 3000) {
    result.replaceChildren();
    const error = document.createElement('p');
    error.textContent = 'Enter a budget from €300 to €3,000. (Въведи бюджет от €300 до €3 000.)';
    result.append(error);
    return;
  }

  const parts = [];
  let title = `€${budget.toLocaleString('en')} sample gaming build`;
  let tier = '';
  let note = 'This is a sample parts direction, not a live-priced cart. Check local prices, condition, compatibility, and warranty before buying.';
  let noteBg = 'Това е примерна посока за частите, не кошница с актуални цени. Преди покупка провери местните цени, състоянието, съвместимостта и гаранцията.';
  const addPart = (en, spec, bgLabel, bgSpec) => parts.push([en, spec, bgLabel, bgSpec]);
  if (budget < 400) {
    tier = 'BUDGET / USED ONLY';
    title = `€${budget.toLocaleString('en')} used starter gaming PC`;
    addPart('CPU', 'Used AMD Ryzen 5 4500 or Intel Core i5 8th-gen class.', 'Процесор', 'Употребяван AMD Ryzen 5 4500 или клас Intel Core i5 от 8-мо поколение.');
    addPart('Graphics card', 'Used GeForce GTX 1650 4 GB; check card condition and power connector.', 'Видеокарта', 'Употребявана GeForce GTX 1650 4 GB; провери състоянието и захранващия конектор.');
    addPart('Motherboard', 'AM4 A520/A320 for Ryzen, or a matching board if choosing an office-PC bundle.', 'Дънна платка', 'AM4 A520/A320 за Ryzen или съвместима платка, ако избереш готов офис компютър.');
    addPart('Memory + storage', '16 GB DDR4 and a 480–512 GB SSD; used parts may vary.', 'Памет + диск', '16 GB DDR4 и 480–512 GB SSD; употребяваните части може да са различни.');
    addPart('Power + case', 'Use the PSU already in a tested bundle only if it has the right wattage, connectors, and space for the GPU.', 'Захранване + кутия', 'Използвай захранването от проверен комплект само ако има достатъчна мощност, правилните конектори и място за видеокартата.');
    note = 'At this budget, look for a tested used PC; a new gaming tower for €300 is not realistic. Ask an adult to inspect it with you.';
    noteBg = 'При този бюджет търси проверен употребяван компютър; нов геймърски компютър за €300 не е реалистичен. Помоли възрастен да го провери с теб.';
  } else if (budget < 600) {
    tier = 'ENTRY / VALUE BUILD';
    title = `€${budget.toLocaleString('en')} entry gaming PC`;
    addPart('CPU', 'AMD Ryzen 5 4500, 6 cores / 12 threads.', 'Процесор', 'AMD Ryzen 5 4500, 6 ядра / 12 нишки.');
    addPart('Graphics card', 'Used Radeon RX 6600 8 GB or GeForce GTX 1650, depending on local deals.', 'Видеокарта', 'Употребявана Radeon RX 6600 8 GB или GeForce GTX 1650 според местните оферти.');
    addPart('Motherboard', 'AM4 A520 or B550 mATX; check BIOS compatibility.', 'Дънна платка', 'AM4 A520 или B550 mATX; провери съвместимостта на BIOS.');
    addPart('Memory + storage', '16 GB DDR4 dual-channel and 500 GB NVMe SSD.', 'Памет + диск', '16 GB DDR4 в двуканален режим и 500 GB NVMe SSD.');
    addPart('Power + case', 'Quality 550 W PSU and an airflow case; confirm the GPU fits.', 'Захранване + кутия', 'Качествено 550 W захранване и кутия с добър въздушен поток; провери дали видеокартата се побира.');
    note = 'This tier usually depends on used parts or discounts. Check the GPU, PSU, and warranty before paying.';
    noteBg = 'Този клас обикновено разчита на употребявани части или намаления. Преди плащане провери видеокартата, захранването и гаранцията.';
  } else if (budget < 900) {
    tier = '1080P GAMING';
    title = `€${budget.toLocaleString('en')} 1080p gaming PC`;
    addPart('CPU', 'AMD Ryzen 5 5600, 6 cores / 12 threads.', 'Процесор', 'AMD Ryzen 5 5600, 6 ядра / 12 нишки.');
    addPart('Graphics card', 'AMD Radeon RX 7600 8 GB; compare with RX 6600 if it is much cheaper.', 'Видеокарта', 'AMD Radeon RX 7600 8 GB; сравни с RX 6600, ако е значително по-евтина.');
    addPart('Motherboard', 'AM4 B550 mATX board.', 'Дънна платка', 'AM4 B550 mATX.');
    addPart('Memory', use === 'gaming' ? '16 GB (2×8 GB) DDR4-3200; move to 32 GB if the budget allows.' : '32 GB (2×16 GB) DDR4-3200 for streaming or editing.', 'Памет', use === 'gaming' ? '16 GB (2×8 GB) DDR4-3200; избери 32 GB, ако бюджетът позволява.' : '32 GB (2×16 GB) DDR4-3200 за стрийм или монтаж.');
    addPart('Storage', '1 TB NVMe SSD.', 'Диск', '1 TB NVMe SSD.');
    addPart('Power + case', '650 W 80+ Bronze PSU and a ventilated mATX case.', 'Захранване + кутия', '650 W 80+ Bronze захранване и проветрива mATX кутия.');
  } else if (budget < 1300) {
    tier = 'AM5 / MODERN MID-RANGE';
    title = `€${budget.toLocaleString('en')} modern gaming PC`;
    addPart('CPU', 'AMD Ryzen 5 7500F, 6 cores / 12 threads (AM5).', 'Процесор', 'AMD Ryzen 5 7500F, 6 ядра / 12 нишки (AM5).');
    addPart('Graphics card', 'AMD Radeon RX 9060 XT 16 GB class; select a card that fits the remaining budget.', 'Видеокарта', 'Клас AMD Radeon RX 9060 XT 16 GB; избери модел, който влиза в оставащия бюджет.');
    addPart('Motherboard', 'B650 mATX board; check BIOS and case fit.', 'Дънна платка', 'B650 mATX; провери BIOS и размера на кутията.');
    addPart('Memory', '32 GB (2×16 GB) DDR5-6000.', 'Памет', '32 GB (2×16 GB) DDR5-6000.');
    addPart('Storage', '1 TB PCIe 4.0 NVMe SSD.', 'Диск', '1 TB PCIe 4.0 NVMe SSD.');
    addPart('Power + case', 'Quality 750 W PSU and airflow case.', 'Захранване + кутия', 'Качествено 750 W захранване и кутия с добър въздушен поток.');
  } else if (budget < 2000) {
    tier = '1440P PERFORMANCE';
    title = `€${budget.toLocaleString('en')} 1440p performance PC`;
    addPart('CPU', 'AMD Ryzen 5 9600X (AM5).', 'Процесор', 'AMD Ryzen 5 9600X (AM5).');
    addPart('Graphics card', use === 'editing' ? 'NVIDIA GeForce RTX 5070 class for supported creator features; compare current prices.' : 'AMD Radeon RX 9070 16 GB class; check current price and stock.', 'Видеокарта', use === 'editing' ? 'Клас NVIDIA GeForce RTX 5070 за съвместими творчески функции; сравни текущите цени.' : 'Клас AMD Radeon RX 9070 16 GB; провери актуалната цена и наличността.');
    addPart('Motherboard', 'B650 ATX/mATX with the ports and Wi-Fi you need.', 'Дънна платка', 'B650 ATX/mATX с нужните портове и Wi-Fi.');
    addPart('Memory', use === 'editing' ? '64 GB (2×32 GB) DDR5-6000 if editing projects are large; otherwise 32 GB.' : '32 GB (2×16 GB) DDR5-6000.', 'Памет', use === 'editing' ? '64 GB (2×32 GB) DDR5-6000 за големи монтажни проекти; иначе 32 GB.' : '32 GB (2×16 GB) DDR5-6000.');
    addPart('Storage', '1–2 TB PCIe 4.0 NVMe SSD.', 'Диск', '1–2 TB PCIe 4.0 NVMe SSD.');
    addPart('Power + case', '750 W Gold PSU and a roomy airflow case.', 'Захранване + кутия', '750 W Gold захранване и просторна кутия с добър въздушен поток.');
  } else if (budget < 2500) {
    tier = 'HIGH-END / 1440P';
    title = `€${budget.toLocaleString('en')} high-end gaming PC`;
    addPart('CPU', 'AMD Ryzen 5 7500F (AM5), chosen to leave more budget for the GPU.', 'Процесор', 'AMD Ryzen 5 7500F (AM5), за да остане повече бюджет за видеокартата.');
    addPart('Graphics card', use === 'editing' ? 'NVIDIA GeForce RTX 5070 Ti 16 GB class for supported editing/streaming features.' : 'AMD Radeon RX 9070 XT 16 GB class for high-detail 1440p gaming.', 'Видеокарта', use === 'editing' ? 'Клас NVIDIA GeForce RTX 5070 Ti 16 GB за съвместими функции за монтаж/стрийм.' : 'Клас AMD Radeon RX 9070 XT 16 GB за детайлни игри на 1440p.');
    addPart('Motherboard', 'B650 mATX/ATX with BIOS Flashback.', 'Дънна платка', 'B650 mATX/ATX с BIOS Flashback.');
    addPart('Memory', '32 GB (2×16 GB) DDR5-6000.', 'Памет', '32 GB (2×16 GB) DDR5-6000.');
    addPart('Storage', '1–2 TB PCIe 4.0 NVMe SSD.', 'Диск', '1–2 TB PCIe 4.0 NVMe SSD.');
    addPart('Power + case', '750 W ATX 3.1 PSU and mesh-front case; check GPU length and connectors.', 'Захранване + кутия', '750 W ATX 3.1 и кутия с мрежеста предна част; провери дължината и конекторите на видеокартата.');
  } else {
    tier = 'ENTHUSIAST / 4K-READY';
    title = `€${budget.toLocaleString('en')} enthusiast gaming PC`;
    addPart('CPU', 'AMD Ryzen 7 9800X3D class for high-end gaming; compare a Ryzen 7 7800X3D deal if needed.', 'Процесор', 'Клас AMD Ryzen 7 9800X3D за мощен гейминг; сравни с оферта за Ryzen 7 7800X3D.');
    addPart('Graphics card', 'NVIDIA GeForce RTX 5080 16 GB class; exact model depends on live local pricing.', 'Видеокарта', 'Клас NVIDIA GeForce RTX 5080 16 GB; точният модел зависи от актуалните местни цени.');
    addPart('Motherboard', 'B850 ATX board with the ports, Wi-Fi, and BIOS features you need.', 'Дънна платка', 'B850 ATX с нужните портове, Wi-Fi и BIOS функции.');
    addPart('Memory', use === 'editing' ? '64 GB (2×32 GB) DDR5-6000 for large editing workloads.' : '32 GB (2×16 GB) DDR5-6000; 64 GB is an optional upgrade.', 'Памет', use === 'editing' ? '64 GB (2×32 GB) DDR5-6000 за големи монтажни проекти.' : '32 GB (2×16 GB) DDR5-6000; 64 GB е възможно надграждане.');
    addPart('Storage', '2 TB PCIe 4.0 NVMe SSD.', 'Диск', '2 TB PCIe 4.0 NVMe SSD.');
    addPart('Power + case', '850 W Gold ATX 3.1 PSU, high-airflow case, and a strong CPU cooler.', 'Захранване + кутия', '850 W Gold ATX 3.1, кутия с добър въздушен поток и качествен охладител за процесора.');
  }
  if (use === 'gaming-stream' || use === 'editing') title = `€${budget.toLocaleString('en')} gaming + ${use === 'editing' ? 'editing' : 'streaming'} sample build`;
  result.replaceChildren();
  const kicker = document.createElement('div'); kicker.className = 'eyebrow'; kicker.textContent = `PC CONFIG AI / SAMPLE · ${tier}`;
  const heading = document.createElement('h3'); heading.textContent = title;
  const intro = document.createElement('p'); intro.textContent = 'Suggested parts (tower only; monitor and accessories not included): (Примерни части само за компютъра; мониторът и аксесоарите не са включени.)';
  const list = document.createElement('ul');
  parts.forEach(([label, english, labelBg, bulgarian]) => {
    const row = document.createElement('li');
    const strong = document.createElement('strong'); strong.textContent = `${label} / ${labelBg}: `;
    row.append(strong, document.createTextNode(`${english} (${bulgarian})`)); list.append(row);
  });
  const warning = document.createElement('p'); warning.className = 'pc-config-warning'; warning.textContent = `${note} (${noteBg})`;
  const sources = document.createElement('p'); sources.className = 'pc-config-sources'; sources.append('Reference guides: ');
  const sourceA = document.createElement('a'); sourceA.href = 'https://www.elitegear.io/builds/gaming-pc-300-euro/'; sourceA.target = '_blank'; sourceA.rel = 'noopener'; sourceA.textContent = '€300 used-build guide';
  const sourceB = document.createElement('a'); sourceB.href = 'https://www.gaminghardwareguide.de/gaming-pc-2000-euro/'; sourceB.target = '_blank'; sourceB.rel = 'noopener'; sourceB.textContent = '€2,000 parts list';
  const sourceC = document.createElement('a'); sourceC.href = 'https://www.computerbase.de/artikel/grafikkarten/rangliste.2487/'; sourceC.target = '_blank'; sourceC.rel = 'noopener'; sourceC.textContent = 'GPU price history';
  sources.append(sourceA, document.createTextNode(' · '), sourceB, document.createTextNode(' · '), sourceC);
  result.append(kicker, heading, intro, list, warning, sources);
});

const galleryContent = {
  logos: {
    title: 'GAME MARKS & CREATOR LOGO', intro: 'Four official game marks shown only as references, plus one original creator-logo concept for Minecraft channels.', introBg: 'Четири официални лога са показани само като ориентир, плюс едно оригинално лого за Minecraft канал.', label: 'GAME MARK / ORIGINAL CONCEPT',
    items: [
      ['fortnite', 'FORTNITE', 'Fortnite', 'OFFICIAL GAME LOGO'], ['cs2', 'CS2', 'Counter-Strike 2', 'OFFICIAL GAME LOGO'],
      ['valorant', 'VALORANT', 'VALORANT', 'OFFICIAL GAME LOGO'], ['roblox', 'ROBLOX', 'ROBLOX', 'OFFICIAL GAME LOGO'],
      ['minecraft', 'MINECRAFT', 'CUBE RAID', 'ORIGINAL CREATOR LOGO']
    ]
  },
  thumbnails: {
    title: 'YOUTUBE THUMBNAILS', intro: 'Four game-inspired examples, plus a real Minecraft End City screenshot with an original title treatment.', introBg: 'Четири идеи за игри плюс истинска снимка от End City в Minecraft с оригинално заглавие.', label: 'YOUTUBE / THUMBNAIL',
    items: [
      ['fortnite', 'FORTNITE', 'INFINITE ROYAL', 'NEW SEASON'], ['cs2', 'CS2', '1V4 CLUTCH', 'NO WAY!'],
      ['valorant', 'VALORANT', 'ACE!', 'LAST ROUND'], ['roblox', 'ROBLOX', 'I BUILT THIS', 'SECRET BASE'],
      ['minecraft', 'MINECRAFT', 'END CITY', 'I FOUND THIS!']
    ]
  },
  stream: {
    title: 'STREAM & SERVER ART', intro: 'Four distinct stream designs, plus a Minecraft server banner using a real Jungle screenshot.', introBg: 'Четири различни дизайна за стрийм плюс банер за Minecraft сървър с истинска снимка от джунглата.', label: 'STREAM / COMMUNITY',
    items: [
      ['fortnite', 'FORTNITE', 'STORM ZONE', 'STREAM STARTING'], ['cs2', 'CS2', 'CLUTCH UNIT', 'MATCH LIVE'],
      ['valorant', 'VALORANT', 'NOVA STRIKE', 'QUEUE UP'], ['roblox', 'ROBLOX', 'BLOCKFORGE', 'JOIN THE SERVER'],
      ['minecraft', 'MINECRAFT', 'GREENHAVEN', 'SERVER LIVE']
    ]
  },
  video: {
    title: 'GAMEPLAY EDIT SAMPLES', intro: 'These are raw gameplay clips, not finished edits, so the final videos will look different. The Minecraft clip is unedited reference footage by Xbox México; the Fortnite clips show Viktor’s gameplay.', introBg: 'Това са необработени игрови клипове, а не готови монтажи, затова финалните видеа ще изглеждат различно. Minecraft клипът е референтен и не е монтиран; клиповете от Fortnite показват геймплей на Viktor.', label: 'VIDEO / GAMEPLAY HIGHLIGHTS',
    items: [
      ['fortnite', 'FORTNITE', 'INFINITE ROYAL', 'FIRST 20 SECONDS', 'infinite-royal-first-20-seconds.mp4'],
      ['fortnite', 'FORTNITE', 'ELIMINATION HIGHLIGHT', '12-SECOND CUT', 'fortnite-highlight-12s.mp4'],
      ['fortnite', 'FORTNITE', 'GAMEPLAY HIGHLIGHT', '15-SECOND CUT', 'fortnite-highlight-15s.mp4'],
      ['fortnite', 'FORTNITE', 'GAMEPLAY HIGHLIGHT', '19-SECOND CUT', 'fortnite-highlight-19s.mp4'],
      ['minecraft', 'MINECRAFT', 'SURVIVAL RUN', 'REFERENCE CLIP · 9 SEC', 'https://commons.wikimedia.org/wiki/Special:FilePath/Minecraft_Gameplay.webm']
    ]
  }
};

const gameLogoFiles = {
  fortnite: 'Fortnite_BR_2022_Logo.svg',
  cs2: 'Counter-Strike_2_logo.svg',
  valorant: 'Valorant_logo.svg',
  roblox: 'Roblox_Logo_2022.svg'
};
const gameLogoUrl = (game) => `https://commons.wikimedia.org/wiki/Special:FilePath/${gameLogoFiles[game]}`;
const gameArtFiles = {
  fortnite: 'https://cms-assets.unrealengine.com/cm6l5gfpm05kr07my04cqgy2x/resize%3Dwidth%3A1024/quality%3Dvalue%3A80/output%3Dformat%3Awebp/cmx0uvp6mnmid07n2dtynrj5i',
  cs2: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/extras/87184cdf8045cdc8b7a83be42802e634.avif?t=1793054556',
  valorant: 'https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/fullportrait.png',
  roblox: 'https://prod.docsiteassets.roblox.com/assets/avatar/AvatarSample.png',
  minecraft: 'https://commons.wikimedia.org/wiki/Special:FilePath/Minecraft_-_Jungle.jpg?width=1280'
};
const thumbnailArtFiles = {
  minecraft: 'https://commons.wikimedia.org/wiki/Special:FilePath/Minecraft_-_End_city.jpg?width=1280'
};

const gallery = document.querySelector('#service-gallery');
const galleryTitle = document.querySelector('#gallery-title');
const galleryIntro = document.querySelector('#gallery-intro');
const galleryKicker = document.querySelector('#gallery-kicker');
const galleryCards = document.querySelector('#gallery-cards');

function setBilingualText(element, englishText, bulgarianText) {
  const english = document.createElement('span');
  english.textContent = englishText;
  const bulgarian = document.createElement('span');
  bulgarian.className = 'bg-translation';
  bulgarian.textContent = `(${bulgarianText})`;
  element.replaceChildren(english, bulgarian);
}

function setBilingualHtml(element, englishHtml, bulgarianText) {
  const english = document.createElement('span');
  english.innerHTML = englishHtml;
  const bulgarian = document.createElement('span');
  bulgarian.className = 'bg-translation';
  bulgarian.textContent = `(${bulgarianText})`;
  element.replaceChildren(english, bulgarian);
}

function showGallery(category) {
  const content = galleryContent[category];
  if (!content) return;
  galleryTitle.textContent = content.title;
  setBilingualText(galleryIntro, content.intro, content.introBg);
  galleryKicker.textContent = `${content.label} / ${String(content.items.length).padStart(2, '0')}`;
  galleryCards.classList.toggle('video-gallery-cards', category === 'video');
  gallery.classList.toggle('minecraft-gallery', content.items.some((item) => item[0] === 'minecraft'));
  galleryCards.replaceChildren();
  content.items.forEach(([game, gameName, headline, subline, mediaFile], index) => {
    const card = document.createElement('article');
    card.className = `gallery-card game-${game} service-${category}`;
    const visual = category === 'logos'
      ? game === 'minecraft'
        ? '<div class="gallery-visual logo-visual minecraft-logo-visual"><div class="minecraft-logo-lockup"><span class="minecraft-cube-icon" aria-hidden="true"><i></i></span><strong>CUBE<br>RAID</strong></div><small>ORIGINAL CREATOR LOGO</small></div>'
        : '<div class="gallery-visual logo-visual"><img class="game-logo-feature" src="' + gameLogoUrl(game) + '" alt="' + gameName + ' official logo" loading="lazy" referrerpolicy="no-referrer"><small>' + subline + '</small></div>'
      : category === 'thumbnails'
        ? '<div class="gallery-visual thumbnail-visual">' + (game === 'minecraft' ? '<img class="thumbnail-art-image" src="' + thumbnailArtFiles[game] + '" alt="Minecraft End City gameplay screenshot" loading="lazy" referrerpolicy="no-referrer">' : '') + '<strong>' + headline + '</strong><span>' + subline + '</span><i class="visual-spark">✦</i></div>'
        : category === 'stream'
          ? '<div class="gallery-visual stream-visual"><img class="stream-art-image" src="' + gameArtFiles[game] + '" alt="' + gameName + ' game artwork" loading="lazy" referrerpolicy="no-referrer"><div class="stream-window"><span class="live-dot">● LIVE</span><b>' + headline + '</b><small>' + subline + '</small></div><div class="stream-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>'
        : '<div class="gameplay-preview"><video muted autoplay loop playsinline controls preload="metadata" aria-label="' + gameName + ' gameplay: ' + headline + '"><source src="' + mediaFile + '" type="' + (mediaFile.toLowerCase().endsWith('.webm') ? 'video/webm' : 'video/mp4') + '"></video></div>';    card.innerHTML = `<div class="gallery-card-top"><span>${gameName}</span><span>0${index + 1} / ${String(content.items.length).padStart(2, '0')}</span></div>${visual}<p class="gallery-card-caption">${headline}<span>${category === 'logos' ? 'IDENTITY CONCEPT' : category === 'thumbnails' ? 'THUMBNAIL CONCEPT' : category === 'stream' ? 'STREAM PACKAGE' : subline}</span></p>`;
    if (category !== 'video' && category !== 'logos' && game !== 'minecraft') {
      const gameLogo = document.createElement('img');
      gameLogo.className = 'game-logo-stamp';
      gameLogo.src = gameLogoUrl(game);
      gameLogo.alt = `${gameName} original logo`;
      gameLogo.loading = 'lazy';
      card.querySelector('.gallery-visual').append(gameLogo);
    }
    const motionToggle = card.querySelector('.motion-toggle');
    if (motionToggle) {
      card.querySelector('.video-visual').classList.add('is-playing');
      motionToggle.setAttribute('aria-pressed', 'true');
      motionToggle.textContent = 'Ⅱ PAUSE PREVIEW';
      motionToggle.addEventListener('click', () => {
        const playing = card.querySelector('.video-visual').classList.toggle('is-playing');
        motionToggle.setAttribute('aria-pressed', String(playing));
        motionToggle.textContent = playing ? 'Ⅱ PAUSE PREVIEW' : '▶ PLAY PREVIEW';
      });
    }
    galleryCards.append(card);
  });
  const disclaimer = document.querySelector('.gallery-disclaimer');
  if (category === 'logos') {
    setBilingualHtml(disclaimer, 'Official game marks shown as identification references, not as VYREXEL designs. Sources: <a href="https://commons.wikimedia.org/wiki/File:Fortnite_BR_2022_Logo.svg" target="_blank" rel="noopener">Fortnite</a> · <a href="https://commons.wikimedia.org/wiki/File:Counter-Strike_2_logo.svg" target="_blank" rel="noopener">CS2</a> · <a href="https://commons.wikimedia.org/wiki/File:Valorant_logo.svg" target="_blank" rel="noopener">VALORANT</a> · <a href="https://commons.wikimedia.org/wiki/File:Roblox_Logo_2022.svg" target="_blank" rel="noopener">Roblox</a>.', 'Официалните лога са показани само за разпознаване, не като дизайни на VYREXEL.');
  } else if (category === 'stream') {
    setBilingualHtml(disclaimer, 'Game artwork references: <a href="https://www.fortnite.com/?category=Screenshots&amp;lang=en-US" target="_blank" rel="noopener">Fortnite / Epic</a> · <a href="https://store.steampowered.com/app/730/CounterStrike_2/" target="_blank" rel="noopener">CS2 / Steam</a> · <a href="https://playvalorant.com/en-us/media/" target="_blank" rel="noopener">VALORANT / Riot media</a> · <a href="https://create.roblox.com/docs/avatar" target="_blank" rel="noopener">Roblox avatar reference</a>. Layouts are sample concepts, not commissioned client work.', 'Изображенията от игрите са визуални референции. Оформленията са примерни концепции, не са поръчка от клиент.');
  } else {
    setBilingualText(disclaimer,
      category === 'video' ? 'These are raw gameplay clips, not finished edits; a finished edit will look different. No payment or order is made through this page.' : 'Original unofficial concepts for the portfolio. These are sample designs, not commissioned client work.',
      category === 'video' ? 'Това са необработени игрови клипове, а не готов монтаж; готовият монтаж ще изглежда различно. През тази страница не се плаща и не се прави поръчка.' : 'Оригинални неофициални концепции за портфолиото. Това са примерни дизайни, не са поръчки от клиенти.');
  }
  const hasMinecraft = content.items.some((item) => item[0] === 'minecraft');
  gallery.classList.toggle('minecraft-gallery', hasMinecraft);
  if (hasMinecraft) {
    if (category === 'logos') {
      setBilingualHtml(disclaimer,
        'Existing game marks are references: <a href="https://commons.wikimedia.org/wiki/File:Fortnite_BR_2022_Logo.svg" target="_blank" rel="noopener">Fortnite</a> · <a href="https://commons.wikimedia.org/wiki/File:Counter-Strike_2_logo.svg" target="_blank" rel="noopener">CS2</a> · <a href="https://commons.wikimedia.org/wiki/File:Valorant_logo.svg" target="_blank" rel="noopener">VALORANT</a> · <a href="https://commons.wikimedia.org/wiki/File:Roblox_Logo_2022.svg" target="_blank" rel="noopener">Roblox</a>. CUBE RAID is an original VYREXEL logo concept, not the Minecraft logo. NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.',
        'Другите игрови лога са само референции. CUBE RAID е оригинално лого на VYREXEL, а не логото на Minecraft. Това не е официален продукт или услуга на Minecraft; не е одобрено от Mojang или Microsoft и няма връзка с тях.');
    } else if (category === 'thumbnails') {
      setBilingualHtml(disclaimer,
        'Background screenshot: <a href="https://commons.wikimedia.org/wiki/File:Minecraft_-_End_city.jpg" target="_blank" rel="noopener">End City by Xbox México, via Wikimedia Commons</a>, under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>. Original crop, title, and layout by VYREXEL. NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.',
        'Фонова снимка: End City от Xbox México чрез Wikimedia Commons, лиценз CC BY 3.0. VYREXEL добави собствено изрязване, заглавие и оформление. Неофициална концепция без одобрение или връзка с Mojang или Microsoft.');
    } else if (category === 'stream') {
      setBilingualHtml(disclaimer,
        'Background screenshot: <a href="https://commons.wikimedia.org/wiki/File:Minecraft_-_Jungle.jpg" target="_blank" rel="noopener">Jungle by Xbox México, via Wikimedia Commons</a>, under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>. Original server-banner layout by VYREXEL. NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.',
        'Фонова снимка: Jungle от Xbox México чрез Wikimedia Commons, лиценз CC BY 3.0. Оформлението на банера е оригинално. Неофициална концепция без одобрение или връзка с Mojang или Microsoft.');
    } else if (category === 'video') {
      setBilingualHtml(disclaimer,
        'Reference clip: <a href="https://commons.wikimedia.org/wiki/File:Minecraft_Gameplay.webm" target="_blank" rel="noopener">Minecraft Gameplay by Xbox México, via Wikimedia Commons</a>, under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>. It is unedited reference footage, not Viktor’s gameplay or a VYREXEL edit. NOT AN OFFICIAL MINECRAFT PRODUCT OR SERVICE. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.',
        'Референтен клип: Minecraft Gameplay от Xbox México чрез Wikimedia Commons, лиценз CC BY 3.0. Клипът не е монтиран и не е игра на Viktor или монтаж на VYREXEL. Това не е официален продукт или услуга на Minecraft и няма връзка с Mojang или Microsoft.');
    }
  }
  gallery.hidden = false;
  gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('[data-gallery]').forEach((button) => {
  button.addEventListener('click', () => showGallery(button.dataset.gallery));
});
const serviceSelect = document.querySelector('[name="service"]');
const customTypeLabel = document.querySelector('.custom-choice');
const customTypeSelect = document.querySelector('[name="customType"]');
const customImageLabel = document.querySelector('.custom-image-choice');
const customImageInput = document.querySelector('[name="referenceImages"]');
const imagePreviewList = document.querySelector('.file-preview-list');
const aiDemoNote = document.querySelector('.ai-demo-note');
let imagePreviewUrls = [];
function updateCustomChoice() {
  const isCustom = serviceSelect.value === 'Create Your Own';
  const isCustomOrAi = isCustom || serviceSelect.value === 'AI NEXT LEVEL';
  customTypeLabel.hidden = !isCustomOrAi;
  customTypeSelect.disabled = !isCustomOrAi;
  customTypeSelect.required = isCustomOrAi;
  customImageLabel.hidden = !isCustomOrAi;
  customImageInput.disabled = !isCustomOrAi;
  aiDemoNote.hidden = serviceSelect.value !== 'AI NEXT LEVEL';
  if (!isCustomOrAi) {
    customTypeSelect.value = '';
    customImageInput.value = '';
    imagePreviewUrls.forEach((url) => URL.revokeObjectURL(url));
    imagePreviewUrls = [];
    imagePreviewList.replaceChildren();
  }
}
serviceSelect.addEventListener('change', updateCustomChoice);
customImageInput.addEventListener('change', () => {
  imagePreviewUrls.forEach((url) => URL.revokeObjectURL(url));
  imagePreviewUrls = [];
  imagePreviewList.replaceChildren();
  Array.from(customImageInput.files || []).forEach((file) => {
    const item = document.createElement('span');
    item.className = 'file-preview-item';
    if (file.type.startsWith('image/')) {
      const image = document.createElement('img');
      image.src = URL.createObjectURL(file);
      image.alt = `Preview of ${file.name}`;
      imagePreviewUrls.push(image.src);
      item.append(image);
    }
    const filename = document.createElement('span');
    filename.textContent = file.name;
    item.append(filename);
    imagePreviewList.append(item);
  });
});
document.querySelector('[data-create-own]').addEventListener('click', () => {
  serviceSelect.value = 'Create Your Own';
  updateCustomChoice();
  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
  customTypeSelect.focus({ preventScroll: true });
});
document.querySelector('[data-ai-next-level]').addEventListener('click', () => {
  document.querySelector('#ai-generator').scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelector('#ai-image-prompt').focus({ preventScroll: true });
});
document.querySelector('.gallery-close').addEventListener('click', () => {
  gallery.hidden = true;
});

const aiImageForm = document.querySelector('#ai-image-form');
const aiGenerateButton = document.querySelector('#ai-generate-button');
const aiGeneratorStatus = document.querySelector('#ai-generator-status');
const aiGeneratedImage = document.querySelector('#ai-generated-image');
const aiDownloadImage = document.querySelector('#ai-download-image');
const aiImageResult = document.querySelector('#ai-image-result');
aiImageForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const prompt = String(aiImageForm.elements.prompt.value || '').trim();
  const format = aiImageForm.elements.format.value;
  if (prompt.length < 8) {
    setBilingualText(aiGeneratorStatus, 'Add a few more details so the generator knows what to make.', 'Добави още няколко подробности, за да разбере генераторът какво да създаде.');
    return;
  }
  aiGenerateButton.disabled = true;
  aiImageResult.hidden = true;
  setBilingualText(aiGeneratorStatus, 'Creating your image… this can take a little while.', 'Създавам изображението… може да отнеме малко време.');
  try {
    const response = await fetch('/api/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, format })
    });
    const result = await response.json();
    if (!response.ok) {
      if (result.code === 'GENERATOR_NOT_CONFIGURED') throw new Error('SETUP_REQUIRED');
      if (result.code === 'RATE_LIMITED') throw new Error('RATE_LIMITED');
      if (result.code === 'PROVIDER_CREDITS') throw new Error('PROVIDER_CREDITS');
      throw new Error('GENERATION_FAILED');
    }
    const imageUrl = `data:${result.mimeType};base64,${result.image}`;
    aiGeneratedImage.src = imageUrl;
    aiDownloadImage.href = imageUrl;
    aiImageResult.hidden = false;
    setBilingualText(aiGeneratorStatus, 'Your image is ready. It is shown in this browser and has not been saved to the site.', 'Изображението е готово. Показва се в този браузър и не е запазено в сайта.');
  } catch (error) {
    const messages = {
      SETUP_REQUIRED: ['The secure image service is not configured yet. A parent or guardian needs to set up the server key.', 'Защитената услуга за изображения още не е настроена. Родител или настойник трябва да добави ключа на сървъра.'],
      PAID_GENERATION_OFF: ['No paid image requests are enabled. Nothing was sent and no charge was made.', 'Платеното генериране на изображения е изключено. Нищо не е изпратено и не е начислена такса.'],
      RATE_LIMITED: ['Please wait a few minutes before generating another image.', 'Изчакай няколко минути, преди да генерираш следващо изображение.'],
      PROVIDER_CREDITS: ['The image service needs account or credit setup. Ask the account owner to check it.', 'Услугата за изображения изисква настройка на акаунта или кредитите. Помоли собственика на акаунта да провери.'],
      SERVER_OFFLINE: ['The image server is not running. No image request was sent and no charge was made.', 'Сървърът за изображения не работи. Не е изпратена заявка и не е начислена такса.'],
      GENERATION_FAILED: ['The image could not be generated right now. No image was charged unless the provider confirms generation.', 'Изображението не можа да се генерира в момента. Няма такса, освен ако доставчикът не потвърди генерирането.']
    };
    const message = error instanceof TypeError ? messages.SERVER_OFFLINE : (messages[error.message] || messages.GENERATION_FAILED);
    setBilingualText(aiGeneratorStatus, message[0], message[1]);
  } finally {
    aiGenerateButton.disabled = false;
  }
});

const contactMethodSelect = document.querySelector('#contact-method');
const contactHandleInput = document.querySelector('#contact-handle');
const contactHandleTitle = document.querySelector('#contact-handle-title');
const contactHandleBg = document.querySelector('#contact-handle-bg');
const inquiryRecipient = 'vyrexelstudio@gmail.com';
const contactOptions = {
  '': { title: 'Contact detail (optional)', titleBg: 'Данни за контакт (по избор)', placeholder: 'Choose a contact method above', type: 'text', autocomplete: 'off' },
  discord: { title: 'Discord username', titleBg: 'Потребителско име в Discord', placeholder: 'Your Discord username', type: 'text', autocomplete: 'off' },
  instagram: { title: 'Instagram username', titleBg: 'Потребителско име в Instagram', placeholder: '@username', type: 'text', autocomplete: 'off' },
  email: { title: 'Email address', titleBg: 'Имейл адрес', placeholder: 'you@example.com', type: 'email', autocomplete: 'email' }
};
function updateContactField(clearValue = false) {
  const choice = contactOptions[contactMethodSelect.value] || contactOptions[''];
  contactHandleTitle.textContent = choice.title;
  contactHandleBg.textContent = `(${choice.titleBg})`;
  contactHandleInput.placeholder = choice.placeholder;
  contactHandleInput.type = choice.type;
  contactHandleInput.autocomplete = choice.autocomplete;
  contactHandleInput.required = Boolean(contactMethodSelect.value);
  if (clearValue) contactHandleInput.value = '';
}
contactMethodSelect.addEventListener('change', () => updateContactField(true));
updateContactField();

const inquiryForm = document.querySelector('#inquiry-form');

const preparePaymentButton = document.querySelector('#prepare-payment');
const paymentPanel = document.querySelector('#paypal-payment-step');
const paymentCheckbox = document.querySelector('#payment-sent');
const paymentSubmitButton = inquiryForm.querySelector('button[type="submit"]');
const quoteNote = document.querySelector('#paypal-quote-note');
const paymentEmail = 'viktor.conkov011@gmail.com';
const paypalPrices = { 'Gaming logo': 2.50, 'YouTube thumbnail': 2.50, 'Twitch / Discord graphics': 4.00, 'Video editing': 5.00, 'Create Your Own': 9.99 };
let preparedPayment = null;
function euro(amount) { return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(amount); }
function currentPrice() {
  const service = inquiryForm.elements.service.value;
  const base = paypalPrices[service];
  if (!Number.isFinite(base)) return null;
  const entered = String(inquiryForm.elements.voucher.value || '').trim().toUpperCase();
  if (!entered) return { base, due: base, voucher: '' };
  try {
    const claim = JSON.parse(localStorage.getItem('vyrexel-bonus-claim-v2') || 'null');
    const active = ['Gaming logo', 'YouTube thumbnail', 'Twitch / Discord graphics', 'Video editing'].includes(service) && claim && /^VXR60-[A-F0-9]{8}$/.test(claim.code) &&
      claim.code === entered && !claim.redeemedAt &&
      Number.isFinite(Date.parse(claim.claimedAt)) &&
      Date.now() - Date.parse(claim.claimedAt) < 24 * 60 * 60 * 1000;
    if (active) return { base, due: Math.round(base * 0.4 * 100) / 100, voucher: entered };
  } catch (error) {}
  return { base, due: base, voucher: '' };
}
function hidePaymentStep() {
  preparedPayment = null;
  paymentPanel.hidden = true;
  quoteNote.hidden = true;
  paymentCheckbox.checked = false;
  paymentSubmitButton.disabled = true;
}
preparePaymentButton.addEventListener('click', () => {
  const service = inquiryForm.elements.service.value;
  const customType = inquiryForm.elements.customType.value;
  const message = String(inquiryForm.elements.message.value || '').trim();
  const contactMethod = inquiryForm.elements.contactMethod.value;
  const contact = String(inquiryForm.elements.contact.value || '').trim();
  const errors = [];
  if (!service) errors.push('Choose a service / Избери услуга');
  if (['Create Your Own', 'AI NEXT LEVEL'].includes(service) && !customType) errors.push('Choose a design type / Избери вид дизайн');
  if (!message) errors.push('Describe your idea / Опиши идеята');
  if (contactMethod && !contact) errors.push('Enter your contact details / Въведи данни за контакт');
  if (contact && !contactMethod) errors.push('Choose a contact method / Избери начин за връзка');
  if (contactMethod === 'email' && contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) errors.push('Enter a valid email / Въведи валиден имейл');
  const result = document.querySelector('#form-result');
  if (errors.length) {
    setBilingualText(result, 'Please complete the order details first: ' + errors.map(x => x.split(' / ')[0]).join(', ') + '.', 'Първо попълни данните за поръчката: ' + errors.map(x => x.split(' / ')[1]).join(', ') + '.');
    result.classList.add('is-error');
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (service === 'Something else' || service === 'AI NEXT LEVEL') {
    hidePaymentStep();
    quoteNote.hidden = false;
    return;
  }
  const pricing = currentPrice();
  const voucherEntered = String(inquiryForm.elements.voucher.value || '').trim();
  if (voucherEntered && !pricing.voucher) {
    setBilingualText(result, 'That voucher is expired or invalid. Clear it or apply a valid code before continuing.', 'Този ваучер е изтекъл или невалиден. Изчисти го или приложи валиден код.');
    result.classList.add('is-error');
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (pricing.due < pricing.base && !pricing.voucher) {
    setBilingualText(result, 'Enter the active voucher and press Apply before continuing.', 'Въведи активния ваучер и натисни „Приложи“, преди да продължиш.');
    result.classList.add('is-error');
    return;
  }
  document.querySelector('#paypal-total').textContent = euro(pricing.due);
  document.querySelector('#paypal-original-total').textContent = euro(pricing.base);
  document.querySelector('#paypal-discount-line').hidden = !pricing.voucher;
  paymentPanel.hidden = false;
  quoteNote.hidden = true;
  paymentCheckbox.checked = false;
  paymentSubmitButton.disabled = true;
  preparedPayment = {
    service, customType, voucher: pricing.voucher, due: pricing.due,
    message, name: String(inquiryForm.elements.name.value || '').trim(),
    contactMethod, contact
  };
  result.textContent = '';
  result.classList.remove('is-error');
  paymentPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.querySelector('#copy-paypal-email').addEventListener('click', async (event) => {
  const result = document.querySelector('#form-result');
  try {
    await navigator.clipboard.writeText(paymentEmail);
    setBilingualText(result, 'PayPal email copied.', 'Имейлът за PayPal е копиран.');
  } catch (error) {
    setBilingualText(result, 'Copy this PayPal email: ' + paymentEmail, 'Копирай този PayPal имейл: ' + paymentEmail);
  }
  result.classList.remove('is-error');
});
paymentCheckbox.addEventListener('change', () => {
  paymentSubmitButton.disabled = !paymentCheckbox.checked || !preparedPayment;
});

inquiryForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const result = document.querySelector('#form-result');
  const submitButton = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  const service = String(data.get('service') || '').trim();
  const customType = String(data.get('customType') || '').trim();
  const contactMethod = String(data.get('contactMethod') || '').trim();
  const contact = String(data.get('contact') || '').trim();
  const message = String(data.get('message') || '').trim();
  const isCustomRequest = ['Create Your Own', 'AI NEXT LEVEL'].includes(service);
  const missing = [];
  if (!service) missing.push('Choose a service');
  if (isCustomRequest && !customType) missing.push('Choose one design type');
  if (!message) missing.push('Describe your idea');
  if (contactMethod && !contact) missing.push('Enter contact detail');
  if (contact && !contactMethod) missing.push('Choose a contact method');
  if (contactMethod === 'email' && contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) missing.push('Enter a valid email address');
  if (missing.length) {
    const translations = {'Choose a service':'Избери услуга','Choose one design type':'Избери вид дизайн','Describe your idea':'Опиши идеята си','Enter contact detail':'Въведи данните за контакт','Choose a contact method':'Избери начин за връзка','Enter a valid email address':'Въведи валиден имейл адрес'};
    const missingBg = missing.map((item) => translations[item] || item).join(' и ');
    setBilingualText(result, 'Please complete these fields: ' + missing.join(' and ') + '.', 'Попълни тези полета: ' + missingBg + '.');
    result.classList.add('is-error');
    const selectors = {'Choose a service':'[name="service"]','Choose one design type':'[name="customType"]','Describe your idea':'[name="message"]','Enter contact detail':'[name="contact"]','Choose a contact method':'#contact-method','Enter a valid email address':'[name="contact"]'};
    form.querySelector(selectors[missing[0]] || '[name="service"]').focus();
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (String(data.get('_honey') || '').trim()) return;
  const name = String(data.get('name') || '').trim();
  const voucherCode = String(data.get('voucher') || '').trim().toUpperCase();
  const referenceImageCount = isCustomRequest ? (customImageInput.files?.length || 0) : 0;
  const pricing = currentPrice();
  if (!preparedPayment || !paymentCheckbox.checked || !pricing || preparedPayment.service !== service || preparedPayment.voucher !== pricing.voucher || preparedPayment.due !== pricing.due || preparedPayment.message !== message || preparedPayment.customType !== customType || preparedPayment.contact !== contact || preparedPayment.contactMethod !== contactMethod) {
    hidePaymentStep();
    setBilingualText(result, 'Your order details changed. Review the PayPal amount again and confirm payment.', 'Данните се промениха. Провери сумата в PayPal отново и потвърди плащането.');
    result.classList.add('is-error');
    return;
  }
  const serviceLabel = isCustomRequest ? service + ' — ' + customType : service;
  const payload = new FormData();
  payload.append('_subject', 'VYREXEL GAMING project request — ' + service);
  payload.append('_replyto', contactMethod === 'email' ? contact : '');
  payload.append('name', name || 'Not provided');
  payload.append('service', serviceLabel);
  payload.append('voucher', preparedPayment.voucher || 'None');
  payload.append('amount_to_send', euro(preparedPayment.due));
  payload.append('payment_confirmation', 'Buyer checked that payment was sent; not independently verified. Seller must verify in PayPal before work.');
  payload.append('contact_method', contactMethod || 'Not provided');
  payload.append('contact_detail', contact || 'Not provided');
  payload.append('project_details', message);
  payload.append('reference_images', referenceImageCount ? referenceImageCount + ' selected locally; files are not uploaded.' : 'None');
  submitButton.disabled = true;
  result.classList.remove('is-error');
  setBilingualText(result, 'Sending your request…', 'Заявката се изпраща…');
  result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  try {
    const response = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(inquiryRecipient), {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: payload
    });
    const responseData = await response.json().catch(() => ({}));
    const providerMessage = String(responseData.message || '');
    if (/activation|verify/i.test(providerMessage)) throw new Error('EMAIL_ACTIVATION_REQUIRED');
    if (!response.ok || String(responseData.success).toLowerCase() !== 'true') throw new Error('EMAIL_SEND_FAILED');
    window.dispatchEvent(new CustomEvent('vyrexel:order-completed', {
      detail: { success: true, voucherCode }
    }));
    form.reset();
    hidePaymentStep();
    updateContactField(true);
    updateCustomChoice();
    setBilingualText(result, 'Done, have a nice day!', 'Готово, приятен ден!');
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (error) {
    if (error && error.message === 'EMAIL_ACTIVATION_REQUIRED') {
      setBilingualText(result, 'Check the inbox for vyrexelstudio@gmail.com and confirm the one-time FormSubmit activation email before accepting requests.', 'Провери входящата поща на vyrexelstudio@gmail.com и потвърди еднократното писмо за активиране от FormSubmit.');
    } else {
      setBilingualText(result, 'The request could not be sent right now. Please try again in a moment.', 'Заявката не се изпрати. Опитай отново след малко.');
    }
    result.classList.add('is-error');
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } finally {
    submitButton.disabled = !paymentCheckbox.checked || !preparedPayment;
  }
});

document.querySelector('#inquiry-form').addEventListener('input', (event) => {
  document.querySelector('#form-result').textContent = '';
  document.querySelector('#form-result').classList.remove('is-error');
  if (event.target !== paymentCheckbox) hidePaymentStep();
});
document.querySelector('#inquiry-form').addEventListener('change', (event) => {
  if (event.target !== paymentCheckbox) hidePaymentStep();
});

const bonusUnlock = document.querySelector('#bonus-unlock');
if (bonusUnlock) {
  const bonusArena = document.querySelector('#bonus-arena');
  const bonusTarget = document.querySelector('#bonus-target');
  const bonusEmblem = document.querySelector('#bonus-emblem');
  const bonusInstructions = document.querySelector('#bonus-instructions');
  const bonusState = document.querySelector('#bonus-state');
  const bonusRound = document.querySelector('#bonus-round');
  const bonusBest = document.querySelector('#bonus-best');
  const bonusAverage = document.querySelector('#bonus-average');
  const bonusMessage = document.querySelector('#bonus-message');
  const bonusButtonLabel = document.querySelector('#bonus-button-label');
  let bonusMode = 'sealed';
  const bonusRoundsTotal = 7;
  let bonusRoundNumber = 0;
  let bonusResults = [];
  let bonusSignalAt = 0;
  let bonusTimer = 0;

  function setBonusMessage(english, bulgarian) {
    setBilingualText(bonusMessage, english, bulgarian);
  }

  function queueBonusRound() {
    bonusMode = 'waiting';
    bonusArena.dataset.state = 'waiting';
    bonusState.textContent = 'WAIT';
    bonusRound.textContent = `${bonusRoundNumber + 1} / ${bonusRoundsTotal}`;
    bonusInstructions.textContent = `WAIT FOR THE SIGNAL · ROUND ${bonusRoundNumber + 1}`;
    bonusTarget.hidden = true;
    bonusTimer = window.setTimeout(() => {
      if (bonusMode !== 'waiting') return;
      bonusMode = 'signal';
      bonusArena.dataset.state = 'signal';
      bonusState.textContent = 'NOW!';
      bonusInstructions.textContent = 'TAP THE SIGNAL!';
      bonusTarget.style.left = `${14 + Math.random() * 72}%`;
      bonusTarget.style.top = `${18 + Math.random() * 64}%`;
      bonusTarget.hidden = false;
      bonusSignalAt = performance.now();
    }, 850 + Math.random() * 1750);
  }

  function startBonusRun() {
    window.clearTimeout(bonusTimer);
    bonusMode = 'opening';
    bonusRoundNumber = 0;
    bonusResults = [];
    bonusEmblem.hidden = true;
    bonusUnlock.setAttribute('aria-label', 'Restart the bonus challenge');
    bonusButtonLabel.textContent = 'RESTART RUN';
    bonusBest.textContent = '—';
    bonusAverage.textContent = '—';
    bonusRound.textContent = `0 / ${bonusRoundsTotal}`;
    bonusInstructions.textContent = 'WAIT FOR THE SIGNAL';
    setBonusMessage('Wait for the signal, then hit it. Seven rounds.', 'Изчакай сигнала и го натисни. Седем рунда.');
    queueBonusRound();
  }

  function finishBonusRun() {
    bonusMode = 'done';
    bonusArena.dataset.state = 'done';
    bonusState.textContent = 'RUN COMPLETE';
    bonusInstructions.textContent = 'SIGNAL CAPTURED';
    const best = Math.min(...bonusResults);
    const average = bonusResults.reduce((sum, value) => sum + value, 0) / bonusResults.length;
    const displayedAverage = Math.round(average);
    bonusBest.textContent = `${best} ms`;
    bonusAverage.textContent = `${displayedAverage} ms`;
    bonusButtonLabel.textContent = 'RUN IT BACK';
    bonusUnlock.setAttribute('aria-label', 'Play the bonus challenge again');
    setBonusMessage(`Run complete. Your average was ${displayedAverage} ms. Try to beat it.`, `Готово! Средното ти време е ${displayedAverage} ms. Опитай да го подобриш.`);
    window.dispatchEvent(new CustomEvent('vyrexel:bonus-finished', { detail: { average } }));
  }

  bonusUnlock.addEventListener('click', startBonusRun);
  bonusTarget.addEventListener('click', (event) => {
    event.stopPropagation();
    if (bonusMode !== 'signal') return;
    const reaction = Math.round(performance.now() - bonusSignalAt);
    bonusResults.push(reaction);
    bonusRoundNumber += 1;
    bonusMode = 'hit';
    bonusArena.dataset.state = 'hit';
    bonusTarget.hidden = true;
    bonusRound.textContent = `${bonusRoundNumber} / ${bonusRoundsTotal}`;
    bonusBest.textContent = `${Math.min(...bonusResults)} ms`;
    bonusAverage.textContent = `${Math.round(bonusResults.reduce((sum, value) => sum + value, 0) / bonusResults.length)} ms`;
    bonusInstructions.textContent = `${reaction} MS · NICE HIT`;
    if (bonusRoundNumber >= bonusRoundsTotal) finishBonusRun();
    else {
      bonusState.textContent = 'HIT!';
      setBonusMessage(`${reaction} ms. Get ready for the next one.`, `${reaction} ms. Приготви се за следващия сигнал.`);
      bonusTimer = window.setTimeout(queueBonusRound, 700);
    }
  });

  bonusArena.addEventListener('click', (event) => {
    if (bonusMode !== 'waiting' || event.target.closest('#bonus-target')) return;
    window.clearTimeout(bonusTimer);
    bonusMode = 'false-start';
    bonusArena.dataset.state = 'false-start';
    bonusState.textContent = 'EARLY';
    bonusInstructions.textContent = 'TOO SOON · RESETTING';
    setBonusMessage('Too soon! Wait for the signal and try again.', 'Твърде рано! Изчакай сигнала и опитай пак.');
    bonusTimer = window.setTimeout(queueBonusRound, 850);
  });
}


