// Digitalsparkk frontend behavior. The contact form sends data to the Express API.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuButton && navMenu) {
    menuButton.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const selector = link.getAttribute("href");
      if (!selector || selector === "#") return;
      const target = document.querySelector(selector);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Original, lightweight CSS UI illustrations for the four service cards.
  const mockupStyles = document.createElement("style");
  mockupStyles.textContent = `
    .service-mockup { position: relative; overflow: hidden; min-height: 178px; margin: 20px 0 23px; padding: 14px; border: 1px solid #29334a; border-radius: 9px; background: radial-gradient(ellipse at 85% 0%, rgba(49,92,255,.19), transparent 55%), #0b101a; color: #eef2ff; font: 500 10px/1.4 'DM Sans', Arial, sans-serif; }
    .mockup-top { display:flex; align-items:center; justify-content:space-between; gap:8px; color:#a0a9c2; font-size:9px; }
    .mockup-brand { display:flex; align-items:center; gap:6px; color:#eef2ff; font-weight:700; }
    .mockup-dot { width:7px; height:7px; border-radius:50%; background:#c6ff3d; box-shadow:0 0 10px #c6ff3d66; }
    .mockup-pill { padding:3px 7px; border:1px solid #33405a; border-radius:99px; color:#c6ff3d; font-size:8px; }
    .mockup-title { margin:13px 0 2px; color:#f5f7ff; font:600 14px/1.15 'Space Grotesk',Arial,sans-serif; letter-spacing:-.4px; }
    .mockup-sub { margin:0; color:#929db6; font-size:8px; }
    .mockup-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:7px; margin-top:12px; }
    .mockup-stat { min-width:0; padding:7px; border:1px solid #252f43; border-radius:6px; background:#111827; }
    .mockup-stat small { display:block; color:#929db6; font-size:7px; }
    .mockup-stat strong { display:block; margin-top:2px; color:#f5f7ff; font:600 12px 'Space Grotesk',Arial,sans-serif; }
    .mockup-stat em { color:#c6ff3d; font-size:7px; font-style:normal; }
    .mockup-chart { display:flex; align-items:end; gap:4px; height:39px; margin-top:10px; padding:5px 7px 0; border-bottom:1px solid #2b3549; }
    .mockup-chart i { flex:1; min-width:3px; border-radius:3px 3px 0 0; background:linear-gradient(0deg,#315cff,#8aa0ff); }
    .mockup-keywords { display:flex; flex-wrap:wrap; gap:5px; margin-top:8px; }
    .mockup-keywords span { padding:3px 6px; border-radius:4px; background:#182134; color:#b9c3d9; font-size:7px; }
    .social-layout { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px; }
    .social-post { min-height:86px; padding:8px; border:1px solid #2b3549; border-radius:7px; background:linear-gradient(145deg,#293b71,#172039 68%); }
    .social-post.alt { background:linear-gradient(145deg,#633a63,#25213c 68%); }
    .social-post b { display:block; margin:10px 0 3px; font:600 10px/1.2 'Space Grotesk',Arial,sans-serif; }
    .social-post small { color:#d5dcf2; font-size:7px; }
    .social-foot { display:flex; justify-content:space-between; margin-top:7px; color:#aab5cd; font-size:7px; }
    .ad-body { display:grid; grid-template-columns:1fr 63px; gap:9px; align-items:center; margin-top:11px; }
    .ad-preview { padding:9px; border:1px solid #29354b; border-radius:7px; background:#111827; }
    .ad-label { color:#c6ff3d; font-size:7px; font-weight:700; letter-spacing:.6px; }
    .ad-preview strong { display:block; margin:5px 0 3px; color:#f1f4ff; font:600 11px/1.2 'Space Grotesk',Arial,sans-serif; }
    .ad-preview p { margin:0; color:#9da8c0; font-size:7px; }
    .ad-cta { display:inline-block; margin-top:7px; padding:4px 7px; border-radius:4px; background:#315cff; color:#fff; font-size:7px; }
    .ad-art { display:grid; place-items:center; aspect-ratio:1; border-radius:7px; background:linear-gradient(145deg,#c6ff3d,#315cff); color:#101625; font:700 22px 'Space Grotesk',Arial,sans-serif; }
    .google-search { margin-top:10px; padding:7px 9px; border:1px solid #29354b; border-radius:99px; background:#111827; color:#aab5cd; font-size:8px; }
    .google-result { margin-top:9px; padding:9px; border:1px solid #29354b; border-radius:7px; background:#111827; }
    .google-result small { color:#aab5cd; font-size:7px; }
    .google-result strong { display:block; margin:3px 0; color:#8da5ff; font:600 10px 'Space Grotesk',Arial,sans-serif; }
    .google-result p { margin:0; color:#aab5cd; font-size:7px; }
    .google-result .mockup-pill { display:inline-block; margin-right:4px; padding:1px 5px; color:#c6ff3d; }
    @media(max-width:700px){ .service-mockup { min-height:168px; } }
  `;
  document.head.append(mockupStyles);

  const serviceMockups = [
    {
      label: "SEO search performance dashboard illustration",
      html: `<div class="mockup-top"><span class="mockup-brand"><i class="mockup-dot"></i> Search insights</span><span class="mockup-pill">SEO OVERVIEW</span></div><div class="mockup-title">Organic visibility</div><p class="mockup-sub">Your search performance at a glance</p><div class="mockup-stats"><div class="mockup-stat"><small>Clicks</small><strong>2.8k</strong><em>↗ 18.4%</em></div><div class="mockup-stat"><small>Impressions</small><strong>42k</strong><em>↗ 12.6%</em></div><div class="mockup-stat"><small>Avg. position</small><strong>6.2</strong><em>↗ improving</em></div></div><div class="mockup-chart" aria-hidden="true"><i style="height:30%"></i><i style="height:42%"></i><i style="height:36%"></i><i style="height:57%"></i><i style="height:51%"></i><i style="height:72%"></i><i style="height:66%"></i><i style="height:92%"></i><i style="height:82%"></i><i style="height:100%"></i></div><div class="mockup-keywords"><span>keyword growth</span><span>technical health</span><span>content wins</span></div>`
    },
    {
      label: "Social media content planner and post mockups",
      html: `<div class="mockup-top"><span class="mockup-brand"><i class="mockup-dot"></i> Social studio</span><span class="mockup-pill">CONTENT PLAN</span></div><div class="mockup-title">Made to be remembered.</div><p class="mockup-sub">A little inspiration for your next scroll.</p><div class="social-layout"><div class="social-post"><span class="mockup-pill">MON · 10:30</span><b>Ideas worth<br>sharing ✳</b><small>Small moments. Big energy.</small></div><div class="social-post alt"><span class="mockup-pill">WED · 14:00</span><b>Your next<br>favourite thing.</b><small>Meet the new collection →</small></div></div><div class="social-foot"><span>♡ 1.2k &nbsp; ◉ 84</span><span>Posts · Stories · Reels</span></div>`
    },
    {
      label: "Meta Ads campaign creative preview mockup",
      html: `<div class="mockup-top"><span class="mockup-brand"><i class="mockup-dot"></i> Campaign creative</span><span class="mockup-pill">META ADS</span></div><div class="ad-body"><div class="ad-preview"><span class="ad-label">SPONSORED · YOUR BRAND</span><strong>A brighter kind<br>of everyday.</strong><p>Thoughtful design, made for the moments that matter.</p><span class="ad-cta">Discover more ↗</span></div><div class="ad-art" aria-hidden="true">DS</div></div><div class="mockup-stats"><div class="mockup-stat"><small>Reach</small><strong>18.4k</strong></div><div class="mockup-stat"><small>Engagement</small><strong>6.8%</strong></div><div class="mockup-stat"><small>Creative</small><strong>01 / 04</strong></div></div>`
    },
    {
      label: "Google Ads search results and campaign preview mockup",
      html: `<div class="mockup-top"><span class="mockup-brand"><i class="mockup-dot"></i> Search campaign</span><span class="mockup-pill">GOOGLE ADS</span></div><div class="google-search">⌕ &nbsp; marketing that moves your business</div><div class="google-result"><small><span class="mockup-pill">Ad</span> yourbrand.com › services</small><strong>Grow with a smarter digital strategy</strong><p>Find the right audience with thoughtful campaigns built around your business goals.</p></div><div class="mockup-stats"><div class="mockup-stat"><small>Clicks</small><strong>1,248</strong></div><div class="mockup-stat"><small>CTR</small><strong>5.4%</strong></div><div class="mockup-stat"><small>Search terms</small><strong>86</strong></div></div>`
    }
  ];

  document.querySelectorAll(".service-card").forEach((card, index) => {
    const title = card.querySelector("h3");
    const mockup = serviceMockups[index];
    if (!title || !mockup) return;
    const visual = document.createElement("div");
    visual.className = `service-mockup service-mockup-${index + 1}`;
    visual.setAttribute("role", "img");
    visual.setAttribute("aria-label", mockup.label);
    visual.innerHTML = mockup.html;
    title.before(visual);
  });

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const status = form.querySelector(".form-status");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      message: String(formData.get("message") || "").trim()
    };

    if (status) status.textContent = "Sending your enquiry…";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.dataset.originalText = submitButton.textContent;
      submitButton.textContent = "Sending…";
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "Could not send your enquiry. Please try again.");
      }

      if (status) status.textContent = result.message || "Thank you! Your enquiry has been received.";
      form.reset();
    } catch (error) {
      if (status) {
        status.textContent = error.message === "Failed to fetch"
          ? "Could not connect to the server. Please make sure the website server is running and try again."
          : error.message;
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Send enquiry ↗";
      }
    }
  });
});
