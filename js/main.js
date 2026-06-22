// ФАКТ — Центр независимых экспертиз — shared interactions
document.addEventListener('DOMContentLoaded', function () {

  /* ---- mobile nav ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- scroll reveal ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- services accordion ---- */
  var heads = document.querySelectorAll('.svc-item-head');
  heads.forEach(function (head) {
    var item = head.closest('.svc-item');
    var body = item.querySelector('.svc-item-body');
    head.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
    if (item.classList.contains('open')) {
      body.style.maxHeight = body.scrollHeight + 'px';
    }
    head.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // close others
      document.querySelectorAll('.svc-item.open').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.svc-item-head').setAttribute('aria-expanded', 'false');
          other.querySelector('.svc-item-body').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        head.setAttribute('aria-expanded', 'false');
        body.style.maxHeight = null;
      } else {
        item.classList.add('open');
        head.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---- header background on scroll (subtle) ---- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.style.boxShadow = window.scrollY > 8 ? '0 8px 24px rgba(0,0,0,.25)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- contact form ---- */
  var form = document.getElementById('request-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var status = document.getElementById('form-status');
      var submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправляем…';
      setTimeout(function () {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить заявку';
        if (status) status.classList.add('show');
      }, 700);
    });
  }

  /* ---- service-type prefill from ?service= query (services -> contact link) ---- */
  var select = document.getElementById('service-select');
  if (select) {
    var params = new URLSearchParams(window.location.search);
    var pre = params.get('service');
    if (pre) {
      var opt = Array.from(select.options).find(function (o) { return o.value === pre; });
      if (opt) select.value = pre;
    }
  }

  /* ---- footer year ---- */
  var yearEl = document.getElementById('cur-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
