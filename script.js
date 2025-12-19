let currentIndex = 0;
const galleryItems = document.querySelectorAll('.gallery-item img');

// Open Lightbox
galleryItems.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    document.getElementById('lightbox').style.display = "block";
    document.getElementById('lightbox-img').src = galleryItems[currentIndex].src;
}

// Close Lightbox
function closeLightbox() {
    document.getElementById('lightbox').style.display = "none";
}

// Change Slide
function changeSlide(n) {
    currentIndex += n;
    if (currentIndex >= galleryItems.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = galleryItems.length - 1;
    document.getElementById('lightbox-img').src = galleryItems[currentIndex].src;
}

// Filter Images (Bonus)
function filterSelection(category) {
    galleryItems.forEach(item => {
        const parent = item.parentElement;
        if (category === "all" || parent.classList.contains(category)) {
            parent.style.display = "";
        } else {
            parent.style.display = "none";
        }
    });
}
