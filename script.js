const card = document.getElementById("card");

card.addEventListener("click", (e) => {
  const ripple = document.createElement("span");
  ripple.classList.add("ripple");

  const rect = card.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = x + "px";
  ripple.style.top = y + "px";

  card.appendChild(ripple);

  setTimeout(() => ripple.remove(), 600);
});
