document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // CERTIFICATION HEADING TYPING EFFECT
    // ======================================

    const certText = "Certification Achievements";
    const certElement = document.getElementById("typing-text");

    let certIndex = 0;
    let certStarted = false;

    function typeCertification() {

        if (!certElement) return;

        if (certIndex < certText.length) {

            certElement.textContent += certText.charAt(certIndex);

            certIndex++;

            setTimeout(typeCertification, 100);
        }
    }


    // ======================================
    // HOME INTRODUCTION TYPING EFFECT
    // ======================================

    const introText = "I'm Eugene De Vega, an IT Professional exploring the intersection of technology, artificial intelligence, and visual storytelling.";

    const introElement = document.getElementById("typing-intro");

    let introIndex = 0;

    function typeIntro() {

        if (!introElement) return;

        if (introIndex < introText.length) {

            introElement.textContent += introText.charAt(introIndex);

            introIndex++;

            setTimeout(typeIntro, 40);
        }
    }


    // ======================================
    // CERTIFICATION SCROLL ANIMATION
    // ======================================

    const certHeading = document.querySelector(".cert-heading");

    if (certHeading && certElement) {

        const certObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting && !certStarted) {

                    certStarted = true;

                    typeCertification();

                    certObserver.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.2
        });

        certObserver.observe(certHeading);
    }


    // ======================================
    // START HOME INTRODUCTION TYPING
    // ======================================

    setTimeout(function () {
        typeIntro();
    }, 500);


    // ======================================
    // ABOUT SECTION SCROLL ANIMATIONS
    // ======================================

    const aboutElements = [
        document.getElementById("gettoknow"),
        document.getElementById("gettoknowinfo")
    ];

    const aboutObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Animate only once
                aboutObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.2
    });

    aboutElements.forEach(function (element) {

        if (element) {
            aboutObserver.observe(element);
        }

    });

    // ======================================
    // CERTIFICATION CARDS SCROLL ANIMATION
    // ======================================

    const certCards = document.querySelectorAll(".cert-card");

    const certCardsObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const card = entry.target;
                const index = Array.from(certCards).indexOf(card);

                setTimeout(function () {
                    card.classList.add("show");
                }, index * 250);

                certCardsObserver.unobserve(card);
            }

        });

    }, {
        threshold: 0.2
    });

    certCards.forEach(function (card) {
        certCardsObserver.observe(card);
    });

            // ======================================
        // SCROLL-TRIGGERED DIGITAL TYPING EFFECT
        // ======================================

        const descriptionText = "Exploring the possibilities of artificial intelligence through creative video production, product advertisements, and visual storytelling.";

        const descriptionElement = document.getElementById("typing-description");

        let descriptionIndex = 0;
        let descriptionStarted = false;

        function typeDescription() {

            if (!descriptionElement) return;

            if (descriptionIndex < descriptionText.length) {

                descriptionElement.textContent += descriptionText.charAt(descriptionIndex);

                descriptionIndex++;

                setTimeout(typeDescription, 15);
            }
        }

        // Start typing when scrolling into view

        if (descriptionElement) {

            const descriptionObserver = new IntersectionObserver(function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting && !descriptionStarted) {

                        descriptionStarted = true;

                        typeDescription();

                        descriptionObserver.unobserve(entry.target);
                    }

                });

            }, {
                threshold: 0.5
            });

            descriptionObserver.observe(descriptionElement);
        }

        // ======================================
        // CONTACT HEADING + PARAGRAPH ANIMATION
        // ======================================

        const contactFirst = document.querySelector(".contact-animate-first");
        const contactSecond = document.querySelector(".contact-animate-second");

        const contactText = "Have a project, opportunity, or collaboration in mind? I'd be glad to connect and hear from you.";

        const contactTextElement = document.getElementById("contact-typing");

        let contactTextIndex = 0;
        let contactStarted = false;

        function typeContactText() {

            if (!contactTextElement) return;

            if (contactTextIndex < contactText.length) {

                contactTextElement.textContent += contactText.charAt(contactTextIndex);

                contactTextIndex++;

                setTimeout(typeContactText, 45);
            }
        }

        if (contactFirst && contactSecond) {

            const contactObserver = new IntersectionObserver(function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting && !contactStarted) {

                        contactStarted = true;

                        // FIRST: GET IN TOUCH
                        contactFirst.classList.add("show");

                        // SECOND: MAIN HEADING
                        setTimeout(function () {

                            contactSecond.classList.add("show");

                            // THIRD: START TYPING AFTER HEADING ANIMATION
                            setTimeout(function () {

                                typeContactText();

                            }, 3000);

                        }, 500);

                        contactObserver.unobserve(entry.target);
                    }

                });

            }, {
                threshold: 0.3
            });

            contactObserver.observe(contactFirst);
        }
});