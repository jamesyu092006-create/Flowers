const intro = document.getElementById("intro");
const scene = document.getElementById("scene");
const flowers = document.querySelectorAll(".flower");
const love = document.getElementById("love");
const petalsContainer = document.getElementById("petals");

document.body.addEventListener("click", function startAnimation() {

    // Prevent running twice
    document.body.removeEventListener("click", startAnimation);

    // Hide intro
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
        scene.classList.add("show");
    }, 1000);

    // Bloom flowers one by one
    setTimeout(() => flowers[0].classList.add("bloom"), 1500);
    setTimeout(() => flowers[1].classList.add("bloom"), 2500);
    setTimeout(() => flowers[2].classList.add("bloom"), 3500);

    // Show final message
    setTimeout(() => {
        love.classList.add("show");
    }, 5500);

    // Falling petals
    setInterval(createPetal, 300);

});

function createPetal() {

    const petal = document.createElement("div");
    petal.className = "falling-petal";

    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";
    petal.style.opacity = Math.random();

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 8000);
}