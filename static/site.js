/* Interactive layer for the AI agents site: scroll reveals and agent
   hover previews. Vanilla JS only, no dependencies. Every effect
   degrades gracefully: if JS fails, the page renders exactly as before;
   touch devices and reduced-motion preferences get the static page. */
(function () {
  'use strict';

  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Scroll reveals. Sections fade and rise slightly into view, once.
     The reveal class is added by JS only, so no-JS and reduced-motion
     visitors always see the full content. */
  var revealTargets = document.querySelectorAll('main section');
  if (revealTargets.length && 'IntersectionObserver' in window && !reducedMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  /* 2. Agent hover previews. Hovering an agent card shows a small
     preview that follows the cursor with the agent's live sample
     result. Cards carry their own data-preview key or inherit it from
     their section. Desktop pointers only; the preview never takes the
     pointer, so each card's own Run it live link stays the clickable
     link. */
  var PREVIEWS = {
    '1': { title: 'Agent 1: Change orders & variations', result: 'CO-047 validated $31,339, saved $17,161' },
    '2': { title: 'Agent 2: Daily safety inspections', result: 'INSP-2026-12-06, 3 findings' },
    '3': { title: 'Agent 3: Pay requisition review', result: 'PAY-004 certified $72,850, overclaim $18,650' }
  };
  var previewCards = [];
  document.querySelectorAll('.card').forEach(function (card) {
    var key = card.getAttribute('data-preview');
    if (!key) {
      var section = card.closest('section[data-preview]');
      if (section) key = section.getAttribute('data-preview');
    }
    if (key && PREVIEWS[key]) previewCards.push({ el: card, key: key });
  });
  if (previewCards.length && finePointer && !reducedMotion) {
    var preview = document.createElement('div');
    preview.className = 'wf-preview';
    preview.setAttribute('aria-hidden', 'true');
    preview.innerHTML = '<p class="wf-preview-title"></p>' +
      '<p class="wf-preview-result"></p>' +
      '<p class="wf-preview-run">Run it live &rarr;</p>';
    document.body.appendChild(preview);
    var previewTitle = preview.querySelector('.wf-preview-title');
    var previewResult = preview.querySelector('.wf-preview-result');
    var mouseX = 0, mouseY = 0, previewX = 0, previewY = 0;
    var previewRaf = null, previewVisible = false;

    function placePreview() {
      previewX += (mouseX - previewX) * 0.2;
      previewY += (mouseY - previewY) * 0.2;
      var w = preview.offsetWidth, h = preview.offsetHeight;
      var x = Math.min(previewX + 18, window.innerWidth - w - 8);
      var y = Math.min(previewY + 18, window.innerHeight - h - 8);
      x = Math.max(8, x);
      y = Math.max(8, y);
      preview.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px)';
      if (previewVisible) {
        previewRaf = requestAnimationFrame(placePreview);
      } else {
        previewRaf = null;
      }
    }
    function showPreview(key) {
      var data = PREVIEWS[key];
      if (!data) return;
      previewTitle.textContent = data.title;
      previewResult.textContent = data.result;
      previewVisible = true;
      preview.classList.add('show');
      previewX = mouseX;
      previewY = mouseY;
      if (previewRaf === null) previewRaf = requestAnimationFrame(placePreview);
    }
    function hidePreview() {
      previewVisible = false;
      preview.classList.remove('show');
    }

    previewCards.forEach(function (item) {
      item.el.addEventListener('mouseenter', function () { showPreview(item.key); });
      item.el.addEventListener('mouseleave', hidePreview);
    });
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    window.addEventListener('scroll', hidePreview, { passive: true });
  }
})();
