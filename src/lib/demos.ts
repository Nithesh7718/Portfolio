export function initDemos(register?: (fn: () => void) => void) {
  const reg = register || (() => {});
  const root = document.querySelector<HTMLElement>('[data-demo-root]');
  if (!root) return;

  const type = root.dataset.demoRoot;

  // Helper for roving tabindex & arrow-key navigation in pill groups
  const setupRovingKeyboard = (buttons: HTMLButtonElement[], onActivate?: (btn: HTMLButtonElement, idx: number) => void) => {
    buttons.forEach((btn, idx) => {
      const onKeyDown = (e: KeyboardEvent) => {
        let targetIdx = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          targetIdx = (idx + 1) % buttons.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          targetIdx = (idx - 1 + buttons.length) % buttons.length;
        } else if (e.key === 'Home') {
          targetIdx = 0;
        } else if (e.key === 'End') {
          targetIdx = buttons.length - 1;
        }

        if (targetIdx >= 0) {
          e.preventDefault();
          const target = buttons[targetIdx];
          target.focus();
          if (onActivate) onActivate(target, targetIdx);
        }
      };
      btn.addEventListener('keydown', onKeyDown);
      reg(() => btn.removeEventListener('keydown', onKeyDown));
    });
  };

  if (type === 'foundersignal') {
    const samples = [
      {
        meta: 'Speaker: Ops Lead · 00:14:22',
        quote: '"We will ship the vendor CSV import fix by Friday 6 PM IST so Priya can run payroll reconciliation."',
        commitment: 'Ship vendor CSV import fix before Friday 18:00 IST',
        state: 'FACT · Confidence 0.94 (Explicit owner + deadline)',
      },
      {
        meta: 'Speaker: Founder · 00:29:08',
        quote: '"Let’s earmark roughly ₹1.2L for cloud GPU credits next quarter if pilot usage doubles."',
        commitment: 'Conditional ₹1.2L GPU budget allocation (requires approval)',
        state: 'INFERRED · Confidence 0.78 (Conditional spend gated by human check)',
      },
      {
        meta: 'Speaker: Client Lead · 00:41:50',
        quote: '"Someone from onboarding should probably follow up with the new Coimbatore clinic soon."',
        commitment: 'Unassigned follow-up with Coimbatore clinic',
        state: 'UNKNOWN · Confidence 0.42 (Missing owner and due date)',
      },
    ];

    let activeIdx = 0;
    // Preserve review state across excerpts
    const approvedStates = [false, false, false];

    const metaEl = root.querySelector<HTMLElement>('[data-fs-meta]');
    const quoteEl = root.querySelector<HTMLElement>('[data-fs-quote]');
    const commitEl = root.querySelector<HTMLElement>('[data-fs-commitment]');
    const stateEl = root.querySelector<HTMLElement>('[data-fs-state]');
    const approvalLabel = root.querySelector<HTMLElement>('[data-fs-approval-label]');
    const approveBtn = root.querySelector<HTMLButtonElement>('[data-fs-approve]');
    const sampleBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-fs-sample]'));

    const render = () => {
      const s = samples[activeIdx];
      const isApproved = approvedStates[activeIdx];
      if (metaEl) metaEl.textContent = s.meta;
      if (quoteEl) quoteEl.textContent = s.quote;
      if (commitEl) commitEl.textContent = s.commitment;
      if (stateEl) stateEl.textContent = s.state;
      if (approvalLabel) {
        approvalLabel.textContent = isApproved
          ? `Status: Approved by Founder (logged to audit trail: Commit ID #FS-0${activeIdx + 1}-OK)`
          : 'Status: Pending Founder Review';
      }
      if (approveBtn) {
        approveBtn.setAttribute('aria-pressed', String(isApproved));
        const span = approveBtn.querySelector('span');
        if (span) span.textContent = isApproved ? 'Revoke Approval' : 'Approve Commitment';
      }
      sampleBtns.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === activeIdx));
        b.tabIndex = i === activeIdx ? 0 : -1;
      });
    };

    sampleBtns.forEach((btn, i) => {
      const onClick = () => {
        activeIdx = i;
        render();
      };
      btn.addEventListener('click', onClick);
      reg(() => btn.removeEventListener('click', onClick));
    });

    setupRovingKeyboard(sampleBtns, (_, idx) => {
      activeIdx = idx;
      render();
    });

    if (approveBtn) {
      const onApproveClick = () => {
        approvedStates[activeIdx] = !approvedStates[activeIdx];
        render();
      };
      approveBtn.addEventListener('click', onApproveClick);
      reg(() => approveBtn.removeEventListener('click', onApproveClick));
    }

    render();
  }

  if (type === 'ner-shield') {
    const blocked = new Set<string>();
    const btns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-ner-corridor]'));
    const statusEl = root.querySelector<HTMLElement>('[data-ner-status]');
    const routeEl = root.querySelector<HTMLElement>('[data-ner-route]');

    const update = () => {
      if (!statusEl || !routeEl) return;
      if (blocked.size === 0) {
        statusEl.textContent = 'All primary supply arteries clear (Low Risk)';
        routeEl.textContent = 'Guwahati Hub → Shillong → Silchar → Imphal / Aizawl trunk';
      } else {
        const list = Array.from(blocked).join(', ');
        statusEl.textContent = `Disruption detected on ${list} (${blocked.size} corridor alert${blocked.size > 1 ? 's' : ''})`;
        const detours: string[] = [];
        if (blocked.has('NH-27')) detours.push('Reroute Assam–Barak Valley via Jorabat–Nagaon–Lumding rail-road transfer');
        if (blocked.has('NH-10')) detours.push('Bypass NH-10 slide zone via Bagdogra–Melli–Rangpo staging depot');
        if (blocked.has('NH-2')) detours.push('Shift Imphal cargo onto Silchar–Jiribam (NH-37) backup corridor');
        routeEl.textContent = detours.join(' · ');
      }
    };

    btns.forEach((btn, idx) => {
      btn.tabIndex = idx === 0 ? 0 : -1;
      const onClick = () => {
        const id = btn.dataset.nerCorridor || '';
        if (blocked.has(id)) blocked.delete(id);
        else blocked.add(id);
        btn.setAttribute('aria-pressed', String(blocked.has(id)));
        update();
      };
      btn.addEventListener('click', onClick);
      reg(() => btn.removeEventListener('click', onClick));
    });

    setupRovingKeyboard(btns, (btn) => {
      btns.forEach((b) => (b.tabIndex = b === btn ? 0 : -1));
    });
  }

  if (type === 'terminal-paradox') {
    const snippets: Record<string, string> = {
      Python: `def first_missing_positive(nums):\n    # Bug: fails when negatives or gaps exist\n    return sorted(nums)[-1] + 1`,
      Java: `int firstMissingPositive(int[] nums) {\n    // Bug: skips 1..n cyclic placement check\n    return nums.length + 1;\n}`,
      C: `int firstMissing(int* nums, int n) {\n    /* Bug: off-by-one upper bound */\n    return n;\n}`,
      'C++': `int firstMissingPositive(vector<int>& nums) {\n    // Bug: mutates array without index guard\n    return 1;\n}`,
      JavaScript: `function firstMissingPositive(nums) {\n  // Bug: lexical sort breaks negative numbers\n  return nums.sort()[nums.length - 1] + 1;\n}`,
    };

    let door = 'Door 01 · Array Paradox';
    let lang = 'Python';
    let doorLocked = true;

    const doorBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tp-door]'));
    const langBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tp-lang]'));
    const traceEl = root.querySelector<HTMLElement>('[data-tp-trace]');
    const snippetEl = root.querySelector<HTMLElement>('[data-tp-snippet]');
    const resetBtn = root.querySelector<HTMLButtonElement>('[data-tp-reset]');

    const render = () => {
      if (traceEl) {
        traceEl.textContent = doorLocked
          ? `Locked: ${door} (siblings locked) | Round 2 Runtime: ${lang}`
          : `Unlocked: Pick any door for Round 1 | Round 2 Runtime: ${lang}`;
      }
      if (snippetEl) snippetEl.textContent = snippets[lang] || '';

      doorBtns.forEach((b) => {
        const isChosen = b.dataset.tpDoor === door;
        b.setAttribute('aria-pressed', String(isChosen));
        b.disabled = doorLocked && !isChosen;
        b.style.opacity = doorLocked && !isChosen ? '0.4' : '1';
        b.tabIndex = isChosen ? 0 : -1;
      });

      langBtns.forEach((b) => {
        const isChosen = b.dataset.tpLang === lang;
        b.setAttribute('aria-pressed', String(isChosen));
        b.tabIndex = isChosen ? 0 : -1;
      });

      if (resetBtn) {
        resetBtn.disabled = !doorLocked;
        resetBtn.style.opacity = doorLocked ? '1' : '0.5';
      }
    };

    doorBtns.forEach((b) => {
      const onClick = () => {
        door = b.dataset.tpDoor || door;
        doorLocked = true;
        render();
      };
      b.addEventListener('click', onClick);
      reg(() => b.removeEventListener('click', onClick));
    });

    langBtns.forEach((b) => {
      const onClick = () => {
        lang = b.dataset.tpLang || lang;
        render();
      };
      b.addEventListener('click', onClick);
      reg(() => b.removeEventListener('click', onClick));
    });

    if (resetBtn) {
      const onReset = () => {
        doorLocked = false;
        render();
      };
      resetBtn.addEventListener('click', onReset);
      reg(() => resetBtn.removeEventListener('click', onReset));
    }

    setupRovingKeyboard(doorBtns, (btn) => {
      if (!doorLocked || btn.dataset.tpDoor === door) {
        door = btn.dataset.tpDoor || door;
        doorLocked = true;
        render();
      }
    });

    setupRovingKeyboard(langBtns, (btn) => {
      lang = btn.dataset.tpLang || lang;
      render();
    });

    render();
  }

  if (type === 'webedx') {
    const input = root.querySelector<HTMLTextAreaElement>('[data-webedx-input]');
    const frame = root.querySelector<HTMLIFrameElement>('[data-webedx-frame]');
    const checks = root.querySelector<HTMLElement>('[data-webedx-checks]');
    const resetBtn = root.querySelector<HTMLButtonElement>('[data-webedx-reset]');
    const initial = input?.value || '';

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const run = () => {
      if (!input || !frame || !checks) return;
      // Cap input length to prevent denial-of-service on massive pastes
      const rawHtml = input.value.slice(0, 10000);

      // Inject Content Security Policy to prevent outbound calls or frame escapes
      const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">`;
      const baseStyle = `<style>body{margin:14px;font-family:system-ui,-apple-system,sans-serif;background:#11151d;color:#f2f1ec}button{padding:8px 12px;background:#59b2ff;color:#08090c;border:0;font-weight:600;cursor:pointer;border-radius:2px}</style>`;
      frame.srcdoc = `<!doctype html><html><head>${csp}${baseStyle}</head><body>${rawHtml}</body></html>`;

      const parser = new DOMParser();
      const doc = parser.parseFromString(rawHtml, 'text/html');

      const results = [
        { label: 'Has <h1> heading', pass: doc.querySelectorAll('h1').length >= 1 },
        { label: 'Has <p> summary', pass: doc.querySelectorAll('p').length >= 1 },
        {
          label: 'Uses semantic <button type="button"> with text',
          pass: Array.from(doc.querySelectorAll('button')).some(
            (b) => (b.getAttribute('type') === 'button' || !b.hasAttribute('type')) && (b.textContent || '').trim().length > 0,
          ),
        },
      ];

      // Safely build DOM nodes instead of raw HTML string interpolation
      checks.replaceChildren(
        ...results.map((r) => {
          const li = document.createElement('li');
          li.className = 'chip';
          li.style.borderColor = r.pass ? 'var(--page-accent)' : '#ff6b6b';
          li.style.color = r.pass ? 'var(--page-accent)' : '#ff8e8e';
          li.textContent = `${r.pass ? 'PASS' : 'FAIL'} · ${r.label}`;
          return li;
        }),
      );
    };

    const debouncedRun = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(run, 100);
    };

    if (input) {
      input.addEventListener('input', debouncedRun);
      reg(() => {
        input.removeEventListener('input', debouncedRun);
        if (debounceTimer) clearTimeout(debounceTimer);
      });
    }

    if (resetBtn) {
      const onReset = () => {
        if (input) {
          input.value = initial;
          run();
        }
      };
      resetBtn.addEventListener('click', onReset);
      reg(() => resetBtn.removeEventListener('click', onReset));
    }

    run();
  }
}
