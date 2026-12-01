/* ==========================================
   VARSHINI GADWALA - PORTFOLIO JAVASCRIPT
   Interactive animations and website features
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION
    const menuToggle = document.querySelector("#menu-toggle");
    const mainNav = document.querySelector("#main-nav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");

            const isOpen = mainNav.classList.contains("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        mainNav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // 2. DARK AND LIGHT MODE
    const themeToggle = document.querySelector("#theme-toggle");

    if (themeToggle) {

        let savedTheme = "dark";

        try {
            savedTheme = localStorage.getItem("varshini-portfolio-theme") || "dark";
        } catch (error) {
            console.log("Theme storage unavailable.");
        }

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }

        function updateThemeButton() {

            const isLight = document.body.classList.contains("light-mode");

            themeToggle.textContent = isLight ? "☾" : "☼";

            themeToggle.title = isLight
                ? "Switch to dark mode"
                : "Switch to light mode";
        }

        updateThemeButton();

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const currentTheme = document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

            try {
                localStorage.setItem(
                    "varshini-portfolio-theme",
                    currentTheme
                );
            } catch (error) {
                console.log("Unable to save theme.");
            }

            updateThemeButton();
        });
    }


    // 3. ANIMATED INTRODUCTION
    const roleElement = document.querySelector("#role-rotator");

    if (roleElement) {

        const roles = [
            "ASPIRING SOFTWARE ENGINEER",
            "CSE UNDERGRADUATE",
            "JAVA & PYTHON ENTHUSIAST",
            "TEAM LEADER & PROBLEM SOLVER",
            "FUTURE TECHNOLOGY PROFESSIONAL"
        ];

        let currentRole = 0;

        setInterval(function () {

            roleElement.style.opacity = "0";

            setTimeout(function () {

                currentRole = (currentRole + 1) % roles.length;

                roleElement.textContent = roles[currentRole];

                roleElement.style.opacity = "1";

            }, 300);

        }, 2500);

        roleElement.style.transition = "opacity 0.3s ease";
    }


    // 4. SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.1
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    // 5. ANIMATED PURPLE PARTICLES
    const canvas = document.querySelector("#ambient-canvas");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];

            function resizeCanvas() {

                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                particles = [];

                const particleCount = Math.min(
                    55,
                    Math.max(20, Math.floor(window.innerWidth / 25))
                );

                for (let i = 0; i < particleCount; i++) {

                    particles.push({

                        x: Math.random() * canvas.width,

                        y: Math.random() * canvas.height,

                        radius: Math.random() * 2 + 0.5,

                        speedX: (Math.random() - 0.5) * 0.5,

                        speedY: (Math.random() - 0.5) * 0.5,

                        opacity: Math.random() * 0.5 + 0.2

                    });
                }
            }


            function animateParticles() {

                ctx.clearRect(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                particles.forEach(function (particle) {

                    particle.x += particle.speedX;

                    particle.y += particle.speedY;

                    if (particle.x < 0) particle.x = canvas.width;

                    if (particle.x > canvas.width) particle.x = 0;

                    if (particle.y < 0) particle.y = canvas.height;

                    if (particle.y > canvas.height) particle.y = 0;


                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.radius,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(190, 130, 255, ${particle.opacity})`;

                    ctx.shadowBlur = 10;

                    ctx.shadowColor = "#a855f7";

                    ctx.fill();

                });

                ctx.shadowBlur = 0;

                requestAnimationFrame(animateParticles);
            }


            resizeCanvas();

            animateParticles();

            window.addEventListener("resize", resizeCanvas);
        }
    }


    // 6. CURSOR GLOW EFFECT
    const cursorGlow = document.querySelector(".cursor-glow");

    if (cursorGlow) {

        window.addEventListener("mousemove", function (event) {

            cursorGlow.style.left = event.clientX + "px";

            cursorGlow.style.top = event.clientY + "px";

        });
    }


    // 7. AUTOMATIC COPYRIGHT YEAR
    const yearElement = document.querySelector("#year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // 8. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // 9. BUTTON HOVER INTERACTIONS
    const buttons = document.querySelectorAll(
        ".btn, button, .project-card"
    );

    buttons.forEach(function (button) {

        button.addEventListener("mouseenter", function () {

            button.style.transition = "all 0.3s ease";

        });

    });


    // 10. PAGE LOAD CONFIRMATION
    console.log(
        "%c Welcome to Varshini Gadwala's Portfolio! ",
        "background:#7c3aed;color:white;padding:10px;font-size:16px;font-weight:bold;"
    );

    console.log("Portfolio JavaScript loaded successfully!");

});


// git add .
//git commit -m "Add interactive animations and features to portfolio"
//git push 
