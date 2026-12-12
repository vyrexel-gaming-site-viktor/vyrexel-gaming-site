(() => {
  const claimStorageKey = 'vyrexel-bonus-claim-v2';
  const oneTimeStorageKey = 'vyrexel-bonus-award-claimed-v1';
  const voucherDurationMs = 24 * 60 * 60 * 1000;
  const servicePrices = {
    'Gaming logo': 2.50,
    'YouTube thumbnail': 2.50,
    'Twitch / Discord graphics': 4.00,
    'Video editing': 5.00
  };
  let memoryClaim = null;

  const bonusMessage = document.querySelector('#bonus-message');
  const voucherPanel = document.querySelector('#voucher-win');
  const voucherCode = document.querySelector('#bonus-voucher-code');
  const voucherWinLabel = document.querySelector('#voucher-win-label');
  const voucherWinCopy = document.querySelector('#voucher-win-copy');
  const voucherExpiry = document.querySelector('#voucher-expiry');
  const voucherCountdowns = [document.querySelector('#voucher-countdown'), document.querySelector('#voucher-countdown-popup')].filter(Boolean);
  const copyButton = document.querySelector('#bonus-copy-code');
  const copyStatus = document.querySelector('#voucher-copy-status');
  const voucherInput = document.querySelector('#order-voucher');
  const applyButton = document.querySelector('#voucher-apply');
  const voucherStatus = document.querySelector('#voucher-status');
  const serviceSelect = document.querySelector('#inquiry-form select[name="service"]');
  const celebration = document.querySelector('#voucher-celebration');
  const celebrationClose = document.querySelector('#voucher-celebration-close');
  const celebrationAction = document.querySelector('#voucher-celebration-action');
  let countdownInterval = null;
  let previousFocus = null;

  function setBilingual(element, english, bulgarian) {
    if (!element) return;
    const englishLine = document.createElement('span');
    englishLine.textContent = english;
    const bulgarianLine = document.createElement('span');
    bulgarianLine.className = 'bg-translation';
    bulgarianLine.textContent = `(${bulgarian})`;
    element.replaceChildren(englishLine, bulgarianLine);
  }

  function readClaim() {
    try {
      const saved = localStorage.getItem(claimStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && /^VXR(?:20|60)-[A-F0-9]{8}$/.test(parsed.code)) {
          if (parsed.code.startsWith('VXR20-')) {
            parsed.code = parsed.code.replace('VXR20-', 'VXR60-');
            try { localStorage.setItem(claimStorageKey, JSON.stringify(parsed)); } catch (error) { /* Keep upgraded claim in memory. */ }
          }
          if (!Number.isFinite(Date.parse(parsed.claimedAt))) {
            parsed.claimedAt = new Date().toISOString();
            try {
              localStorage.setItem(claimStorageKey, JSON.stringify(parsed));
            } catch (error) {
              // Keep the normalized claim in memory if storage is unavailable.
            }
          }
          memoryClaim = parsed;
          try { localStorage.setItem(oneTimeStorageKey, '1'); } catch (error) { /* Existing claim still prevents another award. */ }
          return parsed;
        }
      }
    } catch (error) {
      // Keep the award in memory if this browser blocks local storage.
    }
    return memoryClaim;
  }

  function saveClaim(claim) {
    memoryClaim = claim;
    try {
      localStorage.setItem(claimStorageKey, JSON.stringify(claim));
      try { localStorage.setItem(oneTimeStorageKey, '1'); } catch (error) { /* The saved claim still blocks another award. */ }
      return true;
    } catch (error) {
      return false;
    }
  }

  function createVoucherCode() {
    const bytes = new Uint8Array(4);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
    }
    const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
    return `VXR60-${suffix}`;
  }

  function formatPrice(value) {
    return `€${value.toFixed(2)}`;
  }

  function expiresAtFor(claim) {
    const claimedAt = Date.parse(claim?.claimedAt);
    return Number.isFinite(claimedAt) ? claimedAt + voucherDurationMs : 0;
  }

  function isVoucherRedeemed(claim) {
    return Boolean(claim?.redeemedAt);
  }

  function isVoucherActive(claim) {
    return Boolean(claim) && !isVoucherRedeemed(claim) && expiresAtFor(claim) > Date.now();
  }

  function formatRemaining(milliseconds) {
    const totalSeconds = Math.ceil(Math.max(0, milliseconds) / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
  }

  function renderDiscountPrices() {
    document.querySelectorAll('#services .service-card .service-price').forEach((priceNode) => {
      let basePrice = Number(priceNode.dataset.basePrice);
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        const match = priceNode.textContent.match(/€\s*(\d+\.\d{2})/);
        if (!match) return;
        basePrice = Number(match[1]);
        priceNode.dataset.basePrice = basePrice.toFixed(2);
        priceNode.dataset.pricePrefix = priceNode.querySelector('span')?.textContent || 'FROM / ОТ';
      }

      const discounted = Math.round(basePrice * 100 * 0.4) / 100;
      const prefix = document.createElement('span');
      prefix.className = 'price-prefix';
      prefix.textContent = priceNode.dataset.pricePrefix || 'FROM / ОТ';
      const original = document.createElement('s');
      original.className = 'price-original';
      original.setAttribute('aria-label', `Original price ${formatPrice(basePrice)}`);
      original.textContent = formatPrice(basePrice);
      const current = document.createElement('strong');
      current.className = 'price-current';
      current.setAttribute('aria-label', `60 percent off: ${formatPrice(discounted)}`);
      current.textContent = formatPrice(discounted);
      const badge = document.createElement('span');
      badge.className = 'price-discount-badge';
      badge.append(document.createTextNode('60% OFF'));
      const bulgarianBadge = document.createElement('span');
      bulgarianBadge.className = 'bg-translation';
      bulgarianBadge.textContent = '(60% отстъпка)';
      badge.append(bulgarianBadge);
      priceNode.replaceChildren(prefix, original, current, badge);
      priceNode.classList.add('service-price--discounted');
    });

    if (serviceSelect) {
      Array.from(serviceSelect.options).forEach((option) => {
        const basePrice = servicePrices[option.value];
        if (!basePrice) return;
        if (!option.dataset.baseLabel) option.dataset.baseLabel = option.textContent;
        const serviceName = option.dataset.baseLabel.split(' — ')[0];
        const discounted = Math.round(basePrice * 100 * 0.4) / 100;
        option.textContent = `${serviceName} — ${formatPrice(discounted)} with code · 60% OFF`;
      });
    }
  }

  function renderBasePrices() {
    document.querySelectorAll('#services .service-card .service-price').forEach((priceNode) => {
      let basePrice = Number(priceNode.dataset.basePrice);
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        const match = priceNode.textContent.match(/€\s*(\d+\.\d{2})/);
        if (!match) return;
        basePrice = Number(match[1]);
        priceNode.dataset.basePrice = basePrice.toFixed(2);
        priceNode.dataset.pricePrefix = priceNode.querySelector('span')?.textContent || 'FROM / ОТ';
      }

      const prefix = document.createElement('span');
      prefix.className = 'price-prefix';
      prefix.textContent = priceNode.dataset.pricePrefix || 'FROM / ОТ';
      priceNode.replaceChildren(prefix, document.createTextNode(` ${formatPrice(basePrice)}`));
      priceNode.classList.remove('service-price--discounted');
    });

    if (serviceSelect) {
      Array.from(serviceSelect.options).forEach((option) => {
        if (option.dataset.baseLabel) option.textContent = option.dataset.baseLabel;
      });
    }
  }

  function showVoucher(claim) {
    if (!voucherPanel || !voucherCode) return;
    voucherCode.textContent = claim.code;
    voucherCode.hidden = false;
    if (copyButton) copyButton.disabled = false;
    voucherPanel.classList.remove('is-expired');
    voucherExpiry?.classList.remove('is-expired');
    setBilingual(voucherWinLabel, 'BONUS UNLOCKED / 60% OFF', 'БОНУС ОТКЛЮЧЕН / 60% ОТСТЪПКА');
    setBilingual(voucherWinCopy, 'Enter this code in the order form for a 60% price preview. It expires 24 hours after you win it.', 'Въведи кода във формуляра за преглед на цената с 60% отстъпка. Изтича 24 часа след спечелването му.');
    voucherPanel.hidden = false;
  }

  function showRedeemedVoucher() {
    window.clearInterval(countdownInterval);
    countdownInterval = null;
    dismissCelebration();
    renderBasePrices();
    if (voucherPanel) voucherPanel.hidden = true;
    if (voucherCode) { voucherCode.textContent = ''; voucherCode.hidden = true; }
    if (voucherExpiry) voucherExpiry.hidden = true;
    voucherCountdowns.forEach((element) => { element.textContent = ''; });
    if (copyButton) copyButton.disabled = true;
    if (voucherInput) { voucherInput.value = ''; voucherInput.disabled = true; }
    if (applyButton) applyButton.disabled = true;
    if (copyStatus) copyStatus.textContent = '';
    setBilingual(bonusMessage, 'JACKPOT CLAIMED / REWARD USED', 'ДЖАКПОТЪТ Е ВЗЕТ / НАГРАДАТА Е ИЗПОЛЗВАНА');
    setVoucherStatus('Your 60% voucher was used with a successfully sent inquiry. The discount and timer have been removed in this browser.', 'Ваучерът с 60% отстъпка е използван при успешно изпратена заявка. Отстъпката и таймерът са премахнати в този браузър.');
  }

  function showExpiredVoucher(claim) {
    if (isVoucherRedeemed(claim)) { showRedeemedVoucher(); return; }
    window.clearInterval(countdownInterval);
    countdownInterval = null;
    dismissCelebration();
    renderBasePrices();
    if (voucherPanel) {
      voucherPanel.hidden = false;
      voucherPanel.classList.add('is-expired');
    }
    if (voucherCode) voucherCode.textContent = 'EXPIRED';
    if (copyButton) copyButton.disabled = true;
    voucherExpiry?.classList.add('is-expired');
    voucherCountdowns.forEach((element) => { element.textContent = '00:00:00'; });
    setBilingual(voucherWinLabel, 'VOUCHER EXPIRED / ONE-TIME REWARD USED', 'ВАУЧЕРЪТ ИЗТЕЧЕ / ЕДНОКРАТНАТА НАГРАДА Е ИЗПОЛЗВАНА');
    setBilingual(voucherWinCopy, 'This one-time voucher expired 24 hours after it was earned and can no longer be used.', 'Еднократният ваучер изтече 24 часа след спечелването и вече не може да се използва.');
    setBilingual(bonusMessage, 'Your 24-hour voucher has expired. The one-time reward has already been claimed.', '24-часовият ваучер изтече. Еднократната награда вече е получена.');
    setVoucherStatus('This voucher expired after 24 hours and is no longer valid.', 'Ваучерът изтече след 24 часа и вече не е валиден.', true);
  }

  function updateVoucherCountdown(claim) {
    const remaining = expiresAtFor(claim) - Date.now();
    if (remaining <= 0) {
      showExpiredVoucher(claim);
      return false;
    }
    const formatted = formatRemaining(remaining);
    voucherCountdowns.forEach((element) => { element.textContent = formatted; });
    return true;
  }

  function startVoucherCountdown(claim) {
    window.clearInterval(countdownInterval);
    const tick = () => {
      if (!updateVoucherCountdown(claim)) {
        window.clearInterval(countdownInterval);
        countdownInterval = null;
      }
    };
    tick();
    if (isVoucherActive(claim)) countdownInterval = window.setInterval(tick, 1000);
  }

  function celebrationSeen(claim) {
    try {
      return localStorage.getItem(`vyrexel-voucher-celebrated-${claim.code}`) === 'true';
    } catch (error) {
      return false;
    }
  }

  function showCelebration(claim) {
    if (!celebration || celebrationSeen(claim)) return;
    try {
      localStorage.setItem(`vyrexel-voucher-celebrated-${claim.code}`, 'true');
    } catch (error) {
      // The celebration still works for this page if storage is unavailable.
    }
    previousFocus = document.activeElement;
    celebration.hidden = false;
    document.body.classList.add('voucher-modal-open');
    celebrationClose?.focus();
  }

  function dismissCelebration() {
    if (!celebration || celebration.hidden) return;
    celebration.hidden = true;
    document.body.classList.remove('voucher-modal-open');
    previousFocus?.focus?.();
  }

  celebrationClose?.addEventListener('click', dismissCelebration);
  celebrationAction?.addEventListener('click', dismissCelebration);
  celebration?.querySelector('[data-voucher-dismiss]')?.addEventListener('click', dismissCelebration);
  document.addEventListener('keydown', (event) => {
    if (!celebration || celebration.hidden) return;
    if (event.key === 'Escape') {
      dismissCelebration();
      return;
    }
    if (event.key === 'Tab') {
      const activeElement = document.activeElement;
      if (event.shiftKey && activeElement === celebrationClose) {
        event.preventDefault();
        celebrationAction?.focus();
      } else if (!event.shiftKey && activeElement === celebrationAction) {
        event.preventDefault();
        celebrationClose?.focus();
      }
    }
  });

  function setVoucherStatus(english, bulgarian, isError = false) {
    if (!voucherStatus) return;
    setBilingual(voucherStatus, english, bulgarian);
    voucherStatus.classList.toggle('is-error', isError);
  }

  function awardVoucher(average) {
    const existingClaim = readClaim();
    if (existingClaim) {
      if (isVoucherRedeemed(existingClaim)) { showRedeemedVoucher(); return; }
      if (!isVoucherActive(existingClaim)) {
        showExpiredVoucher(existingClaim);
        return;
      }
      renderDiscountPrices();
      showVoucher(existingClaim);
      startVoucherCountdown(existingClaim);
      setBilingual(bonusMessage, 'You already claimed your one-time voucher. Use it before the countdown ends.', 'Вече си получил еднократния ваучер. Използвай го преди броячът да изтече.');
      setVoucherStatus('Your voucher is active. Enter the code for a 60% price preview before it expires; PayPal payment is manual; see the payment step below.', 'Ваучерът е активен. Въведи кода за преглед на цената с 60% отстъпка преди да изтече; плащането през PayPal е ръчно; виж стъпката по-долу.');
      return;
    }

    try {
      if (localStorage.getItem(oneTimeStorageKey) === '1') {
        setBilingual(bonusMessage, 'This browser has already claimed its one-time 60% voucher. It cannot earn another.', 'Този браузър вече е получил еднократния ваучер с 60% отстъпка. Не може да спечели втори.');
        setVoucherStatus('The one-time voucher has already been claimed in this browser.', 'Еднократният ваучер вече е получен в този браузър.', true);
        return;
      }
    } catch (error) { /* Keep the current reward flow if storage is unavailable. */ }

    if (average >= 800) {
      setBilingual(bonusMessage, 'Not under 800 ms yet. Keep trying — practice runs are unlimited.', 'Още не е под 800 ms. Опитвай пак — тренировъчните рундове са неограничени.');
      return;
    }

    const claim = { code: createVoucherCode(), claimedAt: new Date().toISOString() };
    const saved = saveClaim(claim); if (!saved) { renderBasePrices(); setBilingual(bonusMessage, 'The reward cannot be saved in this browser, so it was not issued.', 'Наградата не може да се запази в този браузър, затова не е издадена.'); setVoucherStatus('This browser cannot save the one-time reward, so it cannot issue a voucher.', 'Този браузър не може да запази еднократната награда и не може да издаде ваучер.', true); return; }
    renderDiscountPrices();
    showVoucher(claim);
    const storageNote = saved ? 'The code is saved in this browser.' : 'Keep the code visible; this browser could not save it for later.';
    const storageNoteBg = saved ? 'Кодът е запазен в този браузър.' : 'Запази кода; браузърът не успя да го съхрани за по-късно.';
    setBilingual(bonusMessage, `Nice run — average ${average} ms! Congratulations, you won a 60% voucher. Your 24-hour timer has started. ${storageNote}`, `Страхотно! Средно ${average} ms — честито, спечели ваучер с 60% отстъпка. 24-часовият брояч започна. ${storageNoteBg}`);
    setVoucherStatus('Voucher earned. Enter the code for a 60% price preview before the 24-hour timer ends; PayPal payment is manual; see the payment step below.', 'Ваучерът е спечелен. Въведи кода за преглед на цената с 60% отстъпка преди да изтекат 24 часа; плащането през PayPal е ръчно; виж стъпката по-долу.');
    startVoucherCountdown(claim);
    showCelebration(claim);
  }

  function applyVoucherPreview() {
    const claim = readClaim();
    const entered = voucherInput?.value.trim().toUpperCase() || '';
    if (claim && !isVoucherActive(claim)) {
      showExpiredVoucher(claim);
      setVoucherStatus('This voucher expired after 24 hours and is no longer valid.', 'Ваучерът изтече след 24 часа и вече не е валиден.', true);
      return;
    }
    if (!claim || entered !== claim.code) {
      setVoucherStatus('That code is not valid in this browser. Earn one in the challenge first.', 'Този код не е наличен в този браузър. Първо спечели ваучер в играта.', true);
      return;
    }

    renderDiscountPrices();
    const selectedService = serviceSelect?.value || '';
    const basePrice = servicePrices[selectedService];
    if (basePrice) {
      const discounted = Math.round(basePrice * 100 * 0.4) / 100;
      setVoucherStatus(`Code accepted: ${formatPrice(discounted)} with the 60% code for ${selectedService}. See the PayPal amount below to pay manually.`, `Кодът е приет: ${formatPrice(discounted)} с 60% ваучер за ${selectedService}. Само преглед; плащането през PayPal е ръчно; виж стъпката по-долу.`);
    } else {
      setVoucherStatus('Code accepted. Choose a service to see its 60% discount preview. PayPal payment is manual; see the payment step below.', 'Кодът е приет. Избери услуга, за да видиш цената с 60% отстъпка. Плащането през PayPal е ръчно; виж стъпката по-долу.');
    }
  }

  if (applyButton) applyButton.addEventListener('click', applyVoucherPreview);
  if (serviceSelect) serviceSelect.addEventListener('change', () => {
    const claim = readClaim();
    if (claim && isVoucherActive(claim) && voucherInput?.value.trim().toUpperCase() === claim.code) applyVoucherPreview();
  });
  if (voucherInput) voucherInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyVoucherPreview();
    }
  });

  if (copyButton) copyButton.addEventListener('click', async () => {
    const claim = readClaim();
    if (!claim) return;
    if (!isVoucherActive(claim)) {
      showExpiredVoucher(claim);
      return;
    }
    try {
      await navigator.clipboard.writeText(claim.code);
      setBilingual(copyStatus, 'Copied to clipboard.', 'Кодът е копиран.');
    } catch (error) {
      setBilingual(copyStatus, 'Select the code and copy it manually.', 'Маркирай кода и го копирай ръчно.');
    }
  });

  const existingClaim = readClaim();
  if (existingClaim) {
    if (isVoucherRedeemed(existingClaim)) {
      showRedeemedVoucher();
    } else if (isVoucherActive(existingClaim)) {
      renderDiscountPrices();
      showVoucher(existingClaim);
      startVoucherCountdown(existingClaim);
      setBilingual(bonusMessage, 'Your one-time voucher is active. The countdown shows how long you have left.', 'Еднократният ти ваучер е активен. Броячът показва колко време ти остава.');
      setVoucherStatus('Enter your saved code for a 60% price preview before it expires. PayPal payment is manual; see the payment step below.', 'Въведи запазения код за преглед на цената с 60% отстъпка преди да изтече. Плащането през PayPal е ръчно; виж стъпката по-долу.');
      showCelebration(existingClaim);
    } else {
      showExpiredVoucher(existingClaim);
    }
  }

  window.addEventListener('vyrexel:bonus-finished', (event) => {
    const average = Number(event.detail?.average);
    if (Number.isFinite(average)) awardVoucher(average);
  });

  window.addEventListener('vyrexel:order-completed', (event) => {
    if (event.detail?.success !== true) return;
    const claim = readClaim();
    if (!claim || !isVoucherActive(claim)) return;
    const submittedCode = String(event.detail?.voucherCode || '').trim().toUpperCase();
    if (!submittedCode || submittedCode !== claim.code) return;
    claim.redeemedAt = new Date().toISOString();
    saveClaim(claim);
    showRedeemedVoucher();
  });
})();
(() => {
  const claimStorageKey = 'vyrexel-bonus-claim-v2';
  const oneTimeStorageKey = 'vyrexel-bonus-award-claimed-v1';
  const voucherDurationMs = 24 * 60 * 60 * 1000;
  const servicePrices = {
    'Gaming logo': 2.50,
    'YouTube thumbnail': 2.50,
    'Twitch / Discord graphics': 4.00,
    'Video editing': 5.00
  };
  let memoryClaim = null;

  const bonusMessage = document.querySelector('#bonus-message');
  const voucherPanel = document.querySelector('#voucher-win');
  const voucherCode = document.querySelector('#bonus-voucher-code');
  const voucherWinLabel = document.querySelector('#voucher-win-label');
  const voucherWinCopy = document.querySelector('#voucher-win-copy');
  const voucherExpiry = document.querySelector('#voucher-expiry');
  const voucherCountdowns = [document.querySelector('#voucher-countdown'), document.querySelector('#voucher-countdown-popup')].filter(Boolean);
  const copyButton = document.querySelector('#bonus-copy-code');
  const copyStatus = document.querySelector('#voucher-copy-status');
  const voucherInput = document.querySelector('#order-voucher');
  const applyButton = document.querySelector('#voucher-apply');
  const voucherStatus = document.querySelector('#voucher-status');
  const serviceSelect = document.querySelector('#inquiry-form select[name="service"]');
  const celebration = document.querySelector('#voucher-celebration');
  const celebrationClose = document.querySelector('#voucher-celebration-close');
  const celebrationAction = document.querySelector('#voucher-celebration-action');
  let countdownInterval = null;
  let previousFocus = null;

  function setBilingual(element, english, bulgarian) {
    if (!element) return;
    const englishLine = document.createElement('span');
    englishLine.textContent = english;
    const bulgarianLine = document.createElement('span');
    bulgarianLine.className = 'bg-translation';
    bulgarianLine.textContent = `(${bulgarian})`;
    element.replaceChildren(englishLine, bulgarianLine);
  }

  function readClaim() {
    try {
      const saved = localStorage.getItem(claimStorageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && /^VXR(?:20|60)-[A-F0-9]{8}$/.test(parsed.code)) {
          if (parsed.code.startsWith('VXR20-')) {
            parsed.code = parsed.code.replace('VXR20-', 'VXR60-');
            try { localStorage.setItem(claimStorageKey, JSON.stringify(parsed)); } catch (error) { /* Keep upgraded claim in memory. */ }
          }
          if (!Number.isFinite(Date.parse(parsed.claimedAt))) {
            parsed.claimedAt = new Date().toISOString();
            try {
              localStorage.setItem(claimStorageKey, JSON.stringify(parsed));
            } catch (error) {
              // Keep the normalized claim in memory if storage is unavailable.
            }
          }
          memoryClaim = parsed;
          try { localStorage.setItem(oneTimeStorageKey, '1'); } catch (error) { /* Existing claim still prevents another award. */ }
          return parsed;
        }
      }
    } catch (error) {
      // Keep the award in memory if this browser blocks local storage.
    }
    return memoryClaim;
  }

  function saveClaim(claim) {
    memoryClaim = claim;
    try {
      localStorage.setItem(claimStorageKey, JSON.stringify(claim));
      try { localStorage.setItem(oneTimeStorageKey, '1'); } catch (error) { /* The saved claim still blocks another award. */ }
      return true;
    } catch (error) {
      return false;
    }
  }

  function createVoucherCode() {
    const bytes = new Uint8Array(4);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
    }
    const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
    return `VXR60-${suffix}`;
  }

  function formatPrice(value) {
    return `€${value.toFixed(2)}`;
  }

  function expiresAtFor(claim) {
    const claimedAt = Date.parse(claim?.claimedAt);
    return Number.isFinite(claimedAt) ? claimedAt + voucherDurationMs : 0;
  }

  function isVoucherRedeemed(claim) {
    return Boolean(claim?.redeemedAt);
  }

  function isVoucherActive(claim) {
    return Boolean(claim) && !isVoucherRedeemed(claim) && expiresAtFor(claim) > Date.now();
  }

  function formatRemaining(milliseconds) {
    const totalSeconds = Math.ceil(Math.max(0, milliseconds) / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
  }

  function renderDiscountPrices() {
    document.querySelectorAll('#services .service-card .service-price').forEach((priceNode) => {
      let basePrice = Number(priceNode.dataset.basePrice);
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        const match = priceNode.textContent.match(/€\s*(\d+\.\d{2})/);
        if (!match) return;
        basePrice = Number(match[1]);
        priceNode.dataset.basePrice = basePrice.toFixed(2);
        priceNode.dataset.pricePrefix = priceNode.querySelector('span')?.textContent || 'FROM / ОТ';
      }

      const discounted = Math.round(basePrice * 100 * 0.4) / 100;
      const prefix = document.createElement('span');
      prefix.className = 'price-prefix';
      prefix.textContent = priceNode.dataset.pricePrefix || 'FROM / ОТ';
      const original = document.createElement('s');
      original.className = 'price-original';
      original.setAttribute('aria-label', `Original price ${formatPrice(basePrice)}`);
      original.textContent = formatPrice(basePrice);
      const current = document.createElement('strong');
      current.className = 'price-current';
      current.setAttribute('aria-label', `60 percent off: ${formatPrice(discounted)}`);
      current.textContent = formatPrice(discounted);
      const badge = document.createElement('span');
      badge.className = 'price-discount-badge';
      badge.append(document.createTextNode('60% OFF'));
      const bulgarianBadge = document.createElement('span');
      bulgarianBadge.className = 'bg-translation';
      bulgarianBadge.textContent = '(60% отстъпка)';
      badge.append(bulgarianBadge);
      priceNode.replaceChildren(prefix, original, current, badge);
      priceNode.classList.add('service-price--discounted');
    });

    if (serviceSelect) {
      Array.from(serviceSelect.options).forEach((option) => {
        const basePrice = servicePrices[option.value];
        if (!basePrice) return;
        if (!option.dataset.baseLabel) option.dataset.baseLabel = option.textContent;
        const serviceName = option.dataset.baseLabel.split(' — ')[0];
        const discounted = Math.round(basePrice * 100 * 0.4) / 100;
        option.textContent = `${serviceName} — ${formatPrice(basePrice)} → ${formatPrice(discounted)} · 60% OFF`;
      });
    }
  }

  function renderBasePrices() {
    document.querySelectorAll('#services .service-card .service-price').forEach((priceNode) => {
      let basePrice = Number(priceNode.dataset.basePrice);
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        const match = priceNode.textContent.match(/€\s*(\d+\.\d{2})/);
        if (!match) return;
        basePrice = Number(match[1]);
        priceNode.dataset.basePrice = basePrice.toFixed(2);
        priceNode.dataset.pricePrefix = priceNode.querySelector('span')?.textContent || 'FROM / ОТ';
      }

      const prefix = document.createElement('span');
      prefix.className = 'price-prefix';
      prefix.textContent = priceNode.dataset.pricePrefix || 'FROM / ОТ';
      priceNode.replaceChildren(prefix, document.createTextNode(` ${formatPrice(basePrice)}`));
      priceNode.classList.remove('service-price--discounted');
    });

    if (serviceSelect) {
      Array.from(serviceSelect.options).forEach((option) => {
        if (option.dataset.baseLabel) option.textContent = option.dataset.baseLabel;
      });
    }
  }

  function showVoucher(claim) {
    if (!voucherPanel || !voucherCode) return;
    voucherCode.textContent = claim.code;
    voucherCode.hidden = false;
    if (copyButton) copyButton.disabled = false;
    voucherPanel.classList.remove('is-expired');
    voucherExpiry?.classList.remove('is-expired');
    setBilingual(voucherWinLabel, 'BONUS UNLOCKED / 60% OFF', 'БОНУС ОТКЛЮЧЕН / 60% ОТСТЪПКА');
    setBilingual(voucherWinCopy, 'Enter this code in the order form for a 60% price preview. It expires 24 hours after you win it.', 'Въведи кода във формуляра за преглед на цената с 60% отстъпка. Изтича 24 часа след спечелването му.');
    voucherPanel.hidden = false;
  }

  function showRedeemedVoucher() {
    window.clearInterval(countdownInterval);
    countdownInterval = null;
    dismissCelebration();
    renderBasePrices();
    if (voucherPanel) voucherPanel.hidden = true;
    if (voucherCode) { voucherCode.textContent = ''; voucherCode.hidden = true; }
    if (voucherExpiry) voucherExpiry.hidden = true;
    voucherCountdowns.forEach((element) => { element.textContent = ''; });
    if (copyButton) copyButton.disabled = true;
    if (voucherInput) { voucherInput.value = ''; voucherInput.disabled = true; }
    if (applyButton) applyButton.disabled = true;
    if (copyStatus) copyStatus.textContent = '';
    setBilingual(bonusMessage, 'JACKPOT CLAIMED / REWARD USED', 'ДЖАКПОТЪТ Е ВЗЕТ / НАГРАДАТА Е ИЗПОЛЗВАНА');
    setVoucherStatus('Your 60% voucher was used with a successfully sent inquiry. The discount and timer have been removed in this browser.', 'Ваучерът с 60% отстъпка е използван при успешно изпратена заявка. Отстъпката и таймерът са премахнати в този браузър.');
  }

  function showExpiredVoucher(claim) {
    if (isVoucherRedeemed(claim)) { showRedeemedVoucher(); return; }
    window.clearInterval(countdownInterval);
    countdownInterval = null;
    dismissCelebration();
    renderBasePrices();
    if (voucherPanel) {
      voucherPanel.hidden = false;
      voucherPanel.classList.add('is-expired');
    }
    if (voucherCode) voucherCode.textContent = 'EXPIRED';
    if (copyButton) copyButton.disabled = true;
    voucherExpiry?.classList.add('is-expired');
    voucherCountdowns.forEach((element) => { element.textContent = '00:00:00'; });
    setBilingual(voucherWinLabel, 'VOUCHER EXPIRED / ONE-TIME REWARD USED', 'ВАУЧЕРЪТ ИЗТЕЧЕ / ЕДНОКРАТНАТА НАГРАДА Е ИЗПОЛЗВАНА');
    setBilingual(voucherWinCopy, 'This one-time voucher expired 24 hours after it was earned and can no longer be used.', 'Еднократният ваучер изтече 24 часа след спечелването и вече не може да се използва.');
    setBilingual(bonusMessage, 'Your 24-hour voucher has expired. The one-time reward has already been claimed.', '24-часовият ваучер изтече. Еднократната награда вече е получена.');
    setVoucherStatus('This voucher expired after 24 hours and is no longer valid.', 'Ваучерът изтече след 24 часа и вече не е валиден.', true);
  }

  function updateVoucherCountdown(claim) {
    const remaining = expiresAtFor(claim) - Date.now();
    if (remaining <= 0) {
      showExpiredVoucher(claim);
      return false;
    }
    const formatted = formatRemaining(remaining);
    voucherCountdowns.forEach((element) => { element.textContent = formatted; });
    return true;
  }

  function startVoucherCountdown(claim) {
    window.clearInterval(countdownInterval);
    const tick = () => {
      if (!updateVoucherCountdown(claim)) {
        window.clearInterval(countdownInterval);
        countdownInterval = null;
      }
    };
    tick();
    if (isVoucherActive(claim)) countdownInterval = window.setInterval(tick, 1000);
  }

  function celebrationSeen(claim) {
    try {
      return localStorage.getItem(`vyrexel-voucher-celebrated-${claim.code}`) === 'true';
    } catch (error) {
      return false;
    }
  }

  function showCelebration(claim) {
    if (!celebration || celebrationSeen(claim)) return;
    try {
      localStorage.setItem(`vyrexel-voucher-celebrated-${claim.code}`, 'true');
    } catch (error) {
      // The celebration still works for this page if storage is unavailable.
    }
    previousFocus = document.activeElement;
    celebration.hidden = false;
    document.body.classList.add('voucher-modal-open');
    celebrationClose?.focus();
  }

  function dismissCelebration() {
    if (!celebration || celebration.hidden) return;
    celebration.hidden = true;
    document.body.classList.remove('voucher-modal-open');
    previousFocus?.focus?.();
  }

  celebrationClose?.addEventListener('click', dismissCelebration);
  celebrationAction?.addEventListener('click', dismissCelebration);
  celebration?.querySelector('[data-voucher-dismiss]')?.addEventListener('click', dismissCelebration);
  document.addEventListener('keydown', (event) => {
    if (!celebration || celebration.hidden) return;
    if (event.key === 'Escape') {
      dismissCelebration();
      return;
    }
    if (event.key === 'Tab') {
      const activeElement = document.activeElement;
      if (event.shiftKey && activeElement === celebrationClose) {
        event.preventDefault();
        celebrationAction?.focus();
      } else if (!event.shiftKey && activeElement === celebrationAction) {
        event.preventDefault();
        celebrationClose?.focus();
      }
    }
  });

  function setVoucherStatus(english, bulgarian, isError = false) {
    if (!voucherStatus) return;
    setBilingual(voucherStatus, english, bulgarian);
    voucherStatus.classList.toggle('is-error', isError);
  }

  function awardVoucher(average) {
    const existingClaim = readClaim();
    if (existingClaim) {
      if (isVoucherRedeemed(existingClaim)) { showRedeemedVoucher(); return; }
      if (!isVoucherActive(existingClaim)) {
        showExpiredVoucher(existingClaim);
        return;
      }
      renderDiscountPrices();
      showVoucher(existingClaim);
      startVoucherCountdown(existingClaim);
      setBilingual(bonusMessage, 'You already claimed your one-time voucher. Use it before the countdown ends.', 'Вече си получил еднократния ваучер. Използвай го преди броячът да изтече.');
      setVoucherStatus('Your voucher is active. Enter the code for a 60% price preview before it expires; PayPal payment is manual; see the payment step below.', 'Ваучерът е активен. Въведи кода за преглед на цената с 60% отстъпка преди да изтече; плащането през PayPal е ръчно; виж стъпката по-долу.');
      return;
    }

    try {
      if (localStorage.getItem(oneTimeStorageKey) === '1') {
        setBilingual(bonusMessage, 'This browser has already claimed its one-time 60% voucher. It cannot earn another.', 'Този браузър вече е получил еднократния ваучер с 60% отстъпка. Не може да спечели втори.');
        setVoucherStatus('The one-time voucher has already been claimed in this browser.', 'Еднократният ваучер вече е получен в този браузър.', true);
        return;
      }
    } catch (error) { /* Keep the current reward flow if storage is unavailable. */ }

    if (average >= 800) {
      setBilingual(bonusMessage, 'Not under 800 ms yet. Keep trying — practice runs are unlimited.', 'Още не е под 800 ms. Опитвай пак — тренировъчните рундове са неограничени.');
      return;
    }

    const claim = { code: createVoucherCode(), claimedAt: new Date().toISOString() };
    const saved = saveClaim(claim); if (!saved) { renderBasePrices(); setBilingual(bonusMessage, 'The reward cannot be saved in this browser, so it was not issued.', 'Наградата не може да се запази в този браузър, затова не е издадена.'); setVoucherStatus('This browser cannot save the one-time reward, so it cannot issue a voucher.', 'Този браузър не може да запази еднократната награда и не може да издаде ваучер.', true); return; }
    renderDiscountPrices();
    showVoucher(claim);
    const storageNote = saved ? 'The code is saved in this browser.' : 'Keep the code visible; this browser could not save it for later.';
    const storageNoteBg = saved ? 'Кодът е запазен в този браузър.' : 'Запази кода; браузърът не успя да го съхрани за по-късно.';
    setBilingual(bonusMessage, `Nice run — average ${average} ms! Congratulations, you won a 60% voucher. Your 24-hour timer has started. ${storageNote}`, `Страхотно! Средно ${average} ms — честито, спечели ваучер с 60% отстъпка. 24-часовият брояч започна. ${storageNoteBg}`);
    setVoucherStatus('Voucher earned. Enter the code for a 60% price preview before the 24-hour timer ends; PayPal payment is manual; see the payment step below.', 'Ваучерът е спечелен. Въведи кода за преглед на цената с 60% отстъпка преди да изтекат 24 часа; плащането през PayPal е ръчно; виж стъпката по-долу.');
    startVoucherCountdown(claim);
    showCelebration(claim);
  }

  function applyVoucherPreview() {
    const claim = readClaim();
    const entered = voucherInput?.value.trim().toUpperCase() || '';
    if (claim && !isVoucherActive(claim)) {
      showExpiredVoucher(claim);
      setVoucherStatus('This voucher expired after 24 hours and is no longer valid.', 'Ваучерът изтече след 24 часа и вече не е валиден.', true);
      return;
    }
    if (!claim || entered !== claim.code) {
      setVoucherStatus('That code is not valid in this browser. Earn one in the challenge first.', 'Този код не е наличен в този браузър. Първо спечели ваучер в играта.', true);
      return;
    }

    renderDiscountPrices();
    const selectedService = serviceSelect?.value || '';
    const basePrice = servicePrices[selectedService];
    if (basePrice) {
      const discounted = Math.round(basePrice * 100 * 0.4) / 100;
      setVoucherStatus(`Code accepted: ${formatPrice(basePrice)} → ${formatPrice(discounted)} for ${selectedService}. See the PayPal amount below to pay manually.`, `Кодът е приет: ${formatPrice(basePrice)} → ${formatPrice(discounted)} за ${selectedService}. Само преглед; плащането през PayPal е ръчно; виж стъпката по-долу.`);
    } else {
      setVoucherStatus('Code accepted. Choose a service to see its 60% discount preview. PayPal payment is manual; see the payment step below.', 'Кодът е приет. Избери услуга, за да видиш цената с 60% отстъпка. Плащането през PayPal е ръчно; виж стъпката по-долу.');
    }
  }

  if (applyButton) applyButton.addEventListener('click', applyVoucherPreview);
  if (voucherInput) voucherInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyVoucherPreview();
    }
  });

  if (copyButton) copyButton.addEventListener('click', async () => {
    const claim = readClaim();
    if (!claim) return;
    if (!isVoucherActive(claim)) {
      showExpiredVoucher(claim);
      return;
    }
    try {
      await navigator.clipboard.writeText(claim.code);
      setBilingual(copyStatus, 'Copied to clipboard.', 'Кодът е копиран.');
    } catch (error) {
      setBilingual(copyStatus, 'Select the code and copy it manually.', 'Маркирай кода и го копирай ръчно.');
    }
  });

  const existingClaim = readClaim();
  if (existingClaim) {
    if (isVoucherRedeemed(existingClaim)) {
      showRedeemedVoucher();
    } else if (isVoucherActive(existingClaim)) {
      renderDiscountPrices();
      showVoucher(existingClaim);
      startVoucherCountdown(existingClaim);
      setBilingual(bonusMessage, 'Your one-time voucher is active. The countdown shows how long you have left.', 'Еднократният ти ваучер е активен. Броячът показва колко време ти остава.');
      setVoucherStatus('Enter your saved code for a 60% price preview before it expires. PayPal payment is manual; see the payment step below.', 'Въведи запазения код за преглед на цената с 60% отстъпка преди да изтече. Плащането през PayPal е ръчно; виж стъпката по-долу.');
      showCelebration(existingClaim);
    } else {
      showExpiredVoucher(existingClaim);
    }
  }

  window.addEventListener('vyrexel:bonus-finished', (event) => {
    const average = Number(event.detail?.average);
    if (Number.isFinite(average)) awardVoucher(average);
  });

  window.addEventListener('vyrexel:order-completed', (event) => {
    if (event.detail?.success !== true) return;
    const claim = readClaim();
    if (!claim || !isVoucherActive(claim)) return;
    const submittedCode = String(event.detail?.voucherCode || '').trim().toUpperCase();
    if (!submittedCode || submittedCode !== claim.code) return;
    claim.redeemedAt = new Date().toISOString();
    saveClaim(claim);
    showRedeemedVoucher();
  });
})();
