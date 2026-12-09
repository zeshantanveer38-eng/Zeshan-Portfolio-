

// =========================
// UPDATE COPYRIGHT YEAR
// =========================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking a link

    const links = navLinks.querySelectorAll("a");

    links.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// =========================
// CONSOLE MESSAGE
// =========================

console.log("Welcome to Zeshan Tanveer's Portfolio!");


// SKILLS CATEGORY GALLERIES
const galleryData = {
    posters: { title: "Poster Design", items: [{ src: "images/summer-sale-poster.webp", caption: "Summer Sale Poster" }] },
    flyers: { title: "Flyer Design", items: [{ src: "images/college-admission-flyer.webp", caption: "College Admission Flyer" }] },
    thumbnails: { title: "Thumbnails", items: [{ src: "images/youtube-thumbnail.webp", caption: "YouTube Tutorial Thumbnail" }] },
    logos: { title: "Logo Design", items: [] },
    "video-editing": { title: "Video Editing", items: [] },
    "ai-videos": { title: "AI Videos", items: [] }
};
const galleryPanel = document.getElementById("skill-gallery");
const galleryTitle = document.getElementById("gallery-title");
const galleryGrid = document.getElementById("gallery-grid");
const galleryClose = document.getElementById("gallery-close");
document.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
        const category = galleryData[button.dataset.gallery];
        if (!category || !galleryPanel || !galleryGrid || !galleryTitle) return;
        galleryTitle.textContent = category.title;
        galleryGrid.replaceChildren();
        if (!category.items.length) {
            const message = document.createElement("p");
            message.className = "gallery-empty";
            message.textContent = "No work has been added to this category yet.";
            galleryGrid.appendChild(message);
        } else {
            category.items.forEach((item) => {
                const figure = document.createElement("figure");
                figure.className = "gallery-item";
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.caption;
                const caption = document.createElement("figcaption");
                caption.textContent = item.caption;
                figure.append(img, caption);
                galleryGrid.appendChild(figure);
            });
        }
        galleryPanel.hidden = false;
        galleryPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});
if (galleryClose && galleryPanel) galleryClose.addEventListener("click", () => { galleryPanel.hidden = true; });
