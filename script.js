// Example locations data. For a real campus, update coordinates and add more locations!
const locations = [
  {
    name: "Library",
    description: "Main university library. Study rooms and book borrowing available.",
    opening: "8 AM - 8 PM",
    x: 55, y: 40 // percent coordinates relative to map image
  },
  {
    name: "Canteen",
    description: "Student canteen serving snacks and meals.",
    opening: "7 AM - 9 PM",
    x: 70, y: 60
  },
  {
    name: "Admin Office",
    description: "For all administrative work and student queries.",
    opening: "10 AM - 5 PM",
    x: 30, y: 28
  },
  {
    name: "Hostel Block A",
    description: "Boys' Hostel, Block A.",
    opening: "24 Hours",
    x: 15, y: 70
  },
  {
    name: "Lab Complex",
    description: "Biology and Chemistry labs.",
    opening: "9 AM - 6 PM",
    x: 60, y: 20
  }
];

const markersDiv = document.getElementById("markers");
const infoBox = document.getElementById("infoBox");
const searchInput = document.getElementById("search");
const campusMap = document.getElementById("campusMap");

function renderMarkers(filtered = null) {
  markersDiv.innerHTML = "";
  const toShow = filtered || locations;
  toShow.forEach(loc => {
    const marker = document.createElement("div");
    marker.className = "marker";
    marker.title = loc.name;
    // Position marker according to percent coordinates
    marker.style.left = loc.x + "%";
    marker.style.top = loc.y + "%";
    marker.addEventListener("click", e => {
      e.stopPropagation();
      showInfo(loc);
    });
    markersDiv.appendChild(marker);
  });
}

// Info box
function showInfo(loc) {
  infoBox.innerHTML = `
    <button class="close-btn" onclick="hideInfo()">&times;</button>
    <h2>${loc.name}</h2>
    <p>${loc.description}</p>
    <small><b>Opening Hours:</b> ${loc.opening}</small>
  `;
  infoBox.classList.remove("hidden");
}
window.hideInfo = function() {
  infoBox.classList.add("hidden");
};

// Hide info box on map click
campusMap.onclick = () => hideInfo();

// Search functionality
searchInput.addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  const filtered = locations.filter(
    l => l.name.toLowerCase().includes(q) || l.description.toLowerCase().includes(q)
  );
  renderMarkers(filtered);
  hideInfo();
});

// Render all markers initially
renderMarkers();