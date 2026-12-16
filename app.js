/**
 * Lumen — AI Writing Assistant (Frontend Demo)
 * Clean, modular vanilla JS for theme toggle, hero typing, chat demo,
 * monthly/yearly pricing switch, testimonial carousel, FAQ accordion, and signup.
 */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const prefersReducedMotion = () =>
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  /* Theme Toggle (Light / Dark Neo-Brutalist) */
  function initTheme() {
    const root = document.documentElement;
    const btn = $('#themeToggle');
    if (!btn) return;

    const setTheme = (theme) => {
      root.dataset.theme = theme;
      btn.textContent = theme === 'dark' ? '☀' : '☾';
      btn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
      try {
        localStorage.setItem('lumen_theme', theme);
      } catch {
        // Ignore private browsing storage restrictions
      }
    };

    let saved = null;
    try {
      saved = localStorage.getItem('lumen_theme');
    } catch {
      saved = null;
    }
    setTheme(saved === 'dark' || saved === 'light' ? saved : 'light');

    btn.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* Mobile Navigation Drawer */
  function initMobileNav() {
    const toggle = $('#menuToggle');
    const drawer = $('#mobileNav');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '✕' : '☰';
    };

    toggle.addEventListener('click', () => setOpen(drawer.hidden));
    $$('a', drawer).forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
  }

  /* Hero Live Typing Comparison */
  function initHeroTyping() {
    const rawEl = $('#heroRaw');
    const cleanEl = $('#heroClean');
    const tagEl = $('#heroNoteTag');
    const nextBtn = $('#heroNextBtn');
    if (!rawEl || !cleanEl) return;

    const pairs = [
      {
        tag: 'Team Slack',
        raw: 'mtg moved thurs 3pm, need slides done, john wants budget nums, pls confirm thx',
        clean:
          "Hi team — quick heads-up that Thursday's meeting moved to 3 PM. Please wrap up your slides beforehand and drop in the budget figures John asked for. Let me know once you've seen this.",
      },
      {
        tag: 'Biology Notes',
        raw: 'osmosis = water moves low to high conc thru membrane, zero energy needed, imp for cells',
        clean:
          "Osmosis is water moving across a semipermeable membrane toward the higher solute concentration. It doesn't require energy and helps cells keep their fluid balanced.",
      },
    ];

    let index = 0;
    let token = 0;

    async function typeText(el, text, delay, runId) {
      el.textContent = '';
      el.classList.add('is-typing');
      if (prefersReducedMotion()) {
        el.textContent = text;
        el.classList.remove('is-typing');
        return true;
      }
      for (const char of text) {
        if (runId !== token) return false;
        el.textContent += char;
        await wait(delay);
      }
      el.classList.remove('is-typing');
      return runId === token;
    }

    async function runLoop(startAt) {
      const runId = ++token;
      let i = startAt;
      while (runId === token) {
        const pair = pairs[i % pairs.length];
        if (tagEl) tagEl.textContent = pair.tag;
        cleanEl.textContent = '';
        cleanEl.classList.remove('is-typing');

        if (!(await typeText(rawEl, pair.raw, 24, runId))) return;
        await wait(prefersReducedMotion() ? 100 : 400);
        if (runId !== token) return;

        if (!(await typeText(cleanEl, pair.clean, 15, runId))) return;
        await wait(3200);
        i += 1;
        index = i % pairs.length;
      }
    }

    nextBtn?.addEventListener('click', () => {
      index = (index + 1) % pairs.length;
      runLoop(index);
    });

    runLoop(0);
  }

  /* Simulated Chat Demo (Word-by-Word + Typing Dots + Copy) */
  function initChatDemo() {
    const promptsEl = $('#promptButtons');
    const logEl = $('#chatLog');
    const footerEl = $('#chatFooter');
    const copyBtn = $('#copyChatBtn');
    const copyStatus = $('#copyStatus');
    if (!promptsEl || !logEl) return;

    const replies = {
      'Summarize meeting notes':
        'Summary: The team agreed to launch the beta on March 4. Design will finish onboarding by Friday, engineering will fix the two sync bugs, and marketing will prepare the announcement. Next check-in is Monday.',
      'Write a polite follow-up':
        "Hey Sam — hope your week is going well. I'm following up on my earlier note about the project timeline. Whenever you have a moment, could you share a quick update? Happy to jump on a call if that's easier.",
      'Explain photosynthesis simply':
        'Plants make food from sunlight. Leaves absorb light, take in carbon dioxide and water, and turn them into sugar for energy — releasing the oxygen we breathe.',
      'Translate to Spanish':
        '“Thank you for your help. I’ll send the report tomorrow morning.” → «Gracias por tu ayuda. Te enviaré el informe mañana por la mañana.»',
    };

    let streamToken = 0;
    let latestReply = '';

    async function playPrompt(prompt, activeBtn) {
      const runId = ++streamToken;
      latestReply = '';
      if (footerEl) footerEl.hidden = true;
      if (copyStatus) copyStatus.textContent = '';

      $$('button', promptsEl).forEach((b) => b.classList.toggle('is-active', b === activeBtn));
      logEl.replaceChildren();

      const userMsg = document.createElement('div');
      userMsg.className = 'chat-bubble is-user';
      userMsg.textContent = prompt;

      const aiMsg = document.createElement('div');
      aiMsg.className = 'chat-bubble is-assistant';
      const dots = document.createElement('span');
      dots.className = 'typing-dots';
      dots.setAttribute('aria-label', 'Lumen is typing');
      dots.innerHTML = '<span></span><span></span><span></span>';
      aiMsg.appendChild(dots);

      logEl.append(userMsg, aiMsg);

      if (!prefersReducedMotion()) {
        await wait(850);
        if (runId !== streamToken) return;
      }

      const fullText = replies[prompt];
      latestReply = fullText;

      if (prefersReducedMotion()) {
        aiMsg.textContent = fullText;
      } else {
        aiMsg.textContent = '';
        for (const word of fullText.split(' ')) {
          if (runId !== streamToken) return;
          aiMsg.textContent += (aiMsg.textContent ? ' ' : '') + word;
          await wait(38);
        }
      }

      if (footerEl) footerEl.hidden = false;
    }

    Object.keys(replies).forEach((prompt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = prompt;
      btn.addEventListener('click', () => playPrompt(prompt, btn));
      promptsEl.appendChild(btn);
    });

    copyBtn?.addEventListener('click', async () => {
      if (!latestReply) return;
      try {
        await navigator.clipboard.writeText(latestReply);
        if (copyStatus) copyStatus.textContent = 'Copied ✓';
      } catch {
        if (copyStatus) copyStatus.textContent = 'Select text to copy';
      }
    });
  }

  /* Monthly / Yearly Pricing Switch */
  function initPricingToggle() {
    const toggle = $('#billingSwitch');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const yearly = toggle.classList.toggle('is-yearly');
      toggle.setAttribute('aria-checked', String(yearly));
      $$('[data-monthly]').forEach((el) => {
        el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
      });
    });
  }

  /* Testimonial Quote Carousel */
  function initTestimonials() {
    const textEl = $('#quoteText');
    const authorEl = $('#quoteAuthor');
    const dotsEl = $('#quoteDots');
    const prevBtn = $('#prevQuoteBtn');
    const nextBtn = $('#nextQuoteBtn');
    if (!textEl || !authorEl || !dotsEl) return;

    const quotes = [
      ['Lumen cut my morning email time in half. It still sounds like me, just clearer.', 'Priya, Product Manager'],
      ['My biology study notes finally make sense before exams. Zero filler.', 'Arjun, Engineering Student'],
      ['The tone options are spot-on. Our small team writes consistently without sounding robotic.', 'Maria, Marketing Lead'],
    ];

    let current = 0;
    let timer = null;

    const showQuote = (idx) => {
      current = (idx + quotes.length) % quotes.length;
      textEl.style.opacity = '0';
      setTimeout(() => {
        textEl.textContent = `“${quotes[current][0]}”`;
        authorEl.textContent = quotes[current][1];
        textEl.style.opacity = '1';
        $$('button', dotsEl).forEach((d, i) => d.classList.toggle('is-active', i === current));
      }, 180);
    };

    const restartTimer = () => {
      clearInterval(timer);
      timer = setInterval(() => showQuote(current + 1), 5000);
    };

    quotes.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Quote ${idx + 1}`);
      dot.addEventListener('click', () => {
        showQuote(idx);
        restartTimer();
      });
      dotsEl.appendChild(dot);
    });

    prevBtn?.addEventListener('click', () => {
      showQuote(current - 1);
      restartTimer();
    });
    nextBtn?.addEventListener('click', () => {
      showQuote(current + 1);
      restartTimer();
    });

    showQuote(0);
    restartTimer();
  }

  /* Single-Open FAQ Accordion */
  function initFaq() {
    const items = $$('.faq-item');
    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  /* Footer Early Access Form (UI-only) */
  function initSignupForm() {
    const form = $('#signupForm');
    const input = $('#emailInput');
    const status = $('#signupStatus');
    if (!form || !input || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (/^\S+@\S+\.\S+$/.test(email)) {
        status.textContent = "You're on the list! Check your inbox soon.";
        status.className = 'signup-status is-ok';
        input.value = '';
      } else {
        status.textContent = 'Please enter a valid email address.';
        status.className = 'signup-status is-err';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initHeroTyping();
    initChatDemo();
    initPricingToggle();
    initTestimonials();
    initFaq();
    initSignupForm();
  });
})();
