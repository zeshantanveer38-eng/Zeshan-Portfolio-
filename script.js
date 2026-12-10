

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


/* =========================================
   PROFESSIONAL INTERACTIONS & ACCESSIBILITY
========================================= */
(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll progress, compact header and back-to-top control.
    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);

    const backToTop = document.createElement("button");
    backToTop.className = "back-to-top";
    backToTop.type = "button";
    backToTop.innerHTML = "&#8593;";
    backToTop.setAttribute("aria-label", "Back to top");
    document.body.appendChild(backToTop);
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });

    const header = document.querySelector("header");
    let scrollTicking = false;
    const updateScrollUI = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
        progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, amount)) + ")";
        backToTop.classList.toggle("is-visible", window.scrollY > 420);
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
        scrollTicking = false;
    };
    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollUI);
            scrollTicking = true;
        }
    }, { passive: true });
    updateScrollUI();

    // Reveal sections and cards as they enter the viewport.
    if (!reduceMotion && "IntersectionObserver" in window) {
        document.body.classList.add("reveal-ready");
        const revealTargets = document.querySelectorAll(
            ".section-title, .section-description, .about-content, .hero-content, .hero-image, .skills-container, .projects-container, .contact-container, footer"
        );
        revealTargets.forEach((element) => {
            element.classList.add("reveal");
            if (element.matches(".skills-container, .projects-container, .contact-container")) {
                element.classList.add("reveal-stagger");
            }
        });
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
        revealTargets.forEach((element) => revealObserver.observe(element));
    }

    // Highlight the navigation link for the section currently in view.
    const sections = document.querySelectorAll("main section[id]");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll(".nav-links a").forEach((link) => {
                const active = link.getAttribute("href") === "#" + entry.target.id;
                link.classList.toggle("active", active);
                if (active) link.setAttribute("aria-current", "location");
                else link.removeAttribute("aria-current");
            });
        });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));

    // Accessible image lightbox for gallery work.
    const lightbox = document.createElement("div");
    lightbox.className = "image-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image preview");
    lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image preview">&times;</button><img alt="">';
    document.body.appendChild(lightbox);
    const lightboxImage = lightbox.querySelector("img");
    const lightboxClose = lightbox.querySelector(".lightbox-close");
    let previousFocus = null;

    const closeLightbox = () => {
        lightbox.classList.remove("is-open");
        document.body.classList.remove("lightbox-open");
        if (previousFocus) previousFocus.focus();
    };
    document.getElementById("gallery-grid")?.addEventListener("click", (event) => {
        const image = event.target.closest("img");
        if (!image) return;
        previousFocus = image;
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt || "Portfolio work preview";
        lightbox.classList.add("is-open");
        document.body.classList.add("lightbox-open");
        lightboxClose.focus();
    });
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
    });

    // Make the gallery close control return focus to its category button.
    const galleryPanel = document.getElementById("skill-gallery");
    const galleryCloseButton = document.getElementById("gallery-close");
    let lastGalleryTrigger = null;
    document.querySelectorAll("[data-gallery]").forEach((button) => {
        button.addEventListener("click", () => { lastGalleryTrigger = button; });
    });
    if (galleryCloseButton && galleryPanel) {
        galleryCloseButton.addEventListener("click", () => {
            if (lastGalleryTrigger) lastGalleryTrigger.focus();
        });
    }
})();
