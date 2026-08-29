/* =========================================
   PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");

const homeBtn =
    document.getElementById("homeBtn");

const footerHome =
    document.getElementById("footerHome");

const backTop =
    document.getElementById("backTop");

const navItems =
    document.querySelectorAll(".nav-link");

const revealElements =
    document.querySelectorAll(".reveal");

const projectImages =
    document.querySelectorAll(".project-image");


/* PROJECT IMAGE MODAL */

const imageModal =
    document.getElementById("imageModal");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalClose =
    document.getElementById("modalClose");


const currentYear =
    document.getElementById("currentYear");


/* =========================================
   MOBILE MENU
========================================= */

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {

        menuBtn.textContent = "×";

    } else {

        menuBtn.textContent = "☰";

    }

});


/* CLOSE MOBILE MENU AFTER CLICK */

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.textContent = "☰";

    });

});


/* =========================================
   HOME BUTTON
========================================= */

function goHome() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

homeBtn.addEventListener(
    "click",
    goHome
);

footerHome.addEventListener(
    "click",
    goHome
);


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const sectionObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId =
                        entry.target.getAttribute("id");


                    navItems.forEach(item => {

                        item.classList.remove(
                            "active"
                        );


                        if (
                            item.getAttribute(
                                "href"
                            ) ===
                            `#${currentId}`
                        ) {

                            item.classList.add(
                                "active"
                            );

                        }

                    });

                }

            });

        },

        {
            rootMargin:
                "-35% 0px -55% 0px"
        }

    );


sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   PROJECT IMAGE PREVIEW
========================================= */

projectImages.forEach(project => {

    project.addEventListener(
        "click",
        () => {

            const image =
                project.getAttribute(
                    "data-image"
                );

            const title =
                project.getAttribute(
                    "data-title"
                );


            modalImage.src =
                image;

            modalImage.alt =
                title;

            modalTitle.textContent =
                title;


            imageModal.classList.add(
                "show"
            );


            document.body.style.overflow =
                "hidden";

        }
    );

});


/* =========================================
   CLOSE PROJECT IMAGE MODAL
========================================= */

function closeModal() {

    imageModal.classList.remove(
        "show"
    );

    document.body.style.overflow =
        "";

    modalImage.src =
        "";

}


modalClose.addEventListener(
    "click",
    closeModal
);


/* CLICK OUTSIDE IMAGE */

imageModal.addEventListener(
    "click",
    event => {

        if (
            event.target === imageModal
        ) {

            closeModal();

        }

    }
);


/* =========================================
   BACK TO TOP
========================================= */

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 500
        ) {

            backTop.classList.add(
                "show"
            );

        } else {

            backTop.classList.remove(
                "show"
            );

        }

    }
);


backTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================================
   CURRENT YEAR
========================================= */

currentYear.textContent =
    `© ${new Date().getFullYear()}`;


/* =========================================
   IMAGE FALLBACK
========================================= */

document
    .querySelectorAll("img")
    .forEach(img => {

        img.addEventListener(
            "error",
            () => {

                img.style.opacity =
                    "0.4";

                console.warn(
                    `Image could not be loaded: ${img.src}`
                );

            }
        );

    });


/* =========================================
   PAGE LOADED
========================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);


/* =====================================================
   CERTIFICATE DATA
===================================================== */

const certificateData = {

    aiCertificate: {

        title:
            "Introduction to Artificial Intelligence",

        issuer:
            "Infosys Certificate",

        date:
            "February 2026",

        type:
            "Certificate of Completion",

        description:
            "Completed a learning program focused on the fundamentals and concepts of Artificial Intelligence.",

        image:
            "certificates/ai-certificate.png"

    },


    cppCertificate: {

        title:
            "CS107: C++ Programming",

        issuer:
            "Saylor Certificate",

        date:
            "February 2026",

        type:
            "Certificate of Completion",

        description:
            "Completed CS107: C++ Programming, covering fundamental programming concepts and C++ development.",

        image:
            "certificates/cpp-certificate.png"

    }

};


/* =====================================================
   OPEN CERTIFICATE
===================================================== */

function openCertificate(certificateId) {

    const certificate =
        certificateData[certificateId];


    if (!certificate) {
        return;
    }


    const modal =
        document.getElementById(
            "certificateModal"
        );

    const title =
        document.getElementById(
            "certificateModalTitle"
        );

    const issuer =
        document.getElementById(
            "certificateIssuer"
        );

    const date =
        document.getElementById(
            "certificateDate"
        );

    const type =
        document.getElementById(
            "certificateType"
        );

    const description =
        document.getElementById(
            "certificateDescription"
        );

    const image =
        document.getElementById(
            "certificateImage"
        );


    /* FILL CERTIFICATE DATA */

    title.textContent =
        certificate.title;

    issuer.textContent =
        certificate.issuer;

    date.textContent =
        certificate.date;

    type.textContent =
        certificate.type;

    description.textContent =
        certificate.description;


    /* LOAD IMAGE */

    image.src =
        certificate.image;

    image.alt =
        `${certificate.title} certificate`;


    /* OPEN MODAL */

    modal.classList.add(
        "active"
    );

    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    /* PREVENT BACKGROUND SCROLL */

    document.body.style.overflow =
        "hidden";

}


/* =====================================================
   CLOSE CERTIFICATE
===================================================== */

function closeCertificate() {

    const modal =
        document.getElementById(
            "certificateModal"
        );


    modal.classList.remove(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";

}


/* =====================================================
   ESCAPE KEY
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeCertificate();

            closeModal();

        }

    }
);