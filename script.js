const gangMembers = [
  { number: "01", name: "Sajid", tag: "OG Member" },
  { number: "02", name: "Akash Manu", tag: "OG Member" },
  { number: "03", name: "Mushraf kuttu", tag: "OG Member" },
  { number: "04", name: "Basith", tag: "OG Member" },
  { number: "05", name: "Sufiyan", tag: "OG Member" },
  { number: "06", name: "Mushraf Shalu", tag: "OG Member" },
  { number: "07", name: "Adil kuttimon", tag: "OG Member" },
  { number: "08", name: "Amalnath chikku", tag: "OG Member" },
  { number: "09", name: "Shakkir", tag: "OG Member" },
  { number: "10", name: "Adwaid kannan", tag: "OG Member" },
  { number: "11", name: "Shakeel", tag: "OG Member" },
  { number: "12", name: "FAZIL maanu ", tag: "OG Member" }
];

const rosterGrid = document.getElementById("roster-grid");

gangMembers.forEach(member => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <span class="member-num">#${member.number}</span>
    <h3>${member.name}</h3>
    <p>${member.tag}</p>
  `;
  rosterGrid.appendChild(card);
});
