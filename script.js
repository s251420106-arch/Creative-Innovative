/* =====================================================
   VOLTRA WEBSITE JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =================================================
       01. ACTIVE NAVIGATION
       ================================================= */

    const currentPage =
        window.location.pathname.split("/").pop();

    const navLinks =
        document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {

        const linkPage =
            link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        }

    });


    /* =================================================
       02. SMOOTH SCROLL
       Works for links such as #problem
       ================================================= */

    const anchorLinks =
        document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID =
                this.getAttribute("href");

            const target =
                document.querySelector(targetID);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =================================================
       03. SCROLL ANIMATION
       ================================================= */

    const animatedElements =
        document.querySelectorAll(
            ".hero-content, " +
            ".hero-image, " +
            ".intro-section, " +
            ".problem-card, " +
            ".process-item, " +
            ".solution-card, " +
            ".benefit-card, " +
            ".about-me, " +
            ".next-section"
        );


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    animatedElements.forEach(function (element) {

        observer.observe(element);

    });


    /* =================================================
       04. MOBILE MENU
       ================================================= */

    const navbar =
        document.querySelector(".navbar");

    const navMenu =
        document.querySelector(".nav-menu");


    if (navbar && navMenu) {

        const menuButton =
            document.createElement("button");

        menuButton.classList.add("mobile-menu-button");

        menuButton.innerHTML = "☰";

        navbar.insertBefore(
            menuButton,
            navMenu
        );


        menuButton.addEventListener(
            "click",
            function () {

                navMenu.classList.toggle(
                    "mobile-menu-open"
                );

            }
        );


        /* Close menu after clicking a link */

        navLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    navMenu.classList.remove(
                        "mobile-menu-open"
                    );

                }
            );

        });

    }


    /* =================================================
       05. IMAGE HOVER EFFECT
       ================================================= */

    const images =
        document.querySelectorAll(
            ".solution-card img, " +
            ".problem-card img, " +
            ".product-card img"
        );


    images.forEach(function (image) {

        image.addEventListener(
            "mouseenter",
            function () {

                this.style.transform =
                    "scale(1.05)";

            }
        );


        image.addEventListener(
            "mouseleave",
            function () {

                this.style.transform =
                    "scale(1)";

            }
        );

    });


    /* =================================================
       06. BACK TO TOP BUTTON
       ================================================= */

    const backToTop =
        document.createElement("button");

    backToTop.innerHTML = "↑";

    backToTop.classList.add(
        "back-to-top"
    );

    document.body.appendChild(
        backToTop
    );


    window.addEventListener(
        "scroll",
        function () {

            if (window.scrollY > 500) {

                backToTop.classList.add(
                    "back-to-top-show"
                );

            } else {

                backToTop.classList.remove(
                    "back-to-top-show"
                );

            }

        }
    );


    backToTop.addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );


    /* =================================================
       07. CURRENT YEAR
       ================================================= */

    const yearElements =
        document.querySelectorAll(
            ".current-year"
        );


    yearElements.forEach(function (element) {

        element.textContent =
            new Date().getFullYear();

    });

});