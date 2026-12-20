(async () => {
  const CONFIG = {
    from: "Dhaka",
    to: "Cox's Bazar",
    date: "26-Dec-2026", // DD-Mon-YYYY
    seatClass: "AC_B", // S_CHAIR, SNIGDHA, AC_S, AC_B, F_SEAT, F_BERTH, SHOVAN ...
    trainName: "COXS BAZAR EXPRESS",
    seatCount: 4, // 1–4
    sameCoach: true,
    preferredCoaches: [], // e.g. ['THA', 'DA']
    onlyPreferredCoaches: false,
    preferredSeats: [], // e.g. ['THA-10', 'THA-11']
    startAt: "08:00:00", // e.g. '08:00:00' (your local time); '' = start now
    pollMs: 5000, // minimum 5000
    maxAttempts: 300,
    sel: {
      trainCard: "app-single-trip, .single-trip-wrapper", // unverified
      classBlock: ".single-seat-class, .seat-class", // unverified
      coachSelect: "#select-bogie",
      coachLabel: ".deck-text",
      seatBtn: ".seat_layout button.btn-seat",
    },
  };

  CONFIG.pollMs = Math.max(5000, CONFIG.pollMs);
  CONFIG.seatCount = Math.min(Math.max(1, CONFIG.seatCount), 4);
  window.__brStop = false;

  const log = (...a) =>
    console.log("%c[BR]", "color:#0a7;font-weight:bold", ...a);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const stopped = () => window.__brStop === true;
  const visible = (el) => el && el.offsetParent !== null;
  const byText = (root, sel, re) =>
    [...root.querySelectorAll(sel)].filter(
      (el) => visible(el) && re.test(el.textContent.trim()),
    );

  // Resolves the instant fn() returns something truthy, driven by DOM changes
  function waitFor(fn, timeout = 10000) {
    return new Promise((resolve) => {
      let finished = false,
        obs,
        timer;
      const done = (v) => {
        if (finished) return;
        finished = true;
        obs.disconnect();
        clearTimeout(timer);
        resolve(v);
      };
      const check = () => {
        if (stopped()) return done(null);
        const r = fn();
        if (r && (!Array.isArray(r) || r.length)) done(r);
      };
      obs = new MutationObserver(check);
      obs.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["class", "disabled"],
      });
      timer = setTimeout(() => done(null), timeout);
      check();
    });
  }

  function beep() {
    try {
      const ctx = new AudioContext(),
        o = ctx.createOscillator();
      o.connect(ctx.destination);
      o.frequency.value = 880;
      o.start();
      setTimeout(() => {
        o.stop();
        ctx.close();
      }, 1200);
    } catch {}
  }

  function spaNavigate() {
    const q = new URLSearchParams({
      fromcity: CONFIG.from,
      tocity: CONFIG.to,
      doj: CONFIG.date,
      class: CONFIG.seatClass,
      _t: Date.now(),
    });
    history.pushState({}, "", `/booking/train/search?${q}`);
    dispatchEvent(new PopStateEvent("popstate", { state: {} }));
  }

  async function waitUntilStart() {
    if (!CONFIG.startAt) return;
    const [h, m, s = 0] = CONFIG.startAt.split(":").map(Number);
    const target = new Date();
    target.setHours(h, m, s, 0);
    let ms = target - Date.now();
    if (ms <= 0) return;
    log(`Waiting until ${CONFIG.startAt} (${Math.round(ms / 1000)}s)…`);
    while ((ms = target - Date.now()) > 0 && !stopped())
      await sleep(Math.min(ms, 1000));
  }

  // ---------- Seat page ----------
  const isFreeSeat = (b) =>
    b &&
    !b.disabled &&
    b.title.trim() !== "" &&
    !/seat-(booked|hidden|progress)|selected/i.test(b.className);

  const currentCoach = () =>
    (document
      .querySelector(CONFIG.sel.coachLabel)
      ?.textContent.match(/Coach\s*:\s*(\S+)/i) || [])[1]?.toUpperCase();

  const seatsOf = (name) =>
    [...document.querySelectorAll(CONFIG.sel.seatBtn)].filter((b) =>
      b.title.toUpperCase().startsWith(name + "-"),
    );

  function readCoaches(select) {
    const pref = CONFIG.preferredCoaches.map((c) => c.toUpperCase());
    const rank = (n) => (pref.includes(n) ? pref.indexOf(n) : 99);
    return [...select.options]
      .map((o) => ({
        opt: o,
        name: o.text.split(" - ")[0].trim().toUpperCase(),
        free: +((o.text.match(/(\d+)\s*Seat/i) || [])[1] || 0),
      }))
      .filter(
        (c) =>
          c.free > 0 && (!CONFIG.onlyPreferredCoaches || pref.includes(c.name)),
      )
      .sort((a, b) => rank(a.name) - rank(b.name) || b.free - a.free);
  }

  async function selectCoach(select, coach) {
    if (currentCoach() !== coach.name) {
      select.value = coach.opt.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return !!(await waitFor(
      () => currentCoach() === coach.name && seatsOf(coach.name).length,
      6000,
    ));
  }

  async function clickSeat(btn) {
    btn.click();
    if (await waitFor(() => /selected/i.test(btn.className), 5000)) return true;
    if (!isFreeSeat(btn)) {
      log(`⚠ ${btn.title}: changed but not marked "selected". Check the page.`);
      return true;
    }
    return false;
  }

  async function pickSeats(need) {
    const select = await waitFor(() =>
      document.querySelector(CONFIG.sel.coachSelect),
    );
    if (!select) {
      log("Coach dropdown not found.");
      return [];
    }

    const coaches = readCoaches(select);
    log(
      "Coaches with seats:",
      coaches.map((c) => `${c.name}(${c.free})`).join(", ") || "none",
    );

    const picked = [];
    const prefSeats = CONFIG.preferredSeats.map((s) => s.toUpperCase());
    const pRank = (b) => {
      const i = prefSeats.indexOf(b.title.toUpperCase());
      return i < 0 ? 999 : i;
    };

    for (const coach of coaches) {
      if (stopped() || picked.length >= need) break;
      if (CONFIG.sameCoach && !picked.length && coach.free < need) continue;
      if (!(await selectCoach(select, coach))) {
        log(`Couldn't open ${coach.name}`);
        continue;
      }

      const free = seatsOf(coach.name)
        .filter(isFreeSeat)
        .sort((a, b) => pRank(a) - pRank(b));
      for (const btn of free) {
        if (stopped() || picked.length >= need) break;
        if (await clickSeat(btn)) {
          picked.push(btn.title);
          log("Held", btn.title);
        }
      }
      if (CONFIG.sameCoach && picked.length) break;
    }
    return picked;
  }

  // ---------- Main ----------
  const looksLoggedIn =
    Object.keys(localStorage).some((k) => /token|auth|user/i.test(k)) ||
    /logout|my profile/i.test(document.body.innerText);
  if (!looksLoggedIn) {
    alert("Log in to eticket.railway.gov.bd first.");
    return;
  }

  await waitUntilStart();
  const trainRe = new RegExp(CONFIG.trainName, "i");
  const classRe = new RegExp(CONFIG.seatClass.replace("_", "[_ ]?"), "i");

  for (
    let attempt = 1;
    attempt <= CONFIG.maxAttempts && !stopped();
    attempt++
  ) {
    if (!document.querySelector(CONFIG.sel.coachSelect)) {
      log(`Attempt ${attempt}: searching…`);
      spaNavigate();

      const cards = await waitFor(
        () =>
          [...document.querySelectorAll(CONFIG.sel.trainCard)].filter((c) =>
            trainRe.test(c.innerText),
          ),
        12000,
      );
      if (!cards) {
        log("Train not listed yet.");
        await sleep(CONFIG.pollMs);
        continue;
      }

      let bookBtn = null;
      for (const card of cards) {
        const blocks = [...card.querySelectorAll(CONFIG.sel.classBlock)];
        for (const b of blocks.length ? blocks : [card]) {
          if (!classRe.test(b.innerText)) continue;
          const m = b.innerText.match(/available[^\d]*(\d+)/i);
          if (m && +m[1] === 0) continue;
          bookBtn = byText(b, "button", /book\s*now/i).find((x) => !x.disabled);
          if (bookBtn) break;
        }
        if (bookBtn) break;
      }
      if (!bookBtn) {
        log("No seats in that class yet.");
        await sleep(CONFIG.pollMs);
        continue;
      }
      bookBtn.click();
    }

    const picked = await pickSeats(CONFIG.seatCount);
    if (!picked.length) {
      log("No seats held. Retrying.");
      await sleep(CONFIG.pollMs);
      continue;
    }

    const cont = await waitFor(
      () =>
        byText(document, "button", /continue\s*purchase/i).find(
          (b) => !b.disabled,
        ),
      6000,
    );
    if (cont) {
      cont.click();
      log("Clicked CONTINUE PURCHASE");
    } else log("CONTINUE PURCHASE not found. Click it yourself.");

    beep();
    alert(
      `Held ${picked.length} seat(s): ${picked.join(", ")}\nEnter the OTP and pay before the timer runs out.`,
    );
    return;
  }
  log(stopped() ? "Stopped by user." : "Gave up after max attempts.");
})();
