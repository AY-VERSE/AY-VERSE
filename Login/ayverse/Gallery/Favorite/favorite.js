const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

const images = [];
let currentIndex = 0;

for (let i = 0; i <=43; i++) {
    const num = String(i).padStart(2, "0");
    const img = document.createElement("img");

    img.src = `Photo/photo${num}.jpg`;
    img.alt = `Photo ${num}`;
    img.loading = "lazy";

    const index = images.length;
    images.push(img);

    img.addEventListener("click",() =>{
        openLightbox(index);
    });

    img.onerror = function () {
    this.style.display = "none";
};

    gallery.appendChild(img);
}

function openLightbox(index){
    currentIndex = index;
    const targetImg = images[currentIndex];
    lightboxImg.src = targetImg.src;
    lightboxImg.alt = targetImg.alt;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
}

function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    openLightbox(currentIndex);
}

function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    openLightbox(currentIndex);
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", showPrev);
lightboxNext.addEventListener("click", showNext);

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") {
        closeLightbox();
    }else if(e.key === "ArrowLeft") {
        showPrev();
    }else if(e.key === "ArrowRight") {
        showNext();
    }
})