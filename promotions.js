(() => {
  const claimStorageKey = 'vyrexel-bonus-claim-v1';
  const servicePrices = {
    'Gaming logo': 4.99,
    'YouTube thumbnail': 4.99,
    'Twitch / Discord graphics': 7.99,
    'Video editing': 9.99
  };
  let memoryClaim = null;

  const bonusMessage = document.querySelector('#bonus-message');
  const voucherPanel = document.querySelector('#voucher-win');
  const voucherCode = document.querySelector('#bonus-voucher-code');
  const copyButton = document.querySelector('#bonus-copy-code');
  const copyStatus = document.querySelector('#voucher-copy-status');
  const voucherInput = document.querySelector('#order-voucher');
  const applyButton = document.querySelector('#voucher-apply');
  const voucherStatus = document.querySelector('#voucher-status');
  const serviceSelect = document.querySelector('#inquiry-form select[name="service"]');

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
        if (parsed && /^VXR20-[A-F0-9]{8}$/.test(parsed.code)) {
          memoryClaim = parsed;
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
    return `VXR20-${suffix}`;
  }

  function formatPrice(value) {
    return `€${value.toFixed(2)}`;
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

      const discounted = Math.round(basePrice * 100 * 0.8) / 100;
      const prefix = document.createElement('span');
      prefix.className = 'price-prefix';
      prefix.textContent = priceNode.dataset.pricePrefix || 'FROM / ОТ';
      const original = document.createElement('s');
      original.className = 'price-original';
      original.setAttribute('aria-label', `Original price ${formatPrice(basePrice)}`);
      original.textContent = formatPrice(basePrice);
      const current = document.createElement('strong');
      current.className = 'price-current';
      current.setAttribute('aria-label', `20 percent off: ${formatPrice(discounted)}`);
      current.textContent = formatPrice(discounted);
      const badge = document.createElement('span');
      badge.className = 'price-discount-badge';
      badge.append(document.createTextNode('20% OFF'));
      const bulgarianBadge = document.createElement('span');
      bulgarianBadge.className = 'bg-translation';
      bulgarianBadge.textContent = '(20% отстъпка)';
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
        const discounted = Math.round(basePrice * 100 * 0.8) / 100;
        option.textContent = `${serviceName} — ${formatPrice(basePrice)} → ${formatPrice(discounted)} · 20% OFF`;
      });
    }
  }

  function showVoucher(claim) {
    if (!voucherPanel || !voucherCode) return;
    voucherCode.textContent = claim.code;
    voucherPanel.hidden = false;
  }

  function setVoucherStatus(english, bulgarian, isError = false) {
    if (!voucherStatus) return;
    setBilingual(voucherStatus, english, bulgarian);
    voucherStatus.classList.toggle('is-error', isError);
  }

  function awardVoucher(average) {
    const existingClaim = readClaim();
    if (average >= 800) {
      if (existingClaim) {
        showVoucher(existingClaim);
        renderDiscountPrices();
        setBilingual(bonusMessage, 'You already claimed your one-time bonus on this browser. You can keep playing.', 'Вече си получил еднократната награда в този браузър. Можеш да продължиш да играеш.');
      } else {
        setBilingual(bonusMessage, 'Not under 800 ms yet. Keep trying — practice runs are unlimited.', 'Още не е под 800 ms. Опитвай пак — тренировъчните рундове са неограничени.');
      }
      return;
    }

    if (existingClaim) {
      showVoucher(existingClaim);
      renderDiscountPrices();
      setBilingual(bonusMessage, 'You already claimed your one-time bonus on this browser. Keep playing as much as you like.', 'Вече си получил еднократната награда в този браузър. Играй колкото искаш.');
      setVoucherStatus('Your saved code is ready to preview here. Checkout is unavailable.', 'Запазеният ти код е готов за преглед тук. Плащането не е свързано.');
      return;
    }

    const claim = { code: createVoucherCode(), claimedAt: new Date().toISOString() };
    const saved = saveClaim(claim);
    renderDiscountPrices();
    showVoucher(claim);
    const storageNote = saved ? 'The code is saved in this browser.' : 'Keep the code visible; this browser could not save it for later.';
    const storageNoteBg = saved ? 'Кодът е запазен в този браузър.' : 'Запази кода; браузърът не успя да го съхрани за по-късно.';
    setBilingual(bonusMessage, `Nice run — average ${average} ms! You unlocked one 20% voucher. ${storageNote}`, `Страхотен резултат — средно ${average} ms! Отключи един ваучер с 20% отстъпка. ${storageNoteBg}`);
    setVoucherStatus('Voucher earned. Enter the code here for a price preview; no order or payment is processed.', 'Ваучерът е спечелен. Въведи кода тук за преглед на цената; поръчка или плащане не се извършва.');
  }

  function applyVoucherPreview() {
    const claim = readClaim();
    const entered = voucherInput?.value.trim().toUpperCase() || '';
    if (!claim || entered !== claim.code) {
      setVoucherStatus('That code is not valid in this browser. Earn one in the challenge first.', 'Този код не е наличен в този браузър. Първо спечели ваучер в играта.', true);
      return;
    }

    renderDiscountPrices();
    const selectedService = serviceSelect?.value || '';
    const basePrice = servicePrices[selectedService];
    if (basePrice) {
      const discounted = Math.round(basePrice * 100 * 0.8) / 100;
      setVoucherStatus(`Code accepted: ${formatPrice(basePrice)} → ${formatPrice(discounted)} for ${selectedService}. Preview only; checkout is unavailable.`, `Кодът е приет: ${formatPrice(basePrice)} → ${formatPrice(discounted)} за ${selectedService}. Само преглед; плащането не е свързано.`);
    } else {
      setVoucherStatus('Code accepted. Choose a service to see its 20% discount preview. Checkout is unavailable.', 'Кодът е приет. Избери услуга, за да видиш цената с 20% отстъпка. Плащането не е свързано.');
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
    try {
      await navigator.clipboard.writeText(claim.code);
      setBilingual(copyStatus, 'Copied to clipboard.', 'Кодът е копиран.');
    } catch (error) {
      setBilingual(copyStatus, 'Select the code and copy it manually.', 'Маркирай кода и го копирай ръчно.');
    }
  });

  const existingClaim = readClaim();
  if (existingClaim) {
    renderDiscountPrices();
    showVoucher(existingClaim);
    setBilingual(bonusMessage, 'Your one-time voucher is saved in this browser. You can keep practicing.', 'Еднократният ти ваучер е запазен в този браузър. Можеш да продължиш да тренираш.');
    setVoucherStatus('Enter your saved code for a 20% price preview. Checkout is unavailable.', 'Въведи запазения си код, за да видиш цената с 20% отстъпка. Плащането не е свързано.');
  }

  window.addEventListener('vyrexel:bonus-finished', (event) => {
    const average = Number(event.detail?.average);
    if (Number.isFinite(average)) awardVoucher(average);
  });
})();
