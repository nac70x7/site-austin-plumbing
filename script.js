(function () {
  'use strict';

  // Navigation
  var navToggle = document.getElementById('nav-toggle');
  var navIcon = document.getElementById('nav-icon');
  var mobileMenu = document.getElementById('mobile-menu');
  var nav = document.getElementById('nav');

  navToggle.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.toggle('is-open');
    navIcon.className = isOpen ? 'ph ph-x' : 'ph ph-list';
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  var mobileLinks = document.querySelectorAll('.mobile-menu__link');
  for (var i = 0; i < mobileLinks.length; i++) {
    mobileLinks[i].addEventListener('click', function () {
      mobileMenu.classList.remove('is-open');
      navIcon.className = 'ph ph-list';
      document.body.style.overflow = '';
    });
  }

  // Nav scroll shadow
  window.addEventListener('scroll', function () {
    nav.classList.toggle('nav--scrolled', window.scrollY > 10);
  }, { passive: true });

  // Scroll reveal with Intersection Observer
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add('is-visible');
          revealObserver.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    for (var k = 0; k < reveals.length; k++) {
      revealObserver.observe(reveals[k]);
    }
  } else {
    // Fallback: show all
    for (var l = 0; l < reveals.length; l++) {
      reveals[l].classList.add('is-visible');
    }
  }

  // Form handling
  var contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    contactForm.innerHTML =
      '<div class="form-success">' +
        '<i class="ph ph-check-circle"></i>' +
        '<h3>Thank You!</h3>' +
        '<p>We\'ll get back to you within 2 hours. For immediate help, call us directly.</p>' +
        '<a href="tel:5125550147" class="btn-primary" style="margin-top: 24px;">' +
          '<i class="ph ph-phone"></i> Call (512) 555-0147' +
        '</a>' +
      '</div>';
  });

  // Smooth scroll for anchor links (nav)
  var anchors = document.querySelectorAll('a[href^="#"]');
  for (var m = 0; m < anchors.length; m++) {
    anchors[m].addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = nav.offsetHeight + 16;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  }
})();
