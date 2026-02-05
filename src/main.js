import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { StarField } from './Hero.js'

gsap.registerPlugin(ScrollTrigger)

document.addEventListener('DOMContentLoaded', () => {

  // --- Stars ---
  new StarField('stars-canvas');

  // --- Custom Cursor ---
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');

  if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      // Dot follows instantly
      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;

      // Outline follows with lag
      gsap.to(cursorOutline, {
        x: posX,
        y: posY,
        duration: 0.15,
        ease: "power2.out"
      });
    });

    // Cursor Hover Effects
    const interactables = document.querySelectorAll('a, button, .btn-magnetic, .toggle-switch');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursorOutline, { scale: 1.5, borderColor: 'var(--accent-cyan)', duration: 0.2 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(cursorOutline, { scale: 1, borderColor: 'rgba(255,255,255,0.5)', duration: 0.2 });
      });
    });
  }

  // --- Magnetic Buttons ---
  const magnets = document.querySelectorAll('.btn-magnetic');
  magnets.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    });
  });

  // --- Hero Animation Entrance (Only on Home) ---
  if (document.querySelector('.hero')) {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from('.navbar', { y: -50, opacity: 0, duration: 1 })
      .from('.hero-headline .split-line', {
        y: 100,
        opacity: 0,
        skewY: 7,
        stagger: 0.15,
        duration: 1.2
      }, "-=0.5")
      .from('.hero-sub', { y: 20, opacity: 0, duration: 0.8 }, "-=0.8")
      .from('.cta-group', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
      .from('.trust-line', { opacity: 0, duration: 1 }, "-=0.4")
      .from('#hero-mockup', {
        y: 100,
        opacity: 0,
        rotationX: 20,
        duration: 1.5,
        ease: "power3.out"
      }, "-=0.8");

    // Parallax Effect
    document.addEventListener('mousemove', (e) => {
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;

      gsap.to('#hero-mockup', { rotationY: x * 0.5, rotationX: y * 0.5, duration: 1 });
      gsap.to('#hero-glow', { x: x * 2, y: y * 2, duration: 2 });
    });
  }

  // --- Scroll Animations ---
  if (document.querySelector('.problem-grid')) {
    gsap.utils.toArray('.problem-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: '.problem-grid', start: 'top 85%' },
        y: 50, opacity: 0, delay: i * 0.1, duration: 0.8
      });
    });
  }

  if (document.querySelector('.pillars-grid')) {
    gsap.utils.toArray('.pillar-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: '.pillars-grid', start: 'top 80%' },
        y: 50, opacity: 0, rotationX: 10, delay: i * 0.1, duration: 1
      });
    });
  }

  if (document.querySelector('.timeline-container')) {
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: '.timeline-container', start: 'top 75%' },
        opacity: 0, x: i % 2 === 0 ? -30 : 30, duration: 1
      });
    });

    gsap.from('.timeline-line', {
      scrollTrigger: { trigger: '.timeline-container', start: 'top 80%', end: 'bottom 80%', scrub: 1 },
      scaleY: 0, transformOrigin: "top center"
    });
  }

  // --- Pricing Logic ---
  const pricingSwitch = document.getElementById('pricing-switch');
  if (pricingSwitch) {
    const monthlyLabel = document.getElementById('monthly-label');
    const yearlyLabel = document.getElementById('yearly-label');
    const priceNums = document.querySelectorAll('.price-num');
    const basePrices = [19, 49];
    let isYearly = false;

    pricingSwitch.addEventListener('click', () => {
      isYearly = !isYearly;
      pricingSwitch.classList.toggle('active');
      monthlyLabel.classList.toggle('active');
      yearlyLabel.classList.toggle('active');

      priceNums.forEach((span, i) => {
        if (i < basePrices.length) {
          const targetPrice = isYearly ? Math.floor(basePrices[i] * 12 * 0.8 / 12) : basePrices[i];

          gsap.to(span, {
            innerHTML: targetPrice,
            duration: 0.5,
            snap: { innerHTML: 1 }
          });
        }
      });
    });
  }

  // --- Booking Modal Logic ---
  const bookingOverlay = document.getElementById('booking-overlay');
  if (bookingOverlay) {
    const launchBtns = [document.getElementById('launch-demo-btn'), document.getElementById('req-access-btn')];
    const closeBtn = document.getElementById('close-booking');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const serviceOpts = document.querySelectorAll('.service-opt');
    const statusText = document.getElementById('queue-status');
    const loaderBar = document.querySelector('.loader-bar');
    const queueDetails = document.getElementById('queue-details');

    const openModal = (e) => {
      if (e) e.preventDefault();
      bookingOverlay.classList.remove('hidden');
      setTimeout(() => bookingOverlay.classList.add('active'), 10);
      resetModal();
    };

    const closeModal = () => {
      bookingOverlay.classList.remove('active');
      setTimeout(() => bookingOverlay.classList.add('hidden'), 500);
    };

    const resetModal = () => {
      step1.classList.remove('hidden');
      step2.classList.add('hidden');
      gsap.set(loaderBar, { width: '0%' });
      queueDetails.classList.add('hidden');
      statusText.innerText = "Confirming...";
      statusText.style.color = "white";
    };

    launchBtns.forEach(btn => btn?.addEventListener('click', openModal));
    closeBtn?.addEventListener('click', closeModal);

    serviceOpts.forEach(opt => {
      opt.addEventListener('click', () => {
        // Transition to Step 2
        gsap.to(step1, {
          opacity: 0, x: -50, duration: 0.3, onComplete: () => {
            step1.classList.add('hidden');
            step2.classList.remove('hidden');
            gsap.fromTo(step2, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.3 });
            startQueueSimulation();
          }
        });
      });
    });

    function startQueueSimulation() {
      // 1. Confirming
      gsap.to(loaderBar, { width: '30%', duration: 1, ease: "power2.inOut" });

      // 2. In Queue
      setTimeout(() => {
        statusText.innerText = "You're #3 in Queue";
        gsap.to(loaderBar, { width: '70%', duration: 1.5, ease: "power2.inOut" });
        queueDetails.classList.remove('hidden');
        gsap.from(queueDetails, { y: 20, opacity: 0, duration: 0.5 });
      }, 1200);

      // 3. Now Serving
      setTimeout(() => {
        statusText.innerText = "Now Serving";
        statusText.style.color = "var(--accent-cyan)";
        gsap.to(loaderBar, { width: '100%', duration: 0.5, ease: "power2.out" });

        // Pulse effect
        gsap.to(statusText, { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1 });
      }, 3500);
    }
  }

  console.log('Lumina V2.0 Initialized');
});
