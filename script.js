// ================= SECTION SCROLL ANIMATION =================

const sections = document.querySelectorAll(".section");

function revealSections() {
    sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 150) {
            section.classList.add("show");
        }
    });
}


// ================= PAGE LOAD =================

window.addEventListener("load", revealSections);


// ================= SCROLL =================

window.addEventListener("scroll", revealSections);