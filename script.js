const seatGrid = document.getElementById("seatGrid");
for (let i = 0; i < 24; i++) {
  const seat = document.createElement("span");
  seat.className = "seat";
  seat.style.animationDelay = `${(i % 6) * 0.12}s`;
  seatGrid.appendChild(seat);
}

// Technology filters
const filterButtons = document.querySelectorAll(".filter-chip");
const techCards = document.querySelectorAll(".tech-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    techCards.forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// Technology detail dialog
const modal = document.getElementById("techModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll(".learn-more").forEach(button => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalText.textContent = button.dataset.detail;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    modal.querySelector(".modal-close").focus();
  });
});
modal.querySelectorAll("[data-close]").forEach(element => element.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

// Clickable architecture stages
const stageContent = {
  interface: {
    kicker: "STAGE 01 / USER INTERFACE",
    title: "A clear workspace for the administrator.",
    text: "The administrator works with the application through browser pages, forms and visual classroom layouts.",
    tags: ["Roster forms", "Room editor", "Responsive UI"]
  },
  engine: {
    kicker: "STAGE 02 / APPLICATION LOGIC",
    title: "Rules guide the seating process.",
    text: "JavaScript processes roster information, applies configured seating rules, allocates available seats and calculates penalty scores for rule violations.",
    tags: ["Validation", "Seat allocation", "Penalty scoring"]
  },
  storage: {
    kicker: "STAGE 03 / LOCAL DATA",
    title: "Information stays in the browser or files.",
    text: "IndexedDB stores structured data locally. CSV supports roster exchange, while JSON represents room layouts, rules and backup data.",
    tags: ["IndexedDB", "CSV import/export", "JSON configuration"]
  },
  output: {
    kicker: "STAGE 04 / RESULTS",
    title: "Useful seating information is ready to use.",
    text: "The application presents room-wise seating charts, supports roll-number lookup and allows administrators to print or export results.",
    tags: ["Seating charts", "Roll lookup", "Print / export"]
  }
};
const flowNodes = document.querySelectorAll(".flow-node");
flowNodes.forEach(node => {
  node.addEventListener("click", () => {
    flowNodes.forEach(item => item.classList.remove("selected"));
    node.classList.add("selected");
    const data = stageContent[node.dataset.stage];
    document.getElementById("detailKicker").textContent = data.kicker;
    document.getElementById("detailTitle").textContent = data.title;
    document.getElementById("detailText").textContent = data.text;
    const tags = document.getElementById("detailTags");
    tags.replaceChildren(...data.tags.map(label => {
      const span = document.createElement("span");
      span.textContent = label;
      return span;
    }));
  });
});
