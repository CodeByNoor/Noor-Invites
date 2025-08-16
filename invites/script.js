  const links = document.querySelectorAll('.main-list a');

    // Har link pe click event lagao
    links.forEach(link => {
        link.addEventListener('click', function() {
            // Pehle sab se active class hata do
            links.forEach(l => l.classList.remove('active'));

            // Jis pe click hua us pe active class lagao
            this.classList.add('active');
        });
    });



// Guests click listener
document.querySelectorAll(".guest-family a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault(); // default navigation roko

        const parent = this.closest(".guest-family");
        const imgSrc = parent.querySelector("img").getAttribute("src");
        const name = this.childNodes[0].textContent.trim();

        // Save data in localStorage
        localStorage.setItem("guestImg", imgSrc);
        localStorage.setItem("guestName", name);

        // Navigate manually after saving
        window.location.href = this.getAttribute("href");
    });
});

// Guest detail page load
window.addEventListener("DOMContentLoaded", () => {
    if (document.body.classList.contains("guestname-body")) {
        const img = localStorage.getItem("guestImg");
        const name = localStorage.getItem("guestName");

        if (img && name) {
            document.getElementById("guest-img").src = img;
            document.getElementById("guest-name").textContent = name;
            document.getElementById("guest-desc").textContent =
                `${name} invited you and your family to the wedding ceremony of their beloved daughter.`;
        }
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const joinBtn = document.querySelector(".join-btn");
    const backArrow = document.querySelector(".back-btn a");

    joinBtn.addEventListener("click", function () {
        backArrow.classList.add("highlight");

        // 2 sec baad highlight hatane ke liye (optional)
        setTimeout(() => {
            backArrow.classList.remove("highlight");
        }, 1000);
    });
});













// Venue list click listener
document.querySelectorAll(".guest-family a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const parent = this.closest(".guest-family");
        const imgSrc = parent.querySelector("img").getAttribute("src");
        const name = this.childNodes[0].textContent.trim();

        // Default event data
        const eventDetails = {
            img: imgSrc,
            name: name,
            month: "October",
            day: "Friday",
            date: "22",
            time: "At 8:pm",
            year: "2025",
            location: "Carol Ghati Interchange, Bhogiwal Road, Ring Road, Lahore"
        };

        // Agar Mehndi hai
        if (name.toLowerCase().includes("mehndi")) {
            eventDetails.date = "21";
            eventDetails.day = "Thursday";
            eventDetails.time = "At 7:00pm";
        }

        // Agar Baraat hai
        if (name.toLowerCase().includes("baraat")) {
            eventDetails.date = "22";
            eventDetails.day = "Friday";
            eventDetails.time = "At 8:00pm";
        }

        // Save to localStorage
        localStorage.setItem("venueData", JSON.stringify(eventDetails));

        // Redirect
        window.location.href = this.getAttribute("href");
    });
});

// Venue detail page load
window.addEventListener("DOMContentLoaded", () => {
    if (document.body.classList.contains("venue-body")) {
        const venueData = JSON.parse(localStorage.getItem("venueData"));
        if (venueData) {
            document.getElementById("hall-imgs").src = venueData.img;
            document.getElementById("hall-names").textContent = venueData.name;
            document.getElementById("event-month").textContent = venueData.month;
            document.getElementById("event-day").textContent = venueData.day;
            document.getElementById("event-date").textContent = venueData.date;
            document.getElementById("event-time").textContent = venueData.time;
            document.getElementById("event-year").textContent = venueData.year;
            document.getElementById("event-location").textContent = venueData.location;
        }
    }
});
