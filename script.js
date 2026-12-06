
// ================= SCROLL REVEAL ANIMATION =================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Stop observing after the section becomes visible
                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.1
    }
);


// Observe all portfolio sections

sections.forEach((section) => {
    observer.observe(section);
});
