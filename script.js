const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const usersInput = document.querySelector("#users");
const memberCount = document.querySelector("#memberCount");
const monthlyTotal = document.querySelector("#monthlyTotal");

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

function updateEstimate() {
  const users = Number(usersInput.value);
  memberCount.textContent = `${users} ${users === 1 ? "member" : "members"}`;
  monthlyTotal.textContent = `$${users * 28}/mo`;
}

usersInput.addEventListener("input", updateEstimate);
updateEstimate();
