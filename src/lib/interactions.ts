import { initDemos } from './demos';
import { setupPageMotion, cleanupPageMotion, playRouteCurtain } from './motion';
import { startScroll, stopScroll, scrollToTarget, ScrollTrigger } from './smooth';

let pageCleanupFns: Array<() => void> = [];

function register(fn: () => void) {
  pageCleanupFns.push(fn);
}

function initMobileDrawer() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
  const shell = document.querySelector<HTMLElement>('[data-site-shell]');
  if (!toggle || !drawer) return;

  const setOpen = (open: boolean) => {
    drawer.dataset.open = String(open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    if (shell) {
      if (open) shell.setAttribute('inert', '');
      else shell.removeAttribute('inert');
    }
    if (open) {
      stopScroll();
      closeBtn?.focus();
    } else {
      startScroll();
    }
  };

  const onToggle = () => setOpen(drawer.dataset.open !== 'true');
  const onClose = () => {
    setOpen(false);
    toggle.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && drawer.dataset.open === 'true') {
      onClose();
    }
  };

  toggle.addEventListener('click', onToggle);
  closeBtn?.addEventListener('click', onClose);
  document.addEventListener('keydown', onKeyDown);

  drawer.querySelectorAll('a').forEach((link) => {
    const onLinkClick = () => setOpen(false);
    link.addEventListener('click', onLinkClick);
    register(() => link.removeEventListener('click', onLinkClick));
  });

  register(() => {
    toggle.removeEventListener('click', onToggle);
    closeBtn?.removeEventListener('click', onClose);
    document.removeEventListener('keydown', onKeyDown);
    if (shell) shell.removeAttribute('inert');
    startScroll();
  });
}

function initWorkFilters() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter-kind]');
  const rows = document.querySelectorAll<HTMLElement>('[data-work-kind]');
  const countEl = document.querySelector<HTMLElement>('[data-work-count]');
  if (!buttons.length || !rows.length) return;

  const applyFilter = (kind: string) => {
    let visibleCount = 0;
    rows.forEach((row) => {
      const match = kind === 'All' || row.dataset.workKind === kind;
      if (match) {
        row.removeAttribute('hidden');
        row.style.opacity = '1';
        row.style.visibility = 'visible';
        visibleCount++;
      } else {
        row.setAttribute('hidden', '');
      }
    });
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filterKind === kind));
    });
    if (countEl) {
      countEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}`;
    }
    ScrollTrigger.refresh();
  };

  buttons.forEach((btn) => {
    const onClick = () => applyFilter(btn.dataset.filterKind || 'All');
    btn.addEventListener('click', onClick);
    register(() => btn.removeEventListener('click', onClick));
  });
}

function initCopyEmail() {
  const btn = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  if (!btn) return;
  const label = btn.querySelector('span');
  const original = label?.textContent || 'Copy Email';

  const onClick = async () => {
    const email = btn.dataset.copyEmail || '';
    try {
      await navigator.clipboard.writeText(email);
      if (label) label.textContent = email ? `Copied ${email}` : 'Copied';
      window.setTimeout(() => {
        if (label) label.textContent = original;
      }, 2200);
    } catch {
      if (label) label.textContent = email;
    }
  };

  btn.addEventListener('click', onClick);
  register(() => btn.removeEventListener('click', onClick));
}

function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const submitSpan = submitBtn?.querySelector('span');
  const statusEl = form.querySelector<HTMLElement>('[data-form-status]');

  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]'),
  ).filter((el) => el.name !== 'website');

  const validateField = (field: HTMLInputElement | HTMLTextAreaElement): string => {
    const val = field.value.trim();
    if (field.name === 'name' && val.length < 2) {
      return 'Enter your name (at least 2 characters).';
    }
    if (field.name === 'email') {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      if (!ok) return 'Enter a valid email address.';
    }
    if (field.name === 'message' && val.length < 10) {
      return 'Write at least 10 characters so I know how to help.';
    }
    return '';
  };

  const setFieldError = (field: HTMLInputElement | HTMLTextAreaElement, message: string) => {
    const errEl = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
    } else {
      field.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  };

  fields.forEach((field) => {
    const onBlur = () => {
      if (field.value.trim().length > 0 || field.dataset.touched === 'true') {
        field.dataset.touched = 'true';
        setFieldError(field, validateField(field));
      }
    };
    const onInput = () => {
      field.dataset.touched = 'true';
      if (field.getAttribute('aria-invalid') === 'true') {
        setFieldError(field, validateField(field));
      }
    };
    field.addEventListener('blur', onBlur);
    field.addEventListener('input', onInput);
    register(() => {
      field.removeEventListener('blur', onBlur);
      field.removeEventListener('input', onInput);
    });
  });

  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null;

    fields.forEach((field) => {
      field.dataset.touched = 'true';
      const err = validateField(field);
      setFieldError(field, err);
      if (err && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      (firstInvalid as HTMLElement).focus();
      if (statusEl) {
        statusEl.dataset.state = 'error';
        statusEl.textContent = 'Please fix the highlighted field before sending.';
      }
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitSpan) submitSpan.textContent = 'Sending…';
    if (statusEl) {
      statusEl.dataset.state = 'sending';
      statusEl.textContent = 'Sending your message…';
    }

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (res.ok && json.ok) {
        form.reset();
        fields.forEach((f) => {
          delete f.dataset.touched;
          setFieldError(f, '');
        });
        if (statusEl) {
          statusEl.dataset.state = 'sent';
          statusEl.textContent = 'Message delivered. I will reply from nitheshbs.it@gmail.com.';
        }
      } else {
        if (statusEl) {
          statusEl.dataset.state = 'error';
          statusEl.textContent =
            json.error || 'Could not send via form right now — email nitheshbs.it@gmail.com directly.';
        }
      }
    } catch {
      if (statusEl) {
        statusEl.dataset.state = 'error';
        statusEl.textContent = 'Network unavailable — please email nitheshbs.it@gmail.com directly.';
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitSpan) submitSpan.textContent = 'Send Message';
    }
  };

  form.addEventListener('submit', onSubmit);
  register(() => form.removeEventListener('submit', onSubmit));
}

function initRouteCurtainTriggers() {
  const links = document.querySelectorAll<HTMLAnchorElement>('a[data-curtain-accent]');
  links.forEach((link) => {
    const onClick = () => {
      playRouteCurtain(link.dataset.curtainAccent, link.dataset.curtainLabel);
    };
    link.addEventListener('click', onClick);
    register(() => link.removeEventListener('click', onClick));
  });
}

function initAnchorLinks() {
  const onDocClick = (e: MouseEvent) => {
    const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
    if (!anchor) return;
    const rawHref = anchor.getAttribute('href') || '';
    if (!rawHref.includes('#')) return;

    const url = new URL(anchor.href, window.location.origin);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) {
      return;
    }
    const target = document.querySelector<HTMLElement>(url.hash);
    if (!target) return;

    e.preventDefault();
    e.stopPropagation();
    scrollToTarget(target, -76);
    if (window.location.hash !== url.hash) {
      window.history.pushState(null, '', url.hash);
    }
  };

  document.addEventListener('click', onDocClick, { capture: true });
  register(() => document.removeEventListener('click', onDocClick, { capture: true }));
}

export function initPageInteractions() {
  cleanupPageInteractions();
  initMobileDrawer();
  initAnchorLinks();
  initWorkFilters();
  initCopyEmail();
  initContactForm();
  initRouteCurtainTriggers();
  initDemos(register);
  setupPageMotion();
}

export function cleanupPageInteractions() {
  pageCleanupFns.forEach((fn) => fn());
  pageCleanupFns = [];
  cleanupPageMotion();
}
