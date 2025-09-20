// ===== Generate Video Cards from JSON =====
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("videoGrid")) {
    fetch("videos.json")
      .then((response) => response.json())
      .then((videos) => {
        const grid = document.getElementById("videoGrid");

        videos.forEach((video) => {
          const card = document.createElement("div");
          card.className = "video-card";
          card.innerHTML = `
            <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg" alt="${video.title}">
            <h3>${video.title}</h3>
            <p>${video.short}</p>
          `;
          card.onclick = () => {
            localStorage.setItem("selectedVideo", JSON.stringify(video));
            window.location.href = "video.html";
          };
          grid.appendChild(card);
        });
      })
      .catch((error) => console.error("Error loading videos.json:", error));
  }
});

// ===== On video.html page, load selected video details =====
window.onload = function () {
  if (window.location.pathname.includes("video.html")) {
    let videoData = localStorage.getItem("selectedVideo");
    if (!videoData) return;
    videoData = JSON.parse(videoData);

    // Load YouTube video
    document.getElementById("videoFrame").src =
      "https://www.youtube.com/embed/" + videoData.id;

    // Description
    document.getElementById("videoDescription").innerText = videoData.description;

    // Load announcements
const annList = document.getElementById("videoAnnouncements");
if (videoData.announcements && annList) {
  videoData.announcements.forEach(a => {
    let li = document.createElement("li");
    li.className = `announcement-${a.type || "info"}`; // default = info
    li.innerText = a.text;
    annList.appendChild(li);
  });
}

    // Quiz button
    document.getElementById("quizBtn").onclick = function () {
      window.location.href = videoData.quiz;
    };

    // Resources
    const resourceList = document.getElementById("videoResources");
    resourceList.innerHTML = "";
    videoData.resources.forEach((res) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${res.link}" target="_blank">${res.name}</a>`;
      resourceList.appendChild(li);
    });

    // Set page title
    document.title = "LMS - " + videoData.title;
  }
};

// ===== Announcements Carousel =====
let currentAnnouncement = 0;
let announcements = [];

// Load announcements
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("announcementContainer")) {
    fetch("announcements.json")
      .then((res) => res.json())
      .then((data) => {
        announcements = data;
        const container = document.getElementById("announcementContainer");

        // Build carousel items
        announcements.forEach((a) => {
          const div = document.createElement("div");
          div.className = "carousel-item";

          // If announcement has link
          if (a.link) {
            const link = document.createElement("a");
            link.href = a.link;
            link.innerText = a.text;
            link.target = "_blank"; // open in new tab
            link.style.textDecoration = "none";
            link.style.color = "#4f46e5";
            div.appendChild(link);
          } else {
            div.innerText = a.text;
          }

          container.appendChild(div);
        });

        showAnnouncement(currentAnnouncement);
        setInterval(nextAnnouncement, 5000); // Auto slide every 5s
      });
  }
});

// Show announcement
function showAnnouncement(index) {
  const container = document.getElementById("announcementContainer");
  if (!container) return;
  const offset = -index * 100;
  container.style.transform = `translateX(${offset}%)`;
}

// Next / Prev buttons
function nextAnnouncement() {
  currentAnnouncement = (currentAnnouncement + 1) % announcements.length;
  showAnnouncement(currentAnnouncement);
}
function prevAnnouncement() {
  currentAnnouncement =
    (currentAnnouncement - 1 + announcements.length) % announcements.length;
  showAnnouncement(currentAnnouncement);
}
 
