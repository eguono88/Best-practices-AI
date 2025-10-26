function Title(text) {
  const h = document.createElement("h2");
  h.className = "title";
  h.textContent = text;
  return h;
}

function Price(text) {
  const p = document.createElement("p");
  p.className = "price";
  p.textContent = text;
  return p;
}

function Features(items) {
  const ul = document.createElement("ul");
  ul.className = "features";
  items.forEach((it) => {
    const li = document.createElement("li");
    li.textContent = it;
    ul.appendChild(li);
  });
  return ul;
}

function Card({ title, subtitle, price, features, ctaText = "Start Trial" }) {
  const card = document.createElement("section");
  card.className = "card";
  card.setAttribute("aria-label", title + " plan");

  // Header
  const header = document.createElement("div");
  header.className = "card-header";

  const titleEl = Title(title);
  header.appendChild(titleEl);

  if (subtitle) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = subtitle;
    header.appendChild(badge);
  }

  card.appendChild(header);

  if (price) card.appendChild(Price(price));
  if (features && features.length) card.appendChild(Features(features));

  const btn = document.createElement("button");
  btn.className = "btn";
  btn.type = "button";
  btn.textContent = ctaText;
  card.appendChild(btn);

  return card;
}

// Render cards into grid
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("pricing-grid");

  const plans = [
    {
      title: "Basic Plan",
      subtitle: "", // optional badge text
      price: "$9.99 / month",
      features: ["1 GB Storage", "Basic Support", "All Core Features"],
      ctaText: "Start Trial",
    },
    {
      title: "Pro Plan",
      subtitle: "Popular",
      price: "$29.99 / month",
      features: [
        "100 GB Storage",
        "Priority Support",
        "All Core Features",
        "Team Access",
      ],
      ctaText: "Choose Pro",
    },
    {
      title: "Enterprise",
      subtitle: "Custom",
      price: "Contact us",
      features: [
        "Unlimited Storage",
        "Dedicated Support",
        "All Core Features",
        "Custom SLAs",
      ],
      ctaText: "Contact Sales",
    },
  ];

  plans.forEach((p) => grid.appendChild(Card(p)));
});
