window.addEventListener("load", function () {
    const header = document.querySelector('header')
    const bars = document.querySelector('.bars')
    const close = document.querySelector('.times')
    const menu = document.querySelector('.menu')

    bars.addEventListener('click', (e) => {
        header.classList.add('show')
    })
    close.addEventListener('click', (e) => {
        header.classList.remove('show')
    })
    window.addEventListener('mouseup', (e) => {
        if (!menu.contains(e.target)) {
            header.classList.remove('show')
        }
    })
    window.addEventListener('scroll', (e) => {
        if (scrollY > 10) {
            header.classList.add('fixed')
        }
        else {
            header.classList.remove('fixed')
        }
    })
    var scrollToTopBtn = document.querySelector(".scrollToTopBtn");
    var rootElement = document.documentElement;

    function handleScroll() {
        var scrollTotal = rootElement.scrollHeight - rootElement.clientHeight;
        if (rootElement.scrollTop / scrollTotal > 0.01) {
            scrollToTopBtn.classList.add("showBtn");
        } else {
            scrollToTopBtn.classList.remove("showBtn");
        }
    }

    function scrollToTop() {
        rootElement.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }
    scrollToTopBtn.addEventListener("click", scrollToTop);
    document.addEventListener("scroll", handleScroll);


    var projectSwiper = new Swiper(".swiper-testi", {
        spaceBetween: 24,
        slidesPerView: 3,
        centeredSlides: true,
        roundLengths: true,
        // loopAdditionalSlides: 30,
        loop: true,
        autoplay: {
            delay: 3000,
        },
        navigation: {
            nextEl: ".key-btn-next",
            prevEl: ".key-btn-prev",
        },
        on: {
            init: function () {
                // Initialize card height equalization
                equalizeCardHeights();
            },
            slideChangeTransitionEnd: function () {
                // Re-equalize card heights after slide change
                equalizeCardHeights();
            },
        },
        speed: 2000,
        breakpoints: {
            // when window width is >= 320px
            300: {
                slidesPerView: 1,
            },
            400: {
                slidesPerView: 1,
            },
            // when window width is >= 480px
            480: {
                slidesPerView: 1.5,
            },
            768: {
                slidesPerView: 1.5,
            },
            991: {
                slidesPerView: 2.2,
            },
            1024: {
                slidesPerView: 2.2,
            },
            1199: {
                slidesPerView: 2.2,
            },
        },
    });

    function equalizeCardHeights() {
        var cards = document.querySelectorAll(".testimonials-content");
        var maxHeight = 0;

        cards.forEach(function (card) {
            card.style.height = "auto";
            var cardHeight = card.offsetHeight;
            maxHeight = Math.max(maxHeight, cardHeight);
        });

        cards.forEach(function (card) {
            card.style.height = maxHeight + "px";
        });
    }


})


// window.addEventListener('load', () => {
//     const sections = document.querySelectorAll(".policy-wrap");
//     const links = document.querySelectorAll(".toc-link");


//     window.history.scrollRestoration = "manual";
//     window.addEventListener("load", () => {
//         window.scrollTo(0, 0);
//         setActive(sections[0].id);
//     });

//     function setActive(id) {
//         links.forEach((link) => {
//             link.classList.toggle(
//                 "active",
//                 link.getAttribute("href") === `#${id}`
//             );
//         });
//     }

//     function onScroll() {
//         let currentId = sections[0].id;

//         sections.forEach((section) => {
//             const rect = section.getBoundingClientRect();

//             if (rect.top <= 130) {
//                 currentId = section.id;
//             }
//         });

//         setActive(currentId);
//     }

//     window.addEventListener("scroll", onScroll);
// })





// window.addEventListener('load', () => {
//     const sections2 = document.querySelectorAll(".faq-pg-right-el");
//     const links2 = document.querySelectorAll(".faq-link");


//     window.history.scrollRestoration = "manual";
//     window.addEventListener("load", () => {
//         window.scrollTo(0, 0);
//         setActive(sections2[0].id);
//     });

//     function setActive(id) {
//         links2.forEach((link) => {
//             link.classList.toggle(
//                 "active",
//                 link.getAttribute("href") === `#${id}`
//             );
//         });
//     }

//     function onScroll() {
//         let currentId = sections2[0].id;

//         sections2.forEach((section) => {
//             const rect = section.getBoundingClientRect();

//             if (rect.top <= 200) {
//                 currentId = section.id;
//             }
//         });

//         setActive(currentId);
//     }

//     window.addEventListener("scroll", onScroll);
// });

window.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".policy-wrap");
    const links = document.querySelectorAll(".toc-link");

    if (sections.length === 0 || links.length === 0) return;

    function setActive(id) {
        links.forEach((link) => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${id}`
            );
        });
    }

    function onScroll() {
        if (sections.length === 0) return;

        let currentId = sections[0]?.id || "";

        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();

            if (rect.top <= 200) {
                currentId = section.id;
            }
        });

        if (currentId) {
            setActive(currentId);
        }
    }

    setActive(sections[0].id);

    window.addEventListener("scroll", onScroll);
})

window.addEventListener("DOMContentLoaded", () => {
    const sections2 = document.querySelectorAll(".faq-pg-right-el");
    const links2 = document.querySelectorAll(".faq-link");

    if (sections2.length === 0 || links2.length === 0) return;

    function setActive(id) {
        links2.forEach((link) => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${id}`
            );
        });
    }

    function onScroll() {
        if (sections2.length === 0) return;

        let currentId = sections2[0]?.id || "";

        sections2.forEach((section) => {
            const rect = section.getBoundingClientRect();

            if (rect.top <= 300) {
                currentId = section.id;
            }
        });

        if (currentId) {
            setActive(currentId);
        }
    }

    setActive(sections2[0].id);

    window.addEventListener("scroll", onScroll);
});


window.addEventListener('load', (e) => {
    const items = document.querySelectorAll(".faq-item");

    items.forEach(item => {
        const btn = item.querySelector(".faq-title");

        btn.addEventListener("click", () => {

            items.forEach(other => {
                if (other !== item) {
                    other.classList.remove("active");
                }
            });

            item.classList.toggle("active");
        });
    });
})


$(document).ready(function () {
    $(".counter").counterUp({
        delay: 1,
        time: 700,
    });
});
