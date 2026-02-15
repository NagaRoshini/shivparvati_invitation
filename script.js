function createFlower() {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * window.innerWidth + "px";
    flower.style.animationDuration = (4 + Math.random() * 4) + "s";
    flower.style.fontSize = (18 + Math.random() * 15) + "px";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 8000);
}

setInterval(createFlower, 600);
