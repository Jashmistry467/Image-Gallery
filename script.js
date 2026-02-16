const images = document.querySelectorAll(".image-box img");

images.forEach((img) => {

    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.1)";
        img.style.filter = "brightness(80%)";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
        img.style.filter = "brightness(100%)";
    });

});
