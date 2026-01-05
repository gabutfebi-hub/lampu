const scene = document.getElementById("scene");
const JUMLAH_LENTERA = 10;

for (let i = 0; i < JUMLAH_LENTERA; i++) {
    const lentera = document.createElement("img");
    lentera.src = "https://res.cloudinary.com/dy1rcnflj/image/upload/v1767583515/lampu_ydtbsd.png";
    lentera.className = "lentera";

    // Posisi random
    lentera.style.left = Math.random() * 100 + "vw";

    // Ukuran random
    const size = 20 + Math.random() * 20;
    lentera.style.width = size + "px";

    // Durasi random
    const durasiJatuh = 8 + Math.random() * 6;
    const durasiGoyang = 2 + Math.random() * 2;

    lentera.style.animationDuration =
        `${durasiJatuh}s, ${durasiGoyang}s`;

    // Delay biar gak barengan
    lentera.style.animationDelay =
        `${Math.random() * 5}s, 0s`;

    scene.appendChild(lentera);
}
