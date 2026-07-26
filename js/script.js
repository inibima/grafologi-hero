const hero = document.querySelector(".hero-content");

hero.animate(
    [
        {
            opacity: 0,
            transform: "translateY(40px)"
        },
        {
            opacity: 1,
            transform: "translateY(0)"
        }
    ],
    {
        duration: 800,
        easing: "ease-out"
    }
);