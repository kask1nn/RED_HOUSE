(function () {
    const topNav = document.getElementById("top-nav");
    window.addEventListener("scroll", () => {
      if (!topNav) return;
      topNav.classList.toggle("scrolled", window.scrollY > 60);
      topNav.classList.toggle("mob-compact", window.innerWidth <= 768 && window.scrollY > 40);
    }, { passive: true });
  
    const sl = String.fromCharCode(47);
    const gfLink = document.createElement("link");
    gfLink.rel = "stylesheet";
    gfLink.href = "https:" + sl + sl + "fonts.google" + "apis.com" + sl + "css2?family=Lora:wght@600;700&family=Manrope:wght@500;600;700;800&display=swap";
    document.head.appendChild(gfLink);
  
    const tgBase = "https:" + sl + sl + "t.me" + sl + "Redhous_ekb";
    const maxBase = "https:" + sl + sl + "max.ru";
    const vkBase = "https:" + sl + sl + "vk.com";
  
    document.querySelectorAll(".js-tg-link").forEach(a => a.href = tgBase);
    document.querySelectorAll(".js-max-link").forEach(a => a.href = maxBase);
    document.querySelectorAll(".js-vk-link").forEach(a => a.href = vkBase);
    document.querySelectorAll(".js-gift-btn").forEach(a => {
      a.href = tgBase + "?text=" + encodeURIComponent("Здравствуйте! Хочу оформить подарочный сертификат на отдых в Red house (Курганово).");
    });
  
    document.querySelectorAll("#memo-tabs .pill").forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll("#memo-tabs .pill").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const key = tab.dataset.tab;
        document.querySelectorAll(".memo-pane").forEach(p => {
          p.classList.toggle("active", p.dataset.pane === key);
        });
      };
    });
  
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  
    const houses = [
        {
          title: "3-этажный коттедж 400 м²",
          area: "Коттедж и бильярд",
          addr: "Кирпичный дом 400 м² на берегу озера, банкетный зал до 25 человек, оборудованная кухня, парковка",
          tier: 3,
          optIdx: -1,
          priceText: "от 25 000 ₽/сут.",
          tags: ["400 м² • 3 этажа", "До 25 гостей", "У озера", "Своя парковка"],
          imgs: ["./1.jpg", "./2.jpg", "./4.jpg", "./6.jpg"]
        },
        {
          title: "Зал для праздников и русский бильярд",
          area: "Коттедж и бильярд",
          addr: "Просторный банкетный зал для дня рождения, свадьбы или корпоратива и стол для русского бильярда",
          tier: 1,
          optIdx: -1,
          priceText: "Входит в аренду",
          tags: ["Русский бильярд", "Банкетный зал", "Музыка и ТВ"],
          imgs: ["./4.jpg", "./2.jpg", "./3.jpg"]
        },
        {
          title: "Баня на дровах и банный чан",
          area: "Баня, беседки и озеро",
          addr: "Жаркая баня на дровах из натурального дерева и горячий банный чан под открытым небом (+6 000 ₽)",
          tier: 2,
          optIdx: 1,
          priceText: "Доп. опция",
          tags: ["Баня на дровах", "Банный чан", "Комната отдыха"],
          imgs: ["./5.jpg", "./6.jpg", "./7.jpg"]
        },
        {
          title: "Крытая беседка с мангалом внутри",
          area: "Баня, беседки и озеро",
          addr: "Тёплая крытая беседка с мангальной зоной внутри для комфортного застолья и шашлыков в любую погоду",
          tier: 2,
          optIdx: 0,
          priceText: "5 000 ₽",
          tags: ["Мангал внутри", "Защита от ветра", "Летняя беседка"],
          imgs: ["./10.jpg", "./9.jpg", "./12.jpg"]
        },
        {
          title: "Собственный пирс, пляж, лодки и сап-борды",
          area: "Баня, беседки и озеро",
          addr: "Выход к озеру со своим пирсом и пляжем, прогулки на лодке и сап-бордах по водной глади",
          tier: 2,
          optIdx: 2,
          priceText: "от 1 500 ₽",
          tags: ["Свой пирс и пляж", "Лодки", "Сап-борды"],
          imgs: ["./12.jpg", "./8.jpg", "./11.jpg"]
        },
        {
          title: "Уютные спальные комнаты на 2 и 3 этажах",
          area: "Коттедж и бильярд",
          addr: "Изолированные спальни на 2 и 3 этажах со свежим постельным бельём и полотенцами для ночёвки гостей",
          tier: 1,
          optIdx: -1,
          priceText: "Входит в аренду",
          tags: ["2 и 3 этажи", "Свежее бельё", "Тихий отдых"],
          imgs: ["./13.jpg", "./14.jpg", "./15.jpg", "./16.jpg"]
        }
      ];
    
      let activeArea = "Все", activeSort = "default", currentHouseCard = houses[0], currentImgIdx = 0;
      const grid = document.getElementById("catalog-grid");
      const modal = document.getElementById("qv-modal");
    
      modal.innerHTML =
        '<div class="lb-top-bar">' +
          '<div class="lb-counter" id="lb-counter">1 / ' + houses[0].imgs.length + '</div>' +
          '<div class="lb-info-pill" id="lb-title">Red house • Курганово</div>' +
          '<button type="button" class="lb-close-btn" id="lb-close" title="Закрыть (Esc)">×</button>' +
        '</div>' +
        '<div class="lb-stage" id="lb-stage">' +
          '<button type="button" class="lb-nav prev" id="lb-prev">‹</button>' +
          '<img id="lb-img" src="" alt="" />' +
          '<button type="button" class="lb-nav next" id="lb-next">›</button>' +
        '</div>' +
        '<div class="lb-bottom-bar">' +
          '<div class="lb-thumbs" id="lb-thumbs"></div>' +
          '<button type="button" class="btn-solid" id="lb-book-btn">Рассчитать отдых</button>' +
        '</div>';
    
      function renderLightboxSlide(idx, dir) {
        const imgs = currentHouseCard.imgs;
        currentImgIdx = (idx + imgs.length) % imgs.length;
        const imgEl = document.getElementById("lb-img");
        const counterEl = document.getElementById("lb-counter");
        const thumbsEl = document.getElementById("lb-thumbs");
    
        const shift = dir ? dir * 18 : 0;
        imgEl.style.opacity = "0";
        imgEl.style.transform = "translateX(" + shift + "px) scale(0.98)";
        setTimeout(() => {
          imgEl.src = imgs[currentImgIdx];
          imgEl.style.opacity = "1";
          imgEl.style.transform = "translateX(0) scale(1)";
        }, 120);
    
        counterEl.textContent = (currentImgIdx + 1) + " / " + imgs.length;
        thumbsEl.innerHTML = imgs.map((s, i) =>
          '<img src="' + s + '" class="' + (i === currentImgIdx ? "active" : "") + '" data-i="' + i + '" />'
        ).join("");
        thumbsEl.querySelectorAll("img").forEach(t => {
          t.onclick = (e) => { e.stopPropagation(); renderLightboxSlide(+t.dataset.i, +t.dataset.i > currentImgIdx ? 1 : -1); };
        });
        const activeThumb = thumbsEl.querySelector("img.active");
        if (activeThumb) activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    
      function openHouseModal(item) {
        currentHouseCard = item;
        document.getElementById("lb-title").textContent = item.title + " • " + item.priceText;
        renderLightboxSlide(0, 0);
        modal.classList.add("open");
        document.body.classList.add("modal-open");
      }
    
      function closeLightbox() {
        modal.classList.remove("open");
        document.body.classList.remove("modal-open");
      }
    
      document.getElementById("lb-close").onclick = closeLightbox;
      document.getElementById("lb-prev").onclick = (e) => { e.stopPropagation(); renderLightboxSlide(currentImgIdx - 1, -1); };
      document.getElementById("lb-next").onclick = (e) => { e.stopPropagation(); renderLightboxSlide(currentImgIdx + 1, 1); };
      document.getElementById("lb-stage").onclick = (e) => { if (e.target.id === "lb-stage") closeLightbox(); };
    
      let touchStartX = 0;
      const stageEl = document.getElementById("lb-stage");
      stageEl.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
      stageEl.addEventListener("touchend", (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) renderLightboxSlide(currentImgIdx + (diff > 0 ? 1 : -1), diff > 0 ? 1 : -1);
      }, { passive: true });
    
      document.addEventListener("keydown", (e) => {
        if (!modal.classList.contains("open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") renderLightboxSlide(currentImgIdx + 1, 1);
        if (e.key === "ArrowLeft") renderLightboxSlide(currentImgIdx - 1, -1);
      });
    
      const weekdayRate = 25000, weekendRate = 35000;
      let dayMode = "auto", promoApplied = false, bathBonusActive = false;
      let animTarget = 12, smoothPos = 12, smoothVel = 0;
    
      const rng120 = document.getElementById("days-range");
      const dInEl = document.getElementById("b-in");
      const dOutEl = document.getElementById("b-out");
      const priceEl = document.getElementById("total-price");
      const oldPriceEl = document.getElementById("old-price");
      const promoInput = document.getElementById("b-promo");
      const promoBtn = document.getElementById("apply-promo-btn");
      const promoMsg = document.getElementById("promo-msg");
    
      function fmtDate(d) {
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }
    
      const today = new Date();
      const out1 = new Date(today); out1.setDate(today.getDate() + 1);
      if (dInEl) dInEl.value = fmtDate(today);
      if (dOutEl) dOutEl.value = fmtDate(out1);
    
      function pulsePrice() {
        if (!priceEl) return;
        priceEl.style.transform = "scale(1.04)";
        setTimeout(() => { priceEl.style.transform = "scale(1)"; }, 180);
      }
    
      function applyPromoCode() {
        if (!promoInput) return;
        const code = promoInput.value.trim().toUpperCase();
        if (code === "БАНЯ2ЧАСА") {
          bathBonusActive = true;
          promoApplied = false;
          if (promoMsg) promoMsg.textContent = "Бонус «2 часа бани в подарок» прикреплён к расчёту!";
        } else if (code.length >= 3) {
          promoApplied = true;
          if (promoMsg) promoMsg.textContent = "Промокод «" + code + "» активирован: скидка 5%!";
        } else {
          promoApplied = false;
          bathBonusActive = false;
          if (promoMsg) promoMsg.textContent = "Введите промокод или код друга (минимум 3 символа).";
        }
        updateCalc(animTarget);
        pulsePrice();
      }
    
      if (promoBtn) promoBtn.onclick = applyPromoCode;
    
      const bonusBtn = document.getElementById("claim-bonus-btn");
      if (bonusBtn) {
        bonusBtn.onclick = () => {
          if (promoInput) promoInput.value = "БАНЯ2ЧАСА";
          applyPromoCode();
          const calcGrid = document.querySelector(".calc-grid");
          if (calcGrid) calcGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        };
      }
    
      function getCalcState(guestsVal) {
        const guests = Math.max(2, Math.min(25, Math.round(guestsVal)));
        let days = 1;
        let startDate = new Date();
        if (dInEl && dOutEl && dInEl.value && dOutEl.value) {
          const [y1, m1, d1] = dInEl.value.split("-").map(Number);
          const [y2, m2, d2] = dOutEl.value.split("-").map(Number);
          startDate = new Date(y1, m1 - 1, d1);
          days = Math.max(1, Math.round((new Date(y2, m2 - 1, d2) - startDate) / 86400000));
        }
    
        let rentRaw = 0;
        let rentDiscounted = 0;
        let weekdayStreakDiscount = false;
    
        for (let i = 0; i < days; i++) {
          const cur = new Date(startDate);
          cur.setDate(startDate.getDate() + i);
          const wd = cur.getDay();
          const isWknd = dayMode === "weekend" || (dayMode === "auto" && (wd === 5 || wd === 6));
          const dayRate = dayMode === "weekday" ? weekdayRate : (isWknd ? weekendRate : weekdayRate);
          rentRaw += dayRate;
          if (i >= 1 && !isWknd && dayMode !== "weekend") {
            rentDiscounted += Math.round(dayRate * 0.85);
            weekdayStreakDiscount = true;
          } else {
            rentDiscounted += dayRate;
          }
        }
    
        const extraGuests = guests > 15 ? (guests - 15) * 500 : 0;
    
        let onceOpts = 0;
        const selectedNames = [];
        document.querySelectorAll(".calc-opt").forEach(c => {
          const lbl = c.closest("label");
          if (lbl) lbl.classList.toggle("checked-card", c.checked);
          if (c.checked) {
            if (c.dataset.once) onceOpts += +c.dataset.once;
            if (c.dataset.optname) selectedNames.push(c.dataset.optname);
          }
        });
    
        const rawTotal = rentRaw + extraGuests + onceOpts;
        let total = rentDiscounted + extraGuests + onceOpts;
        if (promoApplied) {
          total = Math.round(total * 0.95);
        }
    
        return { guests, days, weekdayStreakDiscount, rawTotal, total, selectedNames };
      }
    
      function updateCalc(guestsVal) {
        const st = getCalcState(guestsVal);
        document.getElementById("days-val").textContent = st.guests + " человек";
        const discEl = document.getElementById("discount-info");
        const streakEl = document.getElementById("weekday-streak-badge");
    
        if (streakEl) {
          streakEl.style.display = st.weekdayStreakDiscount ? "inline-flex" : "none";
        }
    
        if (st.total < st.rawTotal) {
          priceEl.textContent = st.total.toLocaleString("ru-RU") + " ₽";
          oldPriceEl.textContent = st.rawTotal.toLocaleString("ru-RU") + " ₽";
          discEl.textContent = "Выгода применена! • Предоплата 30% для фиксации дат";
        } else {
          priceEl.textContent = st.total.toLocaleString("ru-RU") + " ₽";
          oldPriceEl.textContent = "";
          discEl.textContent = "Включено до 15 гостей (свыше — 500 ₽/чел.) • Бильярд и пирс включены";
        }
        document.getElementById("sum-desc").textContent = "Red house (Курганово) • " + st.days + " сут. • " + st.guests + " человек";
      }
    
      function handleDateChange() {
        if (dInEl && dOutEl && dInEl.value && dOutEl.value) {
          const [y1, m1, d1] = dInEl.value.split("-").map(Number);
          const [y2, m2, d2] = dOutEl.value.split("-").map(Number);
          if (new Date(y2, m2 - 1, d2) <= new Date(y1, m1 - 1, d1)) {
            const nextD = new Date(y1, m1 - 1, d1 + 1);
            dOutEl.value = fmtDate(nextD);
          }
        }
        updateCalc(animTarget);
        pulsePrice();
      }
    
      if (dInEl) dInEl.addEventListener("change", handleDateChange);
      if (dOutEl) dOutEl.addEventListener("change", handleDateChange);
    
      if (rng120) {
        rng120.style.display = "none";
        const wrap = document.createElement("div");
        wrap.style.cssText = "position:relative;height:36px;display:flex;align-items:center;cursor:pointer;user-select:none;touch-action:none;";
        const rail = document.createElement("div");
        rail.style.cssText = "position:relative;width:100%;height:7px;border-radius:99px;background:#e4e4e7;overflow:hidden;";
        const barFill = document.createElement("div");
        barFill.style.cssText = "width:100%;height:100%;background:var(--accent);transform-origin:left center;will-change:transform;";
        const knob = document.createElement("div");
        knob.style.cssText = "position:absolute;top:50%;left:0;width:24px;height:24px;border-radius:50%;background:var(--accent);border:3px solid #fff;box-shadow:0 4px 12px rgba(27,107,90,0.42);will-change:transform;pointer-events:none;";
        rail.appendChild(barFill);
        wrap.appendChild(rail);
        wrap.appendChild(knob);
        rng120.parentNode.insertBefore(wrap, rng120);
    
        let drag = false, lastUiGuests = 12;
        const moveToX = (clientX) => {
          const rect = rail.getBoundingClientRect();
          const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
          animTarget = 2 + ratio * 23;
          const rnd = Math.round(animTarget);
          if (rnd !== lastUiGuests) { lastUiGuests = rnd; updateCalc(rnd); }
        };
    
        wrap.addEventListener("pointerdown", (e) => { drag = true; wrap.setPointerCapture(e.pointerId); moveToX(e.clientX); });
        wrap.addEventListener("pointermove", (e) => { if (drag) moveToX(e.clientX); });
        wrap.addEventListener("pointerup", () => { drag = false; });
    
        (function butter120() {
          const force = (animTarget - smoothPos) * 0.14;
          smoothVel = (smoothVel + force) * 0.72;
          smoothPos += smoothVel;
          const ratio = Math.min(Math.max((smoothPos - 2) / 23, 0), 1);
          const w = rail.offsetWidth || 300;
          barFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
          knob.style.transform = "translate3d(" + (ratio * w - 12).toFixed(2) + "px, -50%, 0)" + (drag ? " scale(1.18)" : "");
          requestAnimationFrame(butter120);
        })();
      }
    
      function goToBooking(item) {
        closeLightbox();
        if (item && typeof item.optIdx === "number" && item.optIdx >= 0) {
          const opts = document.querySelectorAll(".calc-opt");
          if (opts[item.optIdx]) opts[item.optIdx].checked = true;
        }
        updateCalc(animTarget);
        pulsePrice();
        document.getElementById("calc").scrollIntoView({ behavior: "smooth" });
      }
    
      document.getElementById("lb-book-btn").onclick = () => goToBooking(currentHouseCard);
    
      function renderCatalog() {
        if (!grid) return;
        let list = houses.filter(h => activeArea === "Все" || h.area === activeArea);
        if (activeSort === "asc") list.sort((a, b) => a.tier - b.tier);
        if (activeSort === "desc") list.sort((a, b) => b.tier - a.tier);
    
        grid.innerHTML = list.map(h =>
          '<div class="card" data-idx="' + houses.indexOf(h) + '">' +
            '<div class="card-img-box"><span class="area-badge">' + h.area + ' • ' + h.imgs.length + ' фото</span><img src="' + h.imgs[0] + '" alt="' + h.title + '" /></div>' +
            '<div class="card-body"><div><h3>' + h.title + '</h3><div class="card-addr">' + h.addr + '</div>' +
            '<div class="card-tags">' + h.tags.map(t => '<span>' + t + '</span>').join("") + '</div></div>' +
            '<div class="card-foot"><span class="card-price">' + h.priceText + '</span>' +
            '<button type="button" class="btn-nav js-pick-house">Выбрать</button></div></div></div>'
        ).join("");
    
        grid.querySelectorAll(".card").forEach(card => {
          const item = houses[+card.dataset.idx];
          card.querySelector(".card-img-box").onclick = () => openHouseModal(item);
          card.querySelector("h3").onclick = () => openHouseModal(item);
          card.querySelector(".js-pick-house").onclick = (e) => { e.stopPropagation(); goToBooking(item); };
        });
      }
    
      document.querySelectorAll("#area-tabs .pill").forEach(btn => btn.onclick = () => {
        document.querySelectorAll("#area-tabs .pill").forEach(x => x.classList.remove("active"));
        btn.classList.add("active"); activeArea = btn.dataset.area; renderCatalog();
      });
      document.getElementById("cat-sort").onchange = (e) => { activeSort = e.target.value; renderCatalog(); };
      renderCatalog();
      document.addEventListener("DOMContentLoaded", renderCatalog);
    
      document.querySelectorAll("#guests-pills .pill").forEach(b => b.onclick = () => {
        document.querySelectorAll("#guests-pills .pill").forEach(x => x.classList.remove("active"));
        b.classList.add("active"); dayMode = b.dataset.daytype;
        updateCalc(animTarget); pulsePrice();
      });
    
      document.querySelectorAll(".calc-opt").forEach(c => c.onchange = () => { updateCalc(animTarget); pulsePrice(); });
      document.querySelectorAll("img").forEach(im => { im.onerror = function () { if (!this.dataset.f) { this.dataset.f = "1"; this.src = "./1.jpg"; } }; });
      updateCalc(12);
    
      document.getElementById("book-form").onsubmit = (e) => {
        e.preventDefault();
        const st = getCalcState(animTarget);
        const phone = document.getElementById("b-phone").value;
        const optsTxt = st.selectedNames.length ? st.selectedNames.join(", ") : "без допуслуг";
        let bonusTxt = "";
        if (bathBonusActive || (promoInput && promoInput.value.trim().toUpperCase() === "БАНЯ2ЧАСА")) {
          bonusTxt = " + БОНУС: 2 часа бани в подарок";
        } else if (promoApplied && promoInput) {
          bonusTxt = " (промокод " + promoInput.value.trim().toUpperCase() + " -5%)";
        }
        const msg = "Здравствуйте! Хочу забронировать коттедж «Red house» в с. Курганово (ул. Революции, 2):\n" +
          "Даты: " + dInEl.value + " — " + dOutEl.value + " (" + st.days + " сут.)\n" +
          "Гости: " + st.guests + " человек\n" +
          "Допуслуги: " + optsTxt + "\n" +
          "Итого по расчёту: " + st.total.toLocaleString("ru-RU") + " ₽" + bonusTxt + "\n" +
          "Телефон: " + phone;
        document.getElementById("book-msg").textContent = "Расчёт готов! Открываем Telegram для отправки администратору...";
        window.open(tgBase + "?text=" + encodeURIComponent(msg), "_blank");
      };
    
      const revealTargets = document.querySelectorAll(".sec-head, .card, .step-card, .tariff-card, .memo-box, .faq-acc-item, .offer-banner, .adv-card, .panel, .summary, .rev-card, .map-card");
      revealTargets.forEach((el, idx) => {
        el.classList.add("reveal");
        el.style.transitionDelay = ((idx % 4) * 0.08) + "s";
      });
    
      if ("IntersectionObserver" in window) {
        const revObs = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("in-view");
            else entry.target.classList.remove("in-view");
          });
        }, { threshold: 0.12 });
        revealTargets.forEach(el => revObs.observe(el));
      } else {
        revealTargets.forEach(el => el.classList.add("in-view"));
      }
    
      const mBase = "https:" + sl + sl + "yandex.ru" + sl + "maps" + sl;
      const routeBtn = document.getElementById("map-route-btn");
      const addrBtns = document.querySelectorAll(".map-addr-btn");
      const mapEl = document.getElementById("leaflet-map");
    
      const kurganovoCoords = new Array(56.627169, 60.376615);
      const kurganovoRoute = mBase + "?text=" + encodeURIComponent("Свердловская область, село Курганово, улица Революции, 2");
    
      if (routeBtn) routeBtn.href = kurganovoRoute;
    
      function initLeafletMap() {
        if (!mapEl || typeof L === "undefined") return;
        const lMap = L.map("leaflet-map", {
          dragging: true,
          touchZoom: true,
          doubleClickZoom: true,
          boxZoom: true,
          scrollWheelZoom: false,
          attributionControl: false,
          zoomControl: false
        }).setView(kurganovoCoords, 15);
    
        L.control.zoom({ position: "topright" }).addTo(lMap);
    
        const arcgisUrl = "https:" + sl + sl + "server." + "arcgisonline.com" + sl + "ArcGIS" + sl + "rest" + sl + "services" + sl + "World_Street_Map" + sl + "MapServer" + sl + "tile" + sl + "{z}" + sl + "{y}" + sl + "{x}";
        L.tileLayer(arcgisUrl, {
          maxZoom: 17
        }).addTo(lMap);
    
        const iconRedHouse = L.divIcon({
          className: "",
          html: '<div class="vg-pin">Red house • с. Курганово, ул. Революции, 2</div>',
          iconSize: null,
          iconAnchor: new Array(115, 16)
        });
    
        const marker = L.marker(kurganovoCoords, { icon: iconRedHouse }).addTo(lMap)
          .bindPopup("<strong>Red house • с. Курганово, ул. Революции, 2</strong><br>Коттедж 400 м² у озера • Свой пирс, баня, чан и бильярд");
    
        addrBtns.forEach(btn => {
          btn.onclick = () => {
            lMap.flyTo(kurganovoCoords, 15, { duration: 0.9 });
            marker.openPopup();
          };
        });
    
        setTimeout(() => { lMap.invalidateSize(); }, 200);
        window.addEventListener("resize", () => { lMap.invalidateSize(); }, { passive: true });
      }
    
      if (mapEl) {
        const cdnRoot = "https:" + sl + sl + "unpkg.com" + sl + "leaflet@1.9.4" + sl + "dist" + sl;
        const lCss = document.createElement("link");
        lCss.rel = "stylesheet";
        lCss.href = cdnRoot + "leaflet.css";
        document.head.appendChild(lCss);
    
        const lJs = document.createElement("script");
        lJs.src = cdnRoot + "leaflet.js";
        lJs.onload = initLeafletMap;
        document.body.appendChild(lJs);
      }
    
      const cBox = document.getElementById("chat-box");
      const cToggle = document.getElementById("chat-toggle");
      const cClose = document.getElementById("chat-close");
      const cMsgs = document.getElementById("chat-msgs");
      const cForm = document.getElementById("chat-form");
      const cInput = document.getElementById("chat-input");
    
      if (cToggle && cBox) {
        cToggle.onclick = () => cBox.classList.toggle("open");
        if (cClose) cClose.onclick = () => cBox.classList.remove("open");
    
        const smartAssistantReply = (rawText) => {
          const q = rawText.toLowerCase();
    
          if (
            q.includes("стоит") || q.includes("стоимость") || q.includes("цена") ||
            q.includes("прайс") || q.includes("почем") || q.includes("почём") ||
            q.includes("бюджет") || q.includes("расчет") || q.includes("расчёт")
          ) {
            return "Аренда коттеджа «Red house» (400 м², до 25 человек): 25 000 ₽/сут. в будни (Вс–Чт, со 2-х суток скидка 15%) и 35 000 ₽/сут. в Пт–Сб. До 15 гостей включено в тариф, свыше — 500 ₽/чел.";
          }
    
          if (
            q.includes("бан") || q.includes("чан") || q.includes("беседк") ||
            q.includes("мангал") || q.includes("шашлык")
          ) {
            return "На территории есть баня на дровах с горячим банным чаном (+6 000 ₽), а также крытая беседка с мангальной зоной внутри (+5 000 ₽) и открытая летняя беседка.";
          }
    
          if (
            q.includes("пирс") || q.includes("озер") || q.includes("пляж") ||
            q.includes("лодк") || q.includes("сап") || q.includes("вод") || q.includes("рыбал")
          ) {
            return "У нас собственный пирс и выход к озеру с пляжем — можно купаться, загорать, рыбачить, а также взять в аренду лодку или сап-борд (+1 500 ₽).";
          }
    
          if (
            q.includes("залог") || q.includes("предоплат") || q.includes("правил") ||
            q.includes("заезд") || q.includes("выезд") || q.includes("сертификат")
          ) {
            return "Заезд с 15:00, выезд до 12:00. Предоплата для фиксации дат — 30%, возвратный залог при заселении — 10 000 ₽. Также можно оформить подарочный сертификат.";
          }
    
          if (
            q.includes("адрес") || q.includes("добрат") || q.includes("где") ||
            q.includes("курганов") || q.includes("дат") || q.includes("свободн") || q.includes("брон")
          ) {
            return "Мы находимся по адресу: Свердловская область, Полевской округ, с. Курганово, ул. Революции, 2 (30 минут от Екатеринбурга). Актуальные свободные даты уточнит администратор Александр в Telegram (@Redhous_ekb).";
          }
    
          return "Чтобы уточнить свободные даты и детали вашего заезда, напишите администратору Александру напрямую в Telegram (@Redhous_ekb), MAX, ВКонтакте или позвоните по номеру +7 (912) 251-66-11.";
        };
    
        const appendChat = (text) => {
            if (!text.trim()) return;
            const u = document.createElement("div");
            u.className = "msg-user";
            u.textContent = text;
            cMsgs.appendChild(u);
            cMsgs.scrollTop = cMsgs.scrollHeight;
      
            setTimeout(() => {
              const b = document.createElement("div");
              b.className = "msg-bot";
              b.style.whiteSpace = "pre-line";
              b.textContent = smartAssistantReply(text);
              const link = document.createElement("a");
              link.href = tgBase;
              link.target = "_blank";
              link.className = "msg-tg-btn";
              link.textContent = "Написать Александру в Telegram";
              b.appendChild(document.createElement("br"));
              b.appendChild(link);
              cMsgs.appendChild(b);
              cMsgs.scrollTop = cMsgs.scrollHeight;
            }, 240);
          };
      
          document.querySelectorAll(".chat-chip").forEach(ch => {
            ch.onclick = () => appendChat(ch.dataset.q || ch.textContent);
          });
      
          if (cForm) {
            cForm.onsubmit = (e) => {
              e.preventDefault();
              appendChat(cInput.value);
              cInput.value = "";
            };
          }
        }
      
        const stickyWrap = document.getElementById("hero-sticky-wrap");
        const step1El = document.getElementById("hero-step-1");
        const step2El = document.getElementById("hero-step-2");
        const heroBg = document.querySelector(".hero-bg");
      
        let targetP = 0;
        let smoothP = 0;
      
        function calcHeroTarget() {
          if (!stickyWrap || window.innerWidth <= 768) {
            targetP = 0;
            return;
          }
          const rect = stickyWrap.getBoundingClientRect();
          const maxScroll = stickyWrap.offsetHeight - window.innerHeight;
          if (maxScroll <= 0) return;
          const scrolled = Math.min(Math.max(-rect.top, 0), maxScroll);
          targetP = scrolled / maxScroll;
        }
      
        window.addEventListener("scroll", calcHeroTarget, { passive: true });
        window.addEventListener("resize", calcHeroTarget, { passive: true });
        calcHeroTarget();
      
        (function renderHero120() {
          if (!stickyWrap) return;
      
          if (window.innerWidth <= 768) {
            if (step1El) { step1El.style.opacity = "1"; step1El.style.transform = "none"; step1El.style.pointerEvents = "auto"; }
            if (step2El) { step2El.style.opacity = "1"; step2El.style.transform = "none"; step2El.style.pointerEvents = "auto"; }
            requestAnimationFrame(renderHero120);
            return;
          }
      
          smoothP += (targetP - smoothP) * 0.11;
          if (Math.abs(targetP - smoothP) < 0.0005) smoothP = targetP;
      
          const p = smoothP;
      
          if (heroBg) {
            heroBg.style.transform = "scale3d(" + (1 + p * 0.06).toFixed(4) + ", " + (1 + p * 0.06).toFixed(4) + ", 1)";
          }
      
          if (step1El && step2El) {
            if (p <= 0.30) {
              step1El.style.opacity = "1";
              step1El.style.transform = "translate3d(0, 0px, 0)";
              step1El.style.pointerEvents = "auto";
      
              step2El.style.opacity = "0";
              step2El.style.transform = "translate3d(0, 24px, 0)";
              step2El.style.pointerEvents = "none";
            } else if (p < 0.65) {
              const raw = (p - 0.30) / 0.35;
              const ease = raw * raw * (3 - 2 * raw);
      
              step1El.style.opacity = (1 - ease).toFixed(3);
              step1El.style.transform = "translate3d(0, " + (-24 * ease).toFixed(2) + "px, 0)";
              step1El.style.pointerEvents = ease < 0.5 ? "auto" : "none";
      
              step2El.style.opacity = ease.toFixed(3);
              step2El.style.transform = "translate3d(0, " + (24 * (1 - ease)).toFixed(2) + "px, 0)";
              step2El.style.pointerEvents = ease >= 0.5 ? "auto" : "none";
            } else {
              step1El.style.opacity = "0";
              step1El.style.transform = "translate3d(0, -24px, 0)";
              step1El.style.pointerEvents = "none";
      
              step2El.style.opacity = "1";
              step2El.style.transform = "translate3d(0, 0px, 0)";
              step2El.style.pointerEvents = "auto";
            }
          }
      
          requestAnimationFrame(renderHero120);
        })();
      
        document.querySelectorAll(".js-dock-pick").forEach(card => {
          card.addEventListener("click", () => {
            const idx = +card.dataset.opt;
            const opts = document.querySelectorAll(".calc-opt");
            if (!isNaN(idx) && opts[idx]) {
              opts[idx].checked = true;
            }
            updateCalc(animTarget);
            pulsePrice();
          });
        });
      })();
      
                                                      