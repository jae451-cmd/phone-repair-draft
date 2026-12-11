(function () {
  "use strict";
  const D = window.REPAIR_DATA;
  const DEVICES = window.REPAIR_DEVICES;
  const BOARDS = window.REPAIR_BOARDS;
  const $ = (id) => document.getElementById(id);
  const won = (n) => n.toLocaleString("ko-KR") + "원";
  const man = (n) => (n % 10000 === 0 ? n / 10000 + "만원" : won(n));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
  // 줄바꿈은 의미 단위에서만: 쉼표 뒤·괄호 앞에서 끊고, 한 덩어리는 같이 내려가게
  const phrases = (t) => String(t).split(/(?<=,)\s+|\s+(?=\()/).map((x) => `<span class="phrase">${esc(x)}</span>`).join(" ");
  let lastPick = ""; // 마지막으로 견적 본 기종 (문자 문의에 자동으로 넣음)
  const photo = (m, cls) => m.img ? `<img class="${cls}" src="assets/phones/${m.img}.webp" alt="" loading="lazy" decoding="async">` : "";
  const deviceOf = (id) => DEVICES.find((d) => d.id === id);
  const priceOf = (m, key) => (m && m.p && typeof m.p[key] === "number" ? m.p[key] : null);

  const ICON_COPY = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
  const ICON_LINK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93"></path><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07"></path></svg>`;
  const ICON_SEARCH = `<svg class="search__icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"></circle><line x1="20" y1="20" x2="16.5" y2="16.5"></line></svg>`;
  const ICON_BACK = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

  const norm = (t) => t.toLowerCase().replace(/아이폰|iphone|갤럭시|galaxy|아이패드|ipad|\s/g, "")
    .replace(/프로맥스|promax/g, "promax").replace(/프로/g, "pro")
    .replace(/플러스|\+/g, "plus").replace(/미니/g, "mini").replace(/에어/g, "air").replace(/울트라/g, "ultra").replace(/폴드/g, "fold").replace(/플립/g, "flip").replace(/노트/g, "note");

  // ---------- 단가표 보드 (위: 아이폰 / 아래: 갤럭시·아이패드) ----------
  function createBoard(cfg) {
    const root = document.createElement("section");
    root.className = "pricing";
    root.id = cfg.id;
    root.setAttribute("aria-label", cfg.title.replace(/<[^>]+>/g, ""));
    root.innerHTML = `
      <div class="wrap wrap--board">
        <div class="pricing__head">
          <p class="pricing__eyebrow">${cfg.eyebrow}</p>
          <h2 class="pricing__title">${cfg.title}</h2>
          <p class="pricing__sub">탭을 고른 뒤 내 모델을 누르면 상세 견적과 복사 버튼이 열려요.</p>
        </div>
        <div class="device-tabs" role="tablist" aria-label="수리 종류">${cfg.tabs.map((t) =>
          `<button type="button" role="tab" class="device-tab" data-tab="${t.id}"><span class="device-tab__label">${t.label}</span></button>`).join("")}</div>
        <div class="board">
          <p class="board__sub" data-role="tab-sub"></p>
          <section class="step" data-role="step">
            <div class="step__head">
              <h3 class="step__title"><span data-role="device-label"></span> 기종 선택</h3>
              <span class="step__hint">카드를 누르면 아래에 견적이 열려요</span>
            </div>
            <div class="step__controls">
              <label class="search">
                <span class="sr-only">모델 검색</span>
                ${ICON_SEARCH}
                <input type="search" data-role="search" autocomplete="off">
              </label>
              <div class="chips" data-role="chips" role="tablist" aria-label="시리즈"></div>
            </div>
            <ul class="model-grid" data-role="grid"></ul>
            <p class="empty" data-role="empty" hidden>찾는 모델이 목록에 없어요. 아래 전화나 문자로 모델명만 보내주시면 바로 알려드릴게요!</p>
          </section>
          <section class="info-card" data-role="info" hidden></section>
          <section class="quote" data-role="quote" hidden aria-live="polite">
            <div class="quote__head">
              <button type="button" class="quote__back" data-role="back" aria-label="모델 다시 선택">${ICON_BACK}</button>
              <div class="quote__photo" data-role="photo" aria-hidden="true"></div>
              <div class="quote__titles">
                <p class="quote__eyebrow" data-role="quote-eyebrow"></p>
                <h3 class="quote__model" data-role="model"></h3>
              </div>
            </div>
            <p class="device-note" data-role="note" hidden></p>
            <ul class="price-list" data-role="prices"></ul>
            <p class="notice"><strong>${esc(D.vatNotice)}</strong> · ${esc(D.disclaimer)}</p>
            <div class="actions">
              <button type="button" class="btn btn--copy" data-role="copy-quote">${ICON_COPY}<span>견적 문구 복사</span></button>
              <button type="button" class="btn btn--link" data-role="copy-link">${ICON_LINK}<span>이 견적 링크 복사</span></button>
            </div>
          </section>
        </div>
      </div>`;

    const q = (role) => root.querySelector(`[data-role="${role}"]`);
    const state = { tab: cfg.tabs[0], series: "all", query: "", model: null };
    const dev = () => deviceOf(state.tab.device);

    function setTab(id, keepModel) {
      const next = cfg.tabs.find((t) => t.id === id); if (!next) return;
      const sameDevice = next.device && next.device === state.tab.device;
      state.tab = next;
      if (!sameDevice || !keepModel) { state.series = "all"; state.query = ""; q("search").value = ""; }
      if (!sameDevice) state.model = null;
      root.dataset.device = next.device || "data";
      root.querySelectorAll(".device-tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === next.id)));
      q("tab-sub").textContent = next.sub || "";
      const d = dev();
      q("step").hidden = !d;
      q("info").hidden = !!d;
      if (d) {
        q("device-label").textContent = d.label;
        q("search").placeholder = "모델 검색 (" + d.searchHint + ")";
        renderChips(); renderModels();
      } else renderInfo();
      renderQuote();
    }

    function renderInfo() {
      const i = state.tab.info || {};
      q("info").innerHTML = `
        <h3 class="info-card__title">${esc(i.title || state.tab.label)}</h3>
        <div class="price-card price-card--ask"><div class="price-card__info">
          <p class="price-card__grade">${esc(i.price || "가격 문의")}</p>
          ${(i.lines || []).map((l) => `<p class="price-card__sub">${esc(l)}</p>`).join("")}
        </div></div>
        <p class="info-card__cta">전화나 문자로 기종과 증상을 알려주세요.</p>`;
    }

    function renderChips() {
      const items = [{ id: "all", label: "전체" }, ...dev().series];
      q("chips").innerHTML = items
        .map((c) => `<button type="button" role="tab" class="chip" data-series="${c.id}" aria-selected="${c.id === state.series}">${c.label}</button>`)
        .join("");
    }

    function renderModels() {
      const d = dev(), qq = norm(state.query);
      const list = d.models.filter((m) =>
        (state.series === "all" || m.series === state.series) && (!qq || norm(m.name).includes(qq)));
      const keys = state.tab.card || state.tab.items.slice(0, 3);
      q("grid").innerHTML = list.map((m) => {
        const label = m.name.replace(/^(아이폰|갤럭시|아이패드)\s*/, "");
        return `<li><button type="button" class="model-card${m.id === (state.model && state.model.id) ? " is-active" : ""}" data-model="${m.id}">
          ${photo(m, "model-card__img")}
          <span class="model-card__name">${label}</span>
          <span class="model-card__prices">${keys.map((k) => {
            const it = d.items[k], p = priceOf(m, k);
            return `<span class="model-card__price model-card__price--${it.tag}"><small class="price-tag price-tag--${it.tag}">${it.short || it.label}</small><span class="model-card__won">${p ? man(p) + (it.from ? "~" : "") : "문의"}</span></span>`;
          }).join("")}</span>
        </button></li>`;
      }).join("");
      q("empty").hidden = list.length > 0;
    }

    function renderQuote() {
      const m = state.model, d = dev();
      q("quote").hidden = !m || !d;
      if (!m || !d) return;
      q("model").textContent = m.name;
      q("quote-eyebrow").textContent = `${state.tab.label} 견적`;
      q("photo").innerHTML = photo(m, "quote__img");
      const note = state.tab.note;
      q("note").textContent = note || ""; q("note").hidden = !note;
      let featured = false;
      q("prices").innerHTML = state.tab.items.map((k) => {
        const it = d.items[k], p = priceOf(m, k);
        const feat = p != null && !featured; if (feat) featured = true;
        return `<li class="price-card${feat ? " is-featured" : ""}${p == null ? " price-card--row-ask" : ""}">
          <div class="price-card__info">
            <p class="price-card__grade">${it.label}${it.badge && p != null ? ` <span class="badge">${it.badge}</span>` : ""}</p>
            <p class="price-card__sub">${it.sub || ""}</p>
          </div>
          <p class="price-card__price">${p != null ? won(p) + (it.from ? "<small>부터</small>" : "") : "<span class=\"ask\">문의</span>"}</p>
        </li>`;
      }).join("");
    }

    function shareUrl() {
      const u = new URL(location.href);
      u.search = ""; u.hash = "";
      u.searchParams.set("tab", state.tab.id);
      if (state.model) u.searchParams.set("model", state.model.id);
      return u.toString();
    }

    function quoteText() {
      const m = state.model, d = dev();
      const lines = state.tab.items.map((k) => {
        const it = d.items[k], p = priceOf(m, k);
        return `· ${it.label} ${p != null ? man(p) + (it.from ? "부터" : "") : "문의"}`;
      });
      return `[${D.shop.name}] ${m.name} ${state.tab.label} 견적\n${lines.join("\n")}\n(${D.vatNotice})\n※ ${D.disclaimer}\n${shareUrl()}`;
    }

    function syncUrl() { try { history.replaceState(null, "", shareUrl()); } catch (e) { /* 미리보기 등 막힌 환경 */ } }

    function selectModel(id, scroll) {
      state.model = dev().models.find((m) => m.id === id) || null;
      if (state.model) lastPick = state.model.name;
      renderModels(); renderQuote(); syncUrl();
      if (scroll && state.model) q("quote").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    root.querySelector(".device-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]"); if (!b) return;
      setTab(b.dataset.tab, true); syncUrl();
    });
    q("chips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-series]"); if (!b) return;
      state.series = b.dataset.series; renderChips(); renderModels();
    });
    q("search").addEventListener("input", (e) => {
      state.query = e.target.value;
      if (state.query) { state.series = "all"; renderChips(); }
      renderModels();
    });
    q("grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-model]"); if (b) selectModel(b.dataset.model, true);
    });
    q("back").addEventListener("click", () => q("step").scrollIntoView({ behavior: "smooth", block: "start" }));
    q("copy-quote").addEventListener("click", () => copy(quoteText(), "견적 문구를 복사했어요. 문자에 붙여넣기 하세요."));
    q("copy-link").addEventListener("click", () => copy(shareUrl(), "링크를 복사했어요."));

    setTab(cfg.tabs[0].id);

    return {
      root, cfg,
      hasTab: (id) => cfg.tabs.some((t) => t.id === id),
      open(tabId, modelId) {
        setTab(tabId);
        const m = modelId && dev() && dev().models.find((x) => x.id === modelId);
        if (m) { state.series = m.series; renderChips(); selectModel(m.id, false); q("quote").scrollIntoView({ block: "start" }); }
        else root.scrollIntoView({ block: "start" });
      },
    };
  }

  // ---------- 공통 바인딩 ----------
  function bindStatic() {
    const s = D.shop;
    document.querySelectorAll('[data-bind="shop-name"]').forEach((el) => (el.textContent = s.name));
    document.querySelectorAll('[data-bind="shop-meta"]').forEach((el) => {
      el.innerHTML = [s.hours, s.address].filter(Boolean).map(phrases).join("<br>"); // 영업시간 / 주소 두 줄
    });
    const draft = document.querySelector('[data-bind="draft"]');
    if (D.draft && draft) draft.hidden = false;

    const tel = s.phone.replace(/[^0-9+]/g, "");
    $("btn-call").href = "tel:" + tel;
    $("btn-sms").href = "sms:" + tel;
    // 견적을 본 기종이 있으면 문자창에 문의 문구를 미리 넣음 (?&body= 는 아이폰·안드로이드 공통)
    $("btn-sms").addEventListener("click", (e) => {
      e.currentTarget.href = "sms:" + tel + (lastPick ? "?&body=" + encodeURIComponent("안녕하세요, " + lastPick + " 수리 견적 문의드려요.") : "");
    });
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
    const row = (k, v) => `<div class="visit__row"><dt>${k}</dt><dd>${v}</dd></div>`;
    el.innerHTML = [
      ["주소", s.address && phrases(s.address)],
      ["영업시간", s.hours && s.hours.split(" · ").map(esc).join("<br>")],
      ["전화", s.phone && `<a href="tel:${s.phone.replace(/[^0-9+]/g, "")}">${esc(s.phone)}</a>`],
      ["카톡 ID", s.kakaoId && `${esc(s.kakaoId)} <button type="button" class="visit__copy" data-copy-kakao>복사</button>`],
    ].filter((r) => r[1]).map(([k, v]) => row(k, v)).join("");
    const pk = $("visit-parking");
    if (pk) { pk.innerHTML = (s.parking || []).map(([k, v]) => row(esc(k), phrases(v))).join(""); pk.closest(".visit__parking").hidden = !(s.parking || []).length; }
    const frame = $("visit-frame");
    if (frame) {
      if (s.mapPoint) frame.src = "https://maps.google.com/maps?q=" + encodeURIComponent(s.mapPoint) + "&z=17&hl=ko&output=embed";
      else frame.parentElement.hidden = true;
    }
    const map = $("visit-map");
    if (map) { if (s.mapQuery) map.href = "https://map.naver.com/p/search/" + encodeURIComponent(s.mapQuery); else map.hidden = true; }
    const km = $("visit-kakaomap");
    if (km) { if (s.mapPoint) km.href = "https://map.kakao.com/link/map/" + encodeURIComponent(s.name) + "," + s.mapPoint; else km.hidden = true; }
    const ex = $("visit-extras"); if (ex) { ex.textContent = s.extras || ""; ex.hidden = !s.extras; }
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

  // ---------- 링크로 들어온 견적 열기 (예전 링크도 지원) ----------
  function tabFromUrl(p) {
    if (p.get("tab")) return p.get("tab");
    const model = p.get("model") || "", repair = p.get("repair"), device = p.get("device");
    if (model.startsWith("iphone-") || device === "iphone") return repair === "backglass" ? "iphone-parts" : "iphone-lcd";
    if (model.startsWith("galaxy-") || device === "galaxy") return "galaxy";
    if (model.startsWith("ipad-") || device === "ipad") return "ipad";
    return null;
  }

  function init() {
    const mount = $("boards");
    const boards = BOARDS.map((cfg) => { const b = createBoard(cfg); mount.appendChild(b.root); return b; });
    bindStatic();
    document.addEventListener("error", (e) => { if (e.target.tagName === "IMG" && e.target.closest(".model-card, .quote__photo")) e.target.remove(); }, true);
    document.addEventListener("click", (e) => { if (e.target.closest("[data-copy-kakao]")) copyKakaoId(); });

    // 첫 화면 바로가기 버튼 → 해당 단가표 탭으로 이동
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-go]"); if (!a) return;
      const board = boards.find((b) => b.hasTab(a.dataset.go)); if (!board) return;
      e.preventDefault();
      board.open(a.dataset.go);
    });

    const p = new URLSearchParams(location.search);
    const tabId = tabFromUrl(p);
    const target = tabId && boards.find((b) => b.hasTab(tabId));
    if (target) target.open(tabId, p.get("model"));
  }

  init();
})();
