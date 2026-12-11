(function () {
  "use strict";
  const D = window.REPAIR_DATA;
  const DEVICES = window.REPAIR_DEVICES;
  let V = DEVICES[0]; // 현재 기기 (아이폰/갤럭시/아이패드)
  const $ = (id) => document.getElementById(id);
  const won = (n) => n.toLocaleString("ko-KR") + "원";
  const man = (n) => (n % 10000 === 0 ? n / 10000 + "만원" : won(n));
  const photo = (m, cls) => m.img ? `<img class="${cls}" src="assets/phones/${m.img}.webp" alt="" loading="lazy" decoding="async">` : "";

  const state = { series: "all", query: "", model: null, repair: V.repairs[0].id };

  // ---------- 기기 선택 ----------
  function renderDevices() {
    const el = $("device-tabs"); if (!el) return;
    el.innerHTML = DEVICES.map((d) =>
      `<button type="button" role="tab" class="device-tab" data-device="${d.id}" aria-selected="${d.id === V.id}">${d.label}</button>`).join("");
  }

  function setDevice(id) {
    const next = DEVICES.find((d) => d.id === id); if (!next) return;
    V = next;
    state.series = "all"; state.query = ""; state.model = null;
    if (!V.repairs.some((r) => r.id === state.repair)) state.repair = V.repairs[0].id;
    $("model-search").value = "";
    $("model-search").placeholder = "모델 검색 (" + V.searchHint + ")";
    document.querySelectorAll('[data-bind="device-label"]').forEach((e) => (e.textContent = V.label));
    document.body.dataset.device = V.id;
    renderDevices(); renderChips(); renderModels(); renderQuote();
  }

  // ---------- 공통 바인딩 ----------
  function bindStatic() {
    const s = D.shop;
    document.querySelectorAll('[data-bind="shop-name"]').forEach((el) => (el.textContent = s.name));
    document.querySelectorAll('[data-bind="vat"]').forEach((el) => (el.textContent = D.vatNotice));
    document.querySelectorAll('[data-bind="disclaimer"]').forEach((el) => (el.textContent = D.disclaimer));
    document.querySelectorAll('[data-bind="shop-meta"]').forEach((el) => {
      el.textContent = [s.hours, s.address].filter(Boolean).join(" · ");
    });
    const draft = document.querySelector('[data-bind="draft"]');
    if (D.draft && draft) draft.hidden = false;

    const tel = s.phone.replace(/[^0-9+]/g, "");
    $("btn-call").href = "tel:" + tel;
    $("btn-sms").href = "sms:" + tel;
    // 카톡: 채널 주소가 있으면 바로 연결, 없고 개인 ID만 있으면 "카톡 ID 복사" 버튼
    const kb = $("btn-kakao");
    if (s.kakao) { kb.href = s.kakao; kb.hidden = false; }
    else if (s.kakaoId) {
      kb.removeAttribute("target"); kb.removeAttribute("rel");
      kb.setAttribute("role", "button");
      kb.querySelector("span").textContent = "카톡 ID";
      kb.hidden = false;
      kb.addEventListener("click", (e) => { e.preventDefault(); copyKakaoId(); });
    }

    $("perks").innerHTML = D.perks.map((p) => `<li>${p}</li>`).join("");
    renderVisit();
  }

  // ---------- 오시는 길 · 주차 ----------
  function renderVisit() {
    const s = D.shop, el = $("visit-info"); if (!el) return;
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
    const rows = [
      ["주소", s.address],
      ["영업시간", s.hours],
      ["전화", s.phone && `<a href="tel:${s.phone.replace(/[^0-9+]/g, "")}">${esc(s.phone)}</a>`, true],
      ["카톡 ID", s.kakaoId && `${esc(s.kakaoId)} <button type="button" class="visit__copy" data-copy-kakao>복사</button>`, true],
    ].filter((r) => r[1]);
    el.innerHTML = rows.map(([k, v, raw]) => `<div class="visit__row"><dt>${k}</dt><dd>${raw ? v : esc(v)}</dd></div>`).join("");
    const pk = $("visit-parking");
    if (pk) { pk.innerHTML = (s.parking || []).map((p) => `<li>${esc(p)}</li>`).join(""); pk.closest(".visit__parking").hidden = !(s.parking || []).length; }
    const map = $("visit-map");
    if (map) { if (s.mapQuery) map.href = "https://map.naver.com/p/search/" + encodeURIComponent(s.mapQuery); else map.hidden = true; }
    const ex = $("visit-extras"); if (ex) { ex.textContent = s.extras || ""; ex.hidden = !s.extras; }
  }

  // ---------- STEP 1: 모델 ----------
  function renderChips() {
    const items = [{ id: "all", label: "전체" }, ...V.series];
    $("series-chips").innerHTML = items
      .map((c) => `<button type="button" role="tab" class="chip" data-series="${c.id}" aria-selected="${c.id === state.series}">${c.label}</button>`)
      .join("");
  }

  const norm = (t) => t.toLowerCase().replace(/아이폰|iphone|갤럭시|galaxy|아이패드|ipad|\s/g, "")
    .replace(/프로맥스|promax/g, "promax").replace(/프로/g, "pro")
    .replace(/플러스|\+/g, "plus").replace(/미니/g, "mini").replace(/에어/g, "air").replace(/울트라/g, "ultra").replace(/폴드/g, "fold").replace(/플립/g, "flip").replace(/노트/g, "note");

  function minPrice(m, repair) {
    const vals = Object.values(m[repair || state.repair] || {}).filter((v) => typeof v === "number");
    return vals.length ? Math.min(...vals) : null;
  }

  function renderModels() {
    const q = norm(state.query);
    const list = V.models.filter((m) =>
      (state.series === "all" || m.series === state.series) && (!q || norm(m.name).includes(q)));
    $("model-grid").innerHTML = list.map((m) => {
      const label = m.name.replace(/^(아이폰|갤럭시|아이패드)\s*/, "");
      return `<li><button type="button" class="model-card${m.id === (state.model && state.model.id) ? " is-active" : ""}" data-model="${m.id}">
        ${photo(m, "model-card__img")}
        <span class="model-card__name">${label}</span>
        <span class="model-card__prices">${V.repairs.map((r) => {
          const p = minPrice(m, r.id);
          return `<span class="model-card__price model-card__price--${r.id}${r.id === state.repair ? " is-current" : ""}"><small class="price-tag price-tag--${r.id}">${r.label}</small><span class="model-card__won">${p ? won(p) + "~" : "문의"}</span></span>`;
        }).join("")}</span>
      </button></li>`;
    }).join("");
    $("model-empty").hidden = list.length > 0;
  }

  // ---------- STEP 2~3: 견적 ----------
  function renderQuote() {
    const m = state.model;
    $("quote").hidden = !m;
    if (!m) return;
    $("quote-model").textContent = m.name;
    const qp = $("quote-photo"); if (qp) qp.innerHTML = photo(m, "quote__img");
    $("repair-tabs").innerHTML = V.repairs.map((r) =>
      `<button type="button" role="tab" class="tab" data-repair="${r.id}" aria-selected="${r.id === state.repair}">${r.label}</button>`).join("");
    const r = V.repairs.find((x) => x.id === state.repair);
    $("repair-desc").textContent = r.desc;
    const note = V.notes && (V.notes[state.repair] || V.notes["*"]);
    $("device-note").textContent = note || "";
    $("device-note").hidden = !note;

    const prices = m[state.repair] || {};
    const rows = V.grades.filter((g) => typeof prices[g.id] === "number");
    $("price-list").innerHTML = rows.length
      ? rows.map((g, i) => `<li class="price-card${i === 0 ? " is-featured" : ""}">
          <div class="price-card__info">
            <p class="price-card__grade">${g.label}${g.badge && i === 0 ? ` <span class="badge">${g.badge}</span>` : ""}</p>
            <p class="price-card__sub">${g.sub}</p>
          </div>
          <p class="price-card__price">${won(prices[g.id])}${g.from ? "<small>부터</small>" : ""}</p>
        </li>`).join("")
      : `<li class="price-card price-card--ask">
          <div class="price-card__info"><p class="price-card__grade">가격 문의</p>
          <p class="price-card__sub">부품 시세에 따라 달라요. 문의 주시면 바로 알려드려요.</p></div>
        </li>`;
  }

  function quoteText() {
    const m = state.model, r = V.repairs.find((x) => x.id === state.repair);
    const prices = m[state.repair] || {};
    const parts = V.grades.filter((g) => typeof prices[g.id] === "number").map((g) => `${g.label} ${man(prices[g.id])}${g.from ? "부터" : ""}`);
    const body = parts.length ? parts.join(" / ") + ` (${D.vatNotice})` : "가격 문의 주세요";
    return `[${D.shop.name}] ${m.name} ${r.label} 수리\n${body}\n※ ${D.disclaimer}\n${shareUrl()}`;
  }

  function shareUrl() {
    const u = new URL(location.href);
    u.search = "";
    u.hash = "";
    u.searchParams.set("device", V.id);
    if (state.model) { u.searchParams.set("model", state.model.id); u.searchParams.set("repair", state.repair); }
    return u.toString();
  }

  // ---------- 상태 / URL ----------
  function syncUrl() { try { history.replaceState(null, "", shareUrl()); } catch (e) { /* 미리보기 등 막힌 환경 */ } }

  function selectModel(id, scroll) {
    state.model = V.models.find((m) => m.id === id) || null;
    renderModels(); renderQuote(); syncUrl();
    if (scroll && state.model) $("quote").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function copyKakaoId() {
    copy(D.shop.kakaoId, `카톡 ID "${D.shop.kakaoId}" 복사! 카톡 친구 추가 → ID로 검색에 붙여넣어 주세요.`, 3200);
  }

  async function copy(text, msg, ms) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove();
    }
    const t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(copy._t); copy._t = setTimeout(() => (t.hidden = true), ms || 1800);
  }

  function bindEvents() {
    document.addEventListener("error", (e) => { if (e.target.tagName === "IMG" && e.target.closest(".model-card, #quote-photo")) e.target.remove(); }, true);
    const dt = $("device-tabs");
    if (dt) dt.addEventListener("click", (e) => {
      const b = e.target.closest("[data-device]"); if (!b) return;
      setDevice(b.dataset.device); syncUrl();
    });
    $("series-chips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-series]"); if (!b) return;
      state.series = b.dataset.series; renderChips(); renderModels();
    });
    $("model-search").addEventListener("input", (e) => {
      state.query = e.target.value;
      if (state.query) { state.series = "all"; renderChips(); }
      renderModels();
    });
    $("model-grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-model]"); if (b) selectModel(b.dataset.model, true);
    });
    $("repair-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-repair]"); if (!b) return;
      state.repair = b.dataset.repair; renderQuote(); renderModels(); syncUrl();
    });
    $("quote-back").addEventListener("click", () => {
      $("step-model").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("copy-quote").addEventListener("click", () => copy(quoteText(), "견적 문구를 복사했어요. 문자에 붙여넣기 하세요."));
    document.addEventListener("click", (e) => { if (e.target.closest("[data-copy-kakao]")) copyKakaoId(); });
    $("copy-link").addEventListener("click", () => copy(shareUrl(), "링크를 복사했어요."));
  }

  function init() {
    const p = new URLSearchParams(location.search);
    const byModel = DEVICES.find((d) => d.models.some((x) => x.id === p.get("model")));
    bindStatic(); bindEvents();
    setDevice((byModel || DEVICES.find((d) => d.id === p.get("device")) || DEVICES[0]).id);
    if (V.repairs.some((r) => r.id === p.get("repair"))) state.repair = p.get("repair");
    const m = V.models.find((x) => x.id === p.get("model"));
    if (m) { state.series = m.series; renderChips(); selectModel(m.id, true); }
    else renderQuote();
  }

  init();
})();
