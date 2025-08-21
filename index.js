// Sample Data
const data = [
  { day: "mon", amount: 17.45 },
  { day: "tue", amount: 34.91 },
  { day: "wed", amount: 52.36 },
  { day: "thu", amount: 31.07 },
  { day: "fri", amount: 23.39 },
  { day: "sat", amount: 43.28 },
  { day: "sun", amount: 25.48 }
];

// Update Balance and Total
document.getElementById("balance").textContent = "$921.48";
document.getElementById("total").textContent = "$478.33";
document.getElementById("percent").textContent = "+2.4%";

// Render Bar Chart
const barChart = document.getElementById("barChart");

data.forEach(entry => {
  const barContainer = document.createElement("div");
  barContainer.style.display = "flex";
  barContainer.style.flexDirection = "column";
  barContainer.style.alignItems = "center";

  const bar = document.createElement("div");
  bar.classList.add("bar");
  if (entry.day === "wed") bar.classList.add("wed");
  bar.style.height = `${entry.amount * 2}px`;

  const label = document.createElement("div");
  label.classList.add("bar-label");
  label.textContent = entry.day;

  barContainer.appendChild(bar);
  barContainer.appendChild(label);
  barChart.appendChild(barContainer);
});
