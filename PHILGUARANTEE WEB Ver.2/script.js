/* DATE AND TIME */
function updateTime() {
  const now = new Date();

  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };

  const date = now.toLocaleDateString('en-US', options);
  const time = now.toLocaleTimeString();

  document.getElementById("time").innerHTML =
    `PHILIPPINE STANDARD TIME<br>${date} ${time}`;
    console.log(text);
}

setInterval(updateTime, 1000);
updateTime();


/* DROP DOWN */
document.querySelectorAll(".dropdown").forEach(item => {
  item.addEventListener("click", () => {
    alert(item.innerText + " clicked");
  });
});



/*---------------------------------------------------*/
/* EVENT POSTING */
const images = [
  "assets/event1.png",
  "assets/event2.png",
  "assets/event3.png",
  "assets/event4.png"
];

let current = 0;
const slideImage = document.getElementById("slideImage");
const prevBtn = document.querySelector(".slider .prev");
const nextBtn = document.querySelector(".slider .next");

// FUNCTION TO SHOW SLIDE
function showSlide(index) {
  slideImage.src = images[index];
}

// NEXT / PREV BUTTONS
nextBtn.addEventListener("click", () => {
  current = (current + 1) % images.length;
  showSlide(current);
});

prevBtn.addEventListener("click", () => {
  current = (current - 1 + images.length) % images.length;
  showSlide(current);
});

// AUTO SLIDESHOW
setInterval(() => {
  current = (current + 1) % images.length;
  showSlide(current);
}, 4000);

// INIT
showSlide(current);


/*--------------------PERFORMANCE HIGHLIGHTS---------------------------*/
/* VISITOR COUNT */
function updateVisitorCount() {
  let count = localStorage.getItem("visitorCount");

  if (!count) {
    count = 0;
  }

  count++;
  localStorage.setItem("visitorCount", count);

  document.getElementById("visitorCount").textContent = count.toLocaleString();
}

updateVisitorCount();



/*-----------------------NEWS AND ANNOUNCEMENTS----------------------------*/
document.addEventListener("DOMContentLoaded", function () {

  const cards = document.querySelectorAll(".news-card");

  cards.forEach(card => {
    const dateStr = card.getAttribute("data-date");
    const badge = card.querySelector(".date-badge");

    if (!dateStr || !badge) return;

    const date = new Date(dateStr);

    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();

    badge.innerHTML = `
      <div>${month}</div>
      <div>${day}</div>
    `;
  });

});

