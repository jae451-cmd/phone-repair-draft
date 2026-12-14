(function () {
  "use strict";

  const D = window.REPAIR_DATA;
  const DEVICES = window.REPAIR_DEVICES;
  const BOARDS = window.REPAIR_BOARDS;

  const $ = (id) => document.getElementById(id);
  const won = (n) => n.toLocaleString("ko-KR") + "원";
  const man = (n) => (n % 10000 === 0 ? n / 10000 + "만원" : won(n));
  const esc = (t) =>
    String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const phrases = (t) =>
    String(t)
      .split(/(?<=,)\s+|\s+(?=\()/)
      .map((x) => `<span class="phrase">${esc(x)}</span>`)
      .join(" ");

  const deviceOf = (id) => DEVICES.find((d) => d.id === id);
  const priceOf = (m, key) => (m && m.p && typeof m.p[key] === "number" ? m.p[key] : null);
  const photo = (m, cls) =>
    m && m.img ? `<img class="${cls}" src="assets/phones/${m.img}.webp" alt="" loading="lazy" decoding="async">` : "";

  const norm = (t) =>
    String(t || "")
      .toLowerCase()
      .replace(/아이폰|iphone|갤럭시|galaxy|아이패드|ipad|\s/g, "")
      .replace(/프로맥스|promax/g, "promax")
      .replace(/프로/g, "pro")
      .replace(/플러스|\+/g, "plus")
      .replace(/미니/g, "mini")
      .replace(/에어/g, "air")
      .replace(/울트라/g, "ultra")
      .replace(/폴드/g, "fold")
      .replace(/플립/g, "flip")
      .replace(/노트/g, "note");

  const ICON_SEARCH = `<svg class="search__icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.5" y2="16.5"/></svg>`;
  const ICON_COPY = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  const ICON_SMS = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
  const ICON_LINK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11 4.93"/><path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07L13 19.07"/></svg>`;

  let lastInquirySummary = ""; // 하단 고정 문자 문의에 자동 반영
  let activeSheetBoard = null;

  const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
  const cleanTel = () => D.shop.phone.replace(/[^0-9+]/g, "");

  // ---------- 토스트 & 클립보드 ----------
  async function copy(text, msg, ms) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(copy._t);
    copy._t = setTimeout(() => {
      t.hidden = true;
    }, ms || 2200);
  }

  // ---------- 실시간 영업 상태 배지 ----------
  function updateOpenStatus() {
    const el = $("open-status");
    if (!el) return;
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 6=Sat
    const mins = now.getHours() * 60 + now.getMinutes();
    if (day >= 1 && day <= 5) {
      const open = mins >= 9 * 60 && mins < 21 * 60;
      el.textContent = open ? "영업 중 · 21시까지" : "영업 외 · 문자 접수";
      el.className = "topbar__status " + (open ? "topbar__status--open" : "topbar__status--closed");
      el.hidden = false;
    } else if (day === 6) {
      const open = mins >= 9 * 60 && mins < 20 * 60;
      el.textContent = open ? "토요일 영업 중 · 20시까지" : "영업 외 · 문자 접수";
      el.className = "topbar__status " + (open ? "topbar__status--open" : "topbar__status--closed");
      el.hidden = false;
    } else {
      el.textContent = "일요일 · 방문 전 전화 확인";
      el.className = "topbar__status topbar__status--closed";
      el.hidden = false;
    }
  }

  // ---------- 모바일 바텀시트 ----------
  function openSheet(html, onBind) {
    const backdrop = $("sheet-backdrop");
    const body = $("sheet-body");
    if (!backdrop || !body) return;
    body.innerHTML = html;
    if (onBind) onBind(body);
    backdrop.classList.remove("is-closing");
    backdrop.hidden = false;
    document.body.classList.add("is-sheet-open");
    $("sheet-close")?.focus();
  }

  function closeSheet() {
    const backdrop = $("sheet-backdrop");
    if (!backdrop || backdrop.hidden || backdrop.classList.contains("is-closing")) return;
    document.body.classList.remove("is-sheet-open");
    activeSheetBoard = null;
    // 아래로 내려가며 사라지는 모션 후 숨김 (움직임 줄이기 설정이면 바로 숨김)
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { backdrop.hidden = true; return; }
    backdrop.classList.add("is-closing");
    setTimeout(() => { backdrop.hidden = true; backdrop.classList.remove("is-closing"); }, 220);
  }

  // ---------- 단가표 보드 생성 ----------
  const boardInstances = [];

  function createBoard(cfg) {
    const root = document.createElement("section");
    root.className = "pricing";
    root.id = cfg.id;
    root.setAttribute("aria-label", cfg.title.replace(/<[^>]+>/g, ""));
    root.innerHTML = `
      <div class="wrap">
        <div class="pricing__head">
          <div>
            <p class="pricing__eyebrow">${cfg.eyebrow}</p>
            <h2 class="pricing__title">${cfg.title}</h2>
          </div>
          <p class="pricing__sub">기종을 누르고 필요한 수리 항목을 체크하면 합산 견적이 나와요.</p>
        </div>
        <div class="device-tabs" role="tablist" aria-label="수리 종류">${cfg.tabs
          .map(
            (t) =>
              `<button type="button" role="tab" class="device-tab" data-tab="${t.id}">${t.label}</button>`
          )
          .join("")}</div>
        <div class="board">
          <div class="board__bar">
            <p class="board__sub" data-role="tab-sub"></p>
            <span class="board__hint" data-role="hint">카드를 누르면 상세 견적과 합계 계산기가 열려요</span>
          </div>
          <div class="board__split" data-role="split">
            <div class="step" data-role="step">
              <div class="step__controls">
                <label class="search">
                  <span class="sr-only">모델 검색</span>
                  ${ICON_SEARCH}
                  <input type="search" data-role="search" autocomplete="off">
                </label>
                <div class="chips" data-role="chips" role="tablist" aria-label="시리즈"></div>
              </div>
              <ul class="model-grid" data-role="grid"></ul>
              <p class="empty" data-role="empty" hidden>찾는 모델이 목록에 없어요. 전화나 문자로 모델명만 보내주시면 바로 알려드릴게요!</p>
            </div>
            <aside class="quote-dock" data-role="dock" aria-live="polite"></aside>
          </div>
          <div class="info-panel" data-role="info" hidden></div>
        </div>
      </div>`;

    const q = (role) => root.querySelector(`[data-role="${role}"]`);
    const state = {
      tab: cfg.tabs[0],
      series: "all",
      query: "",
      model: null,
      checked: new Set(),
    };

    const dev = () => deviceOf(state.tab.device);

    function defaultCheckedFor(model) {
      const set = new Set();
      if (!model || !dev()) return set;
      const firstPriced = state.tab.items.find((k) => priceOf(model, k) != null);
      if (firstPriced) set.add(firstPriced);
      return set;
    }

    function shareUrl() {
      const u = new URL(location.href);
      u.search = "";
      u.hash = "";
      u.searchParams.set("tab", state.tab.id);
      if (state.model) u.searchParams.set("model", state.model.id);
      return u.toString();
    }

    function syncUrl() {
      try {
        history.replaceState(null, "", shareUrl());
      } catch {}
    }

    function calcSummary() {
      const m = state.model;
      const d = dev();
      if (!m || !d) return { count: 0, total: 0, hasFrom: false, hasAsk: false, pickedKeys: [] };
      const pickedKeys = state.tab.items.filter((k) => state.checked.has(k));
      let total = 0;
      let hasFrom = false;
      let hasAsk = false;
      pickedKeys.forEach((k) => {
        const p = priceOf(m, k);
        const it = d.items[k];
        if (p != null) {
          total += p;
          if (it && it.from) hasFrom = true;
        } else {
          hasAsk = true;
        }
      });
      return { count: pickedKeys.length, total, hasFrom, hasAsk, pickedKeys };
    }

    function formatItemLine(k) {
      const m = state.model;
      const d = dev();
      const it = d.items[k];
      const p = priceOf(m, k);
      return `${it.label} ${p != null ? man(p) + (it.from ? "부터" : "") : "문의"}`;
    }

    function buildSmsText() {
      const m = state.model;
      const d = dev();
      if (!m || !d) return "";
      const sum = calcSummary();
      if (sum.pickedKeys.length > 0) {
        const desc = sum.pickedKeys.map((k) => formatItemLine(k)).join(" + ");
        return `안녕하세요, ${m.name} [${desc}] ${sum.pickedKeys.length >= 2 ? "함께 수리 시 견적과" : "수리 재고와"} 소요 시간 문의드려요.`;
      }
      return `안녕하세요, ${m.name} ${state.tab.label} 수리 견적과 재고 문의드려요.`;
    }

    function buildQuoteShareText() {
      const s = D.shop;
      const m = state.model;
      const sum = calcSummary();
      const keys = sum.pickedKeys.length ? sum.pickedKeys : state.tab.items;
      const lines = keys.map((k) => `· ${formatItemLine(k)}`).join("\n");
      const totalLine =
        sum.pickedKeys.length >= 2 && sum.total > 0
          ? `\n▶ 선택 ${sum.pickedKeys.length}건 예상 합계: ${won(sum.total)}${sum.hasFrom ? "부터" : ""}${sum.hasAsk ? " (+문의 항목 별도)" : ""}\n※ 여러 항목을 함께 수리하면 실제 견적은 합계보다 저렴해요. 문의 주세요.`
          : "";
      return `[${s.name}] ${m.name} ${state.tab.label} 견적\n${lines}${totalLine}\n(${D.vatNotice})\n※ ${D.disclaimer}\n${shareUrl()}`;
    }

    function buildQuoteHtml() {
      const m = state.model;
      const d = dev();
      if (!m || !d) {
        const quickIds =
          d && d.id === "iphone"
            ? ["iphone-16-pro", "iphone-15", "iphone-14-pro", "iphone-13"]
            : d && d.id === "galaxy"
            ? ["galaxy-s25-ultra", "galaxy-s24-ultra", "galaxy-z-flip6", "galaxy-z-fold6"]
            : d && d.id === "ipad"
            ? ["ipad-pro-11-m4", "ipad-air-11", "ipad-mini-7", "ipad-10"]
            : [];
        const quickBtns = quickIds
          .map((id) => d.models.find((x) => x.id === id))
          .filter(Boolean)
          .map(
            (x) =>
              `<button type="button" class="popular-pick" data-quick-model="${x.id}">${esc(
                x.name.replace(/^(아이폰|갤럭시|아이패드)\s*/, "")
              )}</button>`
          )
          .join("");
        return `
          <div class="quote-placeholder">
            <p class="quote-placeholder__title">왼쪽에서 내 폰 기종을 눌러주세요</p>
            <p class="quote-placeholder__desc">원하는 수리 항목을 여러 개 체크해 합계 견적을 계산하고, 바로 문자 문의나 견적 복사를 할 수 있어요.</p>
            ${quickBtns ? `<div class="popular-picks">${quickBtns}</div>` : ""}
          </div>`;
      }

      const sum = calcSummary();
      const totalDisplay =
        sum.count === 0
          ? "항목을 눌러 선택"
          : sum.total > 0
          ? `${won(sum.total)}${sum.hasFrom ? "~" : ""}${sum.hasAsk ? " + 문의" : ""}`
          : "가격 문의";

      const smsHref = `sms:${cleanTel()}?&body=${encodeURIComponent(buildSmsText())}`;

      return `
        <div class="quote-card">
          <div class="quote__head">
            <div class="quote__photo">${photo(m, "quote__img")}</div>
            <div>
              <p class="quote__eyebrow">${esc(state.tab.label)} 견적</p>
              <h3 class="quote__model" id="sheet-model-title">${esc(m.name)}</h3>
            </div>
          </div>
          ${state.tab.note ? `<p class="device-note">${esc(state.tab.note)}</p>` : ""}
          <p class="quote__tip">필요한 수리 항목을 누르면 합계가 자동으로 계산돼요 (복수 선택 가능)</p>
          <ul class="price-list">
            ${state.tab.items
              .map((k) => {
                const it = d.items[k];
                const p = priceOf(m, k);
                const checked = state.checked.has(k);
                return `<li>
                  <button type="button" class="price-row${checked ? " is-checked" : ""}" data-toggle-item="${k}" aria-pressed="${checked}">
                    <span class="price-row__left">
                      <span class="price-row__check" aria-hidden="true">✓</span>
                      <span>
                        <span class="price-row__grade">${esc(it.label)}${
                  it.badge && p != null ? ` <span class="badge">${esc(it.badge)}</span>` : ""
                }</span>
                        ${it.sub ? `<span class="price-row__sub">${esc(it.sub)}</span>` : ""}
                      </span>
                    </span>
                    <span class="price-row__price">${
                      p != null ? won(p) + (it.from ? "<small>부터</small>" : "") : '<span class="ask">문의</span>'
                    }</span>
                  </button>
                </li>`;
              })
              .join("")}
          </ul>

          <div class="sum-box">
            <span class="sum-box__label">${sum.count >= 2 ? `선택 ${sum.count}건 합계` : sum.count > 0 ? "선택 1건 예상 금액" : "예상 합계"}</span>
            <span class="sum-box__total">${totalDisplay}${sum.total > 0 ? `<small>${esc(D.vatNotice)}</small>` : ""}</span>
          </div>
          ${sum.count >= 2 ? `<p class="multi-note">여러 항목을 함께 수리하면 <strong>실제 견적은 위 합계보다 저렴해요.</strong> 문의 주세요.</p>` : ""}

          <p class="notice"><strong>${esc(D.vatNotice)}</strong> · ${esc(D.disclaimer)}</p>

          <div class="quote-actions">
            <a class="qbtn qbtn--primary" href="${smsHref}" data-quote-sms>${ICON_SMS}<span>이 견적 문자 문의</span></a>
            <button type="button" class="qbtn qbtn--dark" data-qact="copy-quote">${ICON_COPY}<span>견적 문구 복사</span></button>
          </div>
          <button type="button" class="quote-link-btn" data-qact="copy-link">${ICON_LINK}<span>이 기종 견적 링크 복사</span></button>
        </div>`;
    }

    function bindQuoteEvents(container) {
      container.querySelectorAll("[data-quick-model]").forEach((btn) => {
        btn.addEventListener("click", () => selectModel(btn.dataset.quickModel, false));
      });
      container.querySelectorAll("[data-toggle-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.toggleItem;
          if (state.checked.has(k)) state.checked.delete(k);
          else state.checked.add(k);
          if (state.model) lastInquirySummary = buildSmsText();
          renderQuote();
        });
      });
      container.querySelectorAll("[data-qact]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.qact;
          if (act === "copy-quote") copy(buildQuoteShareText(), "견적 문구를 복사했어요. 문자에 바로 붙여넣으세요.");
          else if (act === "copy-link") copy(shareUrl(), "이 기종 견적 링크를 복사했어요.");
        });
      });
    }

    function renderQuote(forceSheet) {
      const dock = q("dock");
      if (dock) {
        // 시트 제목 id가 시트와 겹치지 않게 (같은 id 두 개 방지)
        dock.innerHTML = buildQuoteHtml().replace(" id=\"sheet-model-title\"", "");
        bindQuoteEvents(dock);
      }
      if ((forceSheet || activeSheetBoard === api) && state.model && !isDesktop()) {
        activeSheetBoard = api;
        openSheet(buildQuoteHtml(), bindQuoteEvents);
      }
    }

    function renderChips() {
      const d = dev();
      if (!d) return;
      const items = [{ id: "all", label: "전체" }, ...d.series];
      q("chips").innerHTML = items
        .map(
          (c) =>
            `<button type="button" role="tab" class="chip" data-series="${c.id}" aria-selected="${
              c.id === state.series
            }">${c.label}</button>`
        )
        .join("");
    }

    function renderModels() {
      const d = dev();
      if (!d) return;
      const qq = norm(state.query);
      const list = d.models.filter(
        (m) => (state.series === "all" || m.series === state.series) && (!qq || norm(m.name).includes(qq))
      );
      const keys = state.tab.card || state.tab.items.slice(0, 3);
      q("grid").innerHTML = list
        .map((m) => {
          const label = m.name.replace(/^(아이폰|갤럭시|아이패드)\s*/, "");
          return `<li>
            <button type="button" class="model-card${m.id === (state.model && state.model.id) ? " is-active" : ""}" data-model="${m.id}">
              ${photo(m, "model-card__img")}
              <span class="model-card__name">${esc(label)}</span>
              <span class="model-card__prices">${keys
                .map((k) => {
                  const it = d.items[k];
                  const p = priceOf(m, k);
                  return `<span class="model-card__row">
                    <small class="price-tag price-tag--${it.tag}">${esc(it.short || it.label)}</small>
                    <span class="model-card__won${p == null ? " is-ask" : ""}">${
                    p != null ? man(p) + (it.from ? "~" : "") : "문의"
                  }</span>
                  </span>`;
                })
                .join("")}</span>
            </button>
          </li>`;
        })
        .join("");
      q("empty").hidden = list.length > 0;
    }

    function renderInfo() {
      const i = state.tab.info || {};
      const smsHref = `sms:${cleanTel()}?&body=${encodeURIComponent(
        "안녕하세요, 데이터 복원 가능 여부와 비용 문의드려요."
      )}`;
      q("info").innerHTML = `
        <h3 class="info-panel__title">${esc(i.title || state.tab.label)}</h3>
        <p class="info-panel__price">${esc(i.price || "가격 문의")}</p>
        <ul class="info-panel__lines">${(i.lines || []).map((l) => `<li>· ${esc(l)}</li>`).join("")}</ul>
        <div class="quote-actions" style="max-width:400px">
          <a class="qbtn qbtn--primary" href="tel:${cleanTel()}">전화 상담하기</a>
          <a class="qbtn qbtn--dark" href="${smsHref}">문자 문의하기</a>
        </div>`;
    }

    function setTab(id, keepModel) {
      const next = cfg.tabs.find((t) => t.id === id);
      if (!next) return;
      const sameDevice = next.device && next.device === state.tab.device;
      state.tab = next;
      if (!sameDevice || !keepModel) {
        state.series = "all";
        state.query = "";
        q("search").value = "";
      }
      if (!sameDevice) {
        state.model = null;
        state.checked = new Set();
      } else if (state.model) {
        state.checked = defaultCheckedFor(state.model);
      }

      root.dataset.device = next.device || "data";
      root
        .querySelectorAll(".device-tab")
        .forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === next.id)));
      q("tab-sub").textContent = next.sub || "";

      const d = dev();
      q("split").hidden = !d;
      q("hint").hidden = !d;
      q("info").hidden = !!d;
      if (d) {
        q("search").placeholder = `${d.label} 모델 검색 (${d.searchHint})`;
        renderChips();
        renderModels();
      } else {
        renderInfo();
      }
      renderQuote(false);
    }

    function selectModel(id, openMobileSheet) {
      const d = dev();
      if (!d) return;
      state.model = d.models.find((m) => m.id === id) || null;
      state.checked = defaultCheckedFor(state.model);
      if (state.model) lastInquirySummary = buildSmsText();
      renderModels();
      syncUrl();
      renderQuote(Boolean(openMobileSheet));
    }

    root.querySelector(".device-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]");
      if (!b) return;
      setTab(b.dataset.tab, true);
      syncUrl();
    });
    q("chips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-series]");
      if (!b) return;
      state.series = b.dataset.series;
      renderChips();
      renderModels();
    });
    q("search").addEventListener("input", (e) => {
      state.query = e.target.value;
      if (state.query) {
        state.series = "all";
        renderChips();
      }
      renderModels();
    });
    q("grid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-model]");
      if (b) selectModel(b.dataset.model, true);
    });

    const api = {
      root,
      cfg,
      hasTab: (id) => cfg.tabs.some((t) => t.id === id),
      open(tabId, modelId) {
        setTab(tabId, false);
        const d = dev();
        const m = modelId && d && d.models.find((x) => x.id === modelId);
        root.scrollIntoView({ behavior: "smooth", block: "start" });
        if (m) {
          state.series = m.series;
          renderChips();
          selectModel(m.id, true);
        }
      },
    };

    setTab(cfg.tabs[0].id, false);
    // 데스크톱 첫 진입 시 아이폰 단가표는 인기 모델(아이폰 15) 견적을 기본 표시해 빈 화면 없이 바로 체험
    if (cfg.id === "pricing" && isDesktop()) {
      const def = deviceOf("iphone")?.models.find((m) => m.id === "iphone-15");
      if (def) {
        state.model = def;
        state.checked = defaultCheckedFor(def);
        renderModels();
        renderQuote(false);
      }
    }

    boardInstances.push(api);
    return api;
  }

  // ---------- 히어로 통합 검색 ----------
  function initHeroSearch() {
    const input = $("hero-search-input");
    const clearBtn = $("hero-search-clear");
    const listEl = $("hero-search-results");
    if (!input || !listEl) return;

    // 모든 기종 인덱스 생성
    const allEntries = [];
    DEVICES.forEach((d) => {
      const tabId = d.id === "iphone" ? "iphone-lcd" : d.id;
      d.models.forEach((m) => {
        const lcd = priceOf(m, "lcd");
        const bat = priceOf(m, "battery");
        const preview =
          lcd != null ? `액정 ${man(lcd)}` : bat != null ? `배터리 ${man(bat)}~` : "가격 문의";
        allEntries.push({
          deviceLabel: d.label,
          tabId,
          model: m,
          key: norm(m.name),
          preview,
        });
      });
    });

    function render(val) {
      const qv = norm(val);
      clearBtn.hidden = !val;
      if (!qv) {
        listEl.hidden = true;
        input.setAttribute("aria-expanded", "false");
        return;
      }
      const hits = allEntries.filter((x) => x.key.includes(qv)).slice(0, 7);
      if (!hits.length) {
        listEl.innerHTML = `<li class="hero-search__empty">일치하는 기종이 없어요. 전화·문자로 모델명을 알려주시면 바로 안내해 드려요.</li>`;
      } else {
        listEl.innerHTML = hits
          .map(
            (h) => `<li>
              <button type="button" class="hero-search__item" data-jump-tab="${h.tabId}" data-jump-model="${h.model.id}">
                ${photo(h.model, "")}
                <span class="hero-search__meta">
                  <span class="hero-search__name">${esc(h.model.name)}</span>
                  <span class="hero-search__dev">${esc(h.deviceLabel)}</span>
                </span>
                <span class="hero-search__price">${esc(h.preview)}</span>
              </button>
            </li>`
          )
          .join("");
      }
      listEl.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", () => render(input.value));
    clearBtn?.addEventListener("click", () => {
      input.value = "";
      render("");
      input.focus();
    });
    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-tab]");
      if (!btn) return;
      const b = boardInstances.find((x) => x.hasTab(btn.dataset.jumpTab));
      listEl.hidden = true;
      input.setAttribute("aria-expanded", "false");
      if (b) b.open(btn.dataset.jumpTab, btn.dataset.jumpModel);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#hero-search")) {
        listEl.hidden = true;
        input.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---------- 정적 매장 정보 & 오시는 길 ----------
  function bindStatic() {
    const s = D.shop;
    document.querySelectorAll('[data-bind="shop-name"]').forEach((el) => (el.textContent = s.name));
    document.querySelectorAll('[data-bind="shop-meta"]').forEach((el) => {
      el.innerHTML = [s.hours, s.address].filter(Boolean).map(phrases).join("<br>");
    });
    const draft = document.querySelector('[data-bind="draft"]');
    if (D.draft && draft) draft.hidden = false;

    const tel = cleanTel();
    const topTel = $("topbar-tel");
    if (topTel) {
      topTel.href = "tel:" + tel;
      const numEl = topTel.querySelector('[data-bind="shop-phone"]');
      if (numEl) numEl.textContent = s.phone;
    }
    const perksEl = $("perks");
    if (perksEl && Array.isArray(D.perks)) {
      perksEl.innerHTML = D.perks.map((p) => `<li>${esc(p)}</li>`).join("");
    }
    $("btn-call").href = "tel:" + tel;
    $("btn-sms").href = "sms:" + tel;
    $("btn-sms").addEventListener("click", (e) => {
      e.currentTarget.href =
        "sms:" +
        tel +
        (lastInquirySummary ? "?&body=" + encodeURIComponent(lastInquirySummary) : "");
    });

    const kb = $("btn-kakao");
    if (s.kakao) {
      kb.href = s.kakao;
      kb.hidden = false;
    } else if (s.kakaoId) {
      kb.removeAttribute("target");
      kb.removeAttribute("rel");
      kb.setAttribute("role", "button");
      kb.querySelector("span").textContent = "카톡 ID";
      kb.hidden = false;
      kb.addEventListener("click", (e) => {
        e.preventDefault();
        copy(
          s.kakaoId,
          `카톡 ID "${s.kakaoId}" 복사 완료! 카톡 친구 추가 → ID로 검색에 붙여넣어 주세요.`,
          3000
        );
      });
    }

    // 오시는 길
    const infoEl = $("visit-info");
    if (infoEl) {
      const row = (k, v) => `<div class="visit__row"><dt>${k}</dt><dd>${v}</dd></div>`;
      infoEl.innerHTML = [
        [
          "주소",
          s.address &&
            `${phrases(s.address)} <button type="button" class="mini-copy-btn" data-copy-address>복사</button>`,
        ],
        ["영업시간", s.hours && s.hours.split(" · ").map(esc).join("<br>")],
        ["전화", s.phone && `<a href="tel:${tel}">${esc(s.phone)}</a>`],
        [
          "카톡 ID",
          s.kakaoId &&
            `${esc(s.kakaoId)} <button type="button" class="mini-copy-btn" data-copy-kakao>복사</button>`,
        ],
      ]
        .filter((r) => r[1])
        .map(([k, v]) => row(k, v))
        .join("");
    }

    const pk = $("visit-parking");
    if (pk) {
      pk.innerHTML = (s.parking || [])
        .map(([k, v]) => `<div class="visit__row"><dt>${esc(k)}</dt><dd>${phrases(v)}</dd></div>`)
        .join("");
    }

    const frame = $("visit-frame");
    if (frame && s.mapPoint) {
      frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(s.mapPoint)}&z=17&hl=ko&output=embed`;
    }
    const naver = $("visit-map");
    if (naver && s.mapQuery) naver.href = `https://map.naver.com/p/search/${encodeURIComponent(s.mapQuery)}`;
    const kakaoMap = $("visit-kakaomap");
    if (kakaoMap && s.mapPoint)
      kakaoMap.href = `https://map.kakao.com/link/map/${encodeURIComponent(s.name)},${s.mapPoint}`;
    const ex = $("visit-extras");
    if (ex && s.extras) {
      ex.textContent = s.extras;
      ex.hidden = false;
    }

    updateOpenStatus();
  }

  // ---------- URL 딥링크 ----------
  function tabFromUrl(p) {
    if (p.get("tab")) return p.get("tab");
    const model = p.get("model") || "";
    const repair = p.get("repair");
    const device = p.get("device");
    if (model.startsWith("iphone-") || device === "iphone")
      return repair === "backglass" ? "iphone-parts" : "iphone-lcd";
    if (model.startsWith("galaxy-") || device === "galaxy") return "galaxy";
    if (model.startsWith("ipad-") || device === "ipad") return "ipad";
    return null;
  }

  function init() {
    const mount = $("boards");
    BOARDS.forEach((cfg) => {
      const b = createBoard(cfg);
      mount.appendChild(b.root);
    });
    bindStatic();
    initHeroSearch();

    $("sheet-close")?.addEventListener("click", closeSheet);
    $("sheet-backdrop")?.addEventListener("click", (e) => {
      if (e.target === $("sheet-backdrop")) closeSheet();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSheet();
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-copy-kakao]")) {
        copy(D.shop.kakaoId, `카톡 ID "${D.shop.kakaoId}" 복사 완료!`);
        return;
      }
      if (e.target.closest("[data-copy-address]")) {
        copy(D.shop.address, "매장 주소를 복사했어요.");
        return;
      }
      const go = e.target.closest("[data-go]");
      if (go) {
        const b = boardInstances.find((x) => x.hasTab(go.dataset.go));
        if (b) {
          e.preventDefault();
          b.open(go.dataset.go);
        }
      }
    });

    document.addEventListener(
      "error",
      (e) => {
        if (e.target.tagName === "IMG" && e.target.closest(".model-card, .quote__photo, .hero-search__item")) {
          e.target.remove();
        }
      },
      true
    );

    const p = new URLSearchParams(location.search);
    const tabId = tabFromUrl(p);
    const target = tabId && boardInstances.find((b) => b.hasTab(tabId));
    if (target) target.open(tabId, p.get("model"));
  }

  init();
})();
