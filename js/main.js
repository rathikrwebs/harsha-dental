/* ============================================================================
   HARSHA DENTAL - HBR LAYOUT
   Interactive Engine: Filters, Smile Goal Recommender, Treatment Modal,
   Booking Studio + WhatsApp Handoff, Copy Address, Live IST Status & FAQ.
   ============================================================================ */

const CLINIC = {
  name: "Harsha Dental - HBR Layout",
  phoneDisplay: "098646 96558",
  phoneIntl: "919864696558",
  address: "Harsha Dental, 5C, Ground Floor, 9th Main Road, Maruthy Layout, HBR Layout 4th Block Cross, Hennur Gardens, Bengaluru, Karnataka 560043",
  plusCode: "2JMM+4F Bengaluru, Karnataka",
  mapsUrl: "https://maps.app.goo.gl/hKVvLd1ac7ZLasy37",
  closingHourIST: 22 // Closes 10:00 PM
};

const TREATMENT_DATA = {
  rct: {
    tag: "Restorative",
    title: "Painless Root Canal (RCT)",
    desc: "Gentle, modern endodontic therapy designed to eliminate toothache and save your natural tooth comfortably with local anesthesia and precision rotary tools.",
    points: [
      "Comfort-first anesthesia & gentle care",
      "Removes deep infection while preserving natural tooth",
      "Seamless crown planning for long-term strength"
    ],
    duration: "45–60 mins · Call to book"
  },
  implants: {
    tag: "Surgical",
    title: "Dental Implants",
    desc: "Fixed, natural-looking tooth replacements anchored securely for confident chewing, clear speech, and lasting jawbone support.",
    points: [
      "Biocompatible titanium implant foundation",
      "Matched to surrounding tooth shade & contour",
      "Led by Dr. R. Harsha Vardhan (Implantologist)"
    ],
    duration: "Consultation & CBCT plan"
  },
  wisdom: {
    tag: "Surgical",
    title: "Wisdom Tooth Extractions",
    desc: "Safe, calm removal of impacted or painful wisdom teeth with gentle technique and clear post-procedure recovery guidance.",
    points: [
      "Thorough diagnostic evaluation beforehand",
      "Minimal discomfort & attentive aftercare",
      "Evening slots available up to 10:00 PM"
    ],
    duration: "30–60 mins"
  },
  veneers: {
    tag: "Cosmetic",
    title: "Smile Makeovers & Veneers",
    desc: "Artistically sculpted porcelain veneers and composite bonding tailored to brighten, balance, and refine your natural smile proportions.",
    points: [
      "Custom shade & facial harmony design",
      "Addresses chips, gaps, wear & discoloration",
      "Conservative enamel-preserving preparation"
    ],
    duration: "Custom smile plan"
  },
  aligners: {
    tag: "Orthodontics",
    title: "Braces & Clear Aligners",
    desc: "Discreet clear aligners and reliable braces to straighten crowded teeth, close gaps, and optimize bite comfort for teens and adults.",
    points: [
      "Invisible removable clear aligner options",
      "Traditional & aesthetic bracket systems",
      "Regular gentle progress check-ins"
    ],
    duration: "Initial scan & consult"
  },
  crowns: {
    tag: "Restorative",
    title: "Crowns & Bridges",
    desc: "Precision-crafted ceramic and zirconia crowns and fixed bridges to restore fractured, worn, or missing teeth seamlessly.",
    points: [
      "Natural translucency & strong bite durability",
      "Ideal protection following Root Canal Treatment",
      "Custom-fitted margins for gum comfort"
    ],
    duration: "2 brief visits"
  },
  gums: {
    tag: "Preventive",
    title: "Gum Care, Scaling & Polishing",
    desc: "Gentle ultrasonic cleaning, tartar removal, and gum therapy to keep your breath fresh, gums calm, and smile naturally luminous.",
    points: [
      "Removes plaque, stubborn tartar & surface stains",
      "Addresses bleeding gums & sensitivity",
      "Recommended every 6 months for oral wellness"
    ],
    duration: "30–40 mins"
  },
  general: {
    tag: "Preventive",
    title: "General & Oral Medicine Consult",
    desc: "Comprehensive oral checkups, digital diagnostics, cavity fillings, and specialist oral medicine evaluation in a calm, inclusive space.",
    points: [
      "Led by MDS Oral Medicine & Radiology specialist",
      "Preventive cavity care & sensitivity relief",
      "Wheelchair accessible · LGBTQ+ friendly clinic"
    ],
    duration: "20–30 mins"
  }
};

const GOAL_RECOMMENDATIONS = {
  pain: {
    kicker: "Priority Relief Pathway",
    title: "Painless Root Canal & Urgent Diagnosis",
    desc: "Sudden toothache, sensitivity to hot/cold, or swelling deserves prompt, gentle attention. Book an evening slot (open till 10:00 PM) for focused pain relief.",
    chips: ["Same-day Priority", "Comfort Anesthesia", "Open till 10 PM"],
    serviceValue: "Painless Root Canal (RCT)"
  },
  smile: {
    kicker: "Aesthetic Artistry Pathway",
    title: "Cosmetic Smile Makeover & Veneers",
    desc: "Refine tooth shape, brightness, and harmony with custom veneers, composite bonding, or professional polishing tailored to your face.",
    chips: ["Bespoke Shade Match", "Natural Finish", "Smile Consultation"],
    serviceValue: "Smile Makeovers & Veneers"
  },
  missing: {
    kicker: "Restorative Strength Pathway",
    title: "Dental Implants or Fixed Bridges",
    desc: "Restore a full, confident bite and natural aesthetics with fixed dental implants or precision ceramic bridges crafted for long-term comfort.",
    chips: ["Implant Specialist", "Fixed & Natural", "Full Evaluation"],
    serviceValue: "Dental Implants"
  },
  straight: {
    kicker: "Alignment Pathway",
    title: "Clear Aligners & Braces",
    desc: "Straighten crooked or spaced teeth gently at your own pace with discreet clear aligners or modern orthodontic brackets.",
    chips: ["Discreet Aligners", "Teen & Adult Care", "Bite Correction"],
    serviceValue: "Braces & Clear Aligners"
  },
  checkup: {
    kicker: "Preventive Wellness Pathway",
    title: "Comprehensive Checkup & Scaling",
    desc: "Refresh your smile with gentle ultrasonic scaling, polishing, gum assessment, and a personalized preventive care roadmap.",
    chips: ["30–40 Min Visit", "Gentle Cleaning", "Family Friendly"],
    serviceValue: "Gum Care, Scaling & Polishing"
  }
};

/* Utility: Toast Message */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* 1. Dynamic IST Open/Closed Status Indicator */
function updateLiveStatus() {
  const statusNodes = document.querySelectorAll("[data-live-status]");
  const dotNodes = document.querySelectorAll("[data-status-dot]");
  try {
    const now = new Date();
    const istHour = Number(
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        hour12: false
      }).format(now)
    );
    const isOpen = istHour >= 9 && istHour < CLINIC.closingHourIST;
    statusNodes.forEach((el) => {
      el.textContent = isOpen
        ? "Open now · Closes 10:00 PM"
        : "Closes 10:00 PM · Call to confirm slot";
    });
    dotNodes.forEach((dot) => {
      dot.classList.toggle("closed", !isOpen);
    });
  } catch {
    statusNodes.forEach((el) => (el.textContent = "Open · Closes 10:00 PM"));
  }
}

/* 2. Sticky Header Scroll Effect (Passive + rAF throttled for 60fps) */
const header = document.getElementById("siteHeader");
if (header) {
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle("scrolled", window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}

/* 3. Mobile Menu Drawer */
const mobileDrawer = document.getElementById("mobileDrawer");
const openMenuBtn = document.getElementById("openMenuBtn");
const closeMenuBtn = document.getElementById("closeMenuBtn");

if (openMenuBtn && mobileDrawer) {
  openMenuBtn.addEventListener("click", () => mobileDrawer.classList.add("open"));
}
if (closeMenuBtn && mobileDrawer) {
  closeMenuBtn.addEventListener("click", () => mobileDrawer.classList.remove("open"));
}
document.querySelectorAll(".mobile-drawer a").forEach((link) => {
  link.addEventListener("click", () => mobileDrawer.classList.remove("open"));
});

/* 4. Treatment Category Filter */
const filterBtns = document.querySelectorAll(".filter-btn");
const treatmentCards = document.querySelectorAll(".treatment-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;
    treatmentCards.forEach((card) => {
      const match = cat === "all" || card.dataset.category === cat;
      card.classList.toggle("hidden", !match);
    });
  });
});

/* 5. Treatment Detail Modal */
const modal = document.getElementById("treatmentModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalBookBtn = document.getElementById("modalBookBtn");
let currentModalService = "";

document.querySelectorAll("[data-open-treatment]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.openTreatment;
    const item = TREATMENT_DATA[key];
    if (!item || !modal) return;
    currentModalService = item.title;
    document.getElementById("modalTag").textContent = item.tag;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDesc").textContent = item.desc;
    document.getElementById("modalDuration").textContent = "Typical visit: " + item.duration;
    const list = document.getElementById("modalHighlights");
    list.innerHTML = item.points.map((p) => `<li>${p}</li>`).join("");
    modal.classList.add("open");
  });
});

function closeModal() {
  if (modal) modal.classList.remove("open");
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

if (modalBookBtn) {
  modalBookBtn.addEventListener("click", () => {
    closeModal();
    preselectServiceAndScroll(currentModalService);
  });
}

/* Pre-fill Booking Service Helper */
function preselectServiceAndScroll(serviceName) {
  const select = document.getElementById("bookingService");
  if (select && serviceName) {
    for (const opt of select.options) {
      if (opt.value === serviceName || opt.textContent.includes(serviceName)) {
        select.value = opt.value;
        break;
      }
    }
  }
  const bookSection = document.getElementById("book");
  if (bookSection) bookSection.scrollIntoView({ behavior: "smooth" });
  showToast(`Selected: ${serviceName}`);
}

document.querySelectorAll("[data-book-service]").forEach((btn) => {
  btn.addEventListener("click", () => preselectServiceAndScroll(btn.dataset.bookService));
});

/* 6. Interactive Smile Goal Recommender */
const goalPills = document.querySelectorAll(".goal-pill");
const quizBookBtn = document.getElementById("quizBookBtn");
let selectedGoalService = GOAL_RECOMMENDATIONS.pain.serviceValue;

goalPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    goalPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    const rec = GOAL_RECOMMENDATIONS[pill.dataset.goal];
    if (!rec) return;
    selectedGoalService = rec.serviceValue;
    document.getElementById("quizKicker").textContent = rec.kicker;
    document.getElementById("quizTitle").textContent = rec.title;
    document.getElementById("quizDesc").textContent = rec.desc;
    document.getElementById("quizMeta").innerHTML = rec.chips
      .map((c) => `<span class="quiz-chip">${c}</span>`)
      .join("");
  });
});

if (quizBookBtn) {
  quizBookBtn.addEventListener("click", () => preselectServiceAndScroll(selectedGoalService));
}

/* 7. Time Slot Pills & Booking Form Submission */
const slotPills = document.querySelectorAll(".slot-pill");
let selectedSlot = "6:30 PM – Evening";

slotPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    slotPills.forEach((p) => p.classList.remove("selected"));
    pill.classList.add("selected");
    selectedSlot = pill.dataset.slot;
  });
});

const dateInput = document.getElementById("bookingDate");
if (dateInput) {
  const today = new Date();
  dateInput.value = today.toISOString().split("T")[0];
  dateInput.min = today.toISOString().split("T")[0];
}

const bookingForm = document.getElementById("bookingForm");
const bookingConfirm = document.getElementById("bookingConfirm");

if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();
    const service = document.getElementById("bookingService").value;
    const date = document.getElementById("bookingDate").value;
    const visitType = document.getElementById("visitType").value;
    const notes = document.getElementById("bookingNotes").value.trim();

    if (!name || !phone) {
      showToast("Please enter your name and phone number.");
      return;
    }

    const message = [
      `Hello Harsha Dental - HBR Layout!`,
      `I would like to book an appointment.`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Treatment: ${service}`,
      `• Visit Type: ${visitType}`,
      `• Preferred Date: ${date}`,
      `• Preferred Slot: ${selectedSlot}`,
      notes ? `• Notes: ${notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${CLINIC.phoneIntl}?text=${encodeURIComponent(message)}`;
    document.getElementById("confirmSummary").innerHTML =
      `<strong>Ready to confirm, ${name}!</strong><br>` +
      `${service} · ${date} · <em>${selectedSlot}</em><br>` +
      `<span style="opacity:.85">Click below to send this directly to the clinic on WhatsApp or call ${CLINIC.phoneDisplay}.</span>`;
    document.getElementById("confirmWaLink").href = waUrl;
    bookingConfirm.classList.add("show");
    showToast("Appointment request prepared!");
  });
}

/* 8. Copy Address Button */
document.querySelectorAll("[data-copy-address]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(`${CLINIC.address} (${CLINIC.plusCode})`);
      showToast("Clinic address copied to clipboard!");
    } catch {
      showToast("Address: 5C, 9th Main Rd, HBR Layout 4th Block, Bengaluru 560043");
    }
  });
});

/* 9. FAQ Accordion */
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});

/* 10. Scroll Reveal Observer (fast & fail-safe) */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
  // Safety net so no element ever stays hidden on ultra-tall screens
  setTimeout(() => {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) el.classList.add("visible");
    });
  }, 600);
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

/* 10b. Escape Key Support for Modal & Mobile Drawer */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    if (mobileDrawer) mobileDrawer.classList.remove("open");
  }
});

/* 11. Back to Top */
const topBtn = document.getElementById("scrollTopBtn");
if (topBtn) {
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

updateLiveStatus();
