const gallery = document.getElementById("gallery");

for (let i = 0; i <=43; i++) {
    const num = String(i).padStart(2, "0");
    const img = document.createElement("img");

    img.src = `Photo/photo${num}.jpg`;
    img.alt = `Photo ${num}`;
    img.loading = "lazy";

    gallery.appendChild(img);
}
img.onerror = function () {
    this.style.display = "none";
};