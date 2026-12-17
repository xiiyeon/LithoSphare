// Loading Screen

window.addEventListener("load",()=>{

setTimeout(()=>{

if (!document.getElementById("loading")) return;
 document.getElementById("loading").style.opacity="0";

document.getElementById("loading").style.transition=".6s";

setTimeout(()=>{

document.getElementById("loading").style.display="none";

},600);

},1200);

});


// Animasi Card saat Scroll

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition=".8s";

observer.observe(card);

});
function showPopup(title, text) {
    const popup = document.getElementById("popup");

    document.getElementById("popup-title").innerText = title;
    document.getElementById("popup-text").innerText = text;

    popup.classList.add("show");
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");
}
document.querySelectorAll(".Hotspot").forEach((hotspot) => {
    hotspot.addEventListener("click", () => {

        // Kalau pin tidak punya judul, jangan tampilkan popup
        if (!hotspot.dataset.title) {
            return;
        }

        showPopup(
            hotspot.dataset.title,
            hotspot.dataset.text || ""
        );
    });
});
const volcanoModel = document.getElementById("volcano-model");
const subductionModel = document.getElementById("subduction-model");
const tntbsModel = document.getElementById("tntbs-model");
const kitGeologiModel = document.getElementById("kit-geologi-model");

const modelLoading = document.getElementById("model-loading");
const resetViewButton = document.getElementById("reset-view");

if (volcanoModel) {
    volcanoModel.addEventListener("load", () => {
        if (modelLoading) {
            modelLoading.style.display = "none";
        }
    });
}

if (resetViewButton && volcanoModel) {
    resetViewButton.addEventListener("click", () => {
        volcanoModel.cameraOrbit = "0deg 75deg 105%";
        volcanoModel.cameraTarget = "auto auto auto";
        volcanoModel.fieldOfView = "30deg";
    });
}

if (subductionModel) {
    subductionModel.addEventListener("load", () => {
        if (modelLoading) {
            modelLoading.style.display = "none";
        }
    });
}

if (resetViewButton && subductionModel) {
    resetViewButton.addEventListener("click", () => {
        subductionModel.cameraOrbit = "0deg 75deg 105%";
        subductionModel.cameraTarget = "auto auto auto";
        subductionModel.fieldOfView = "30deg";
    });
}

if (tntbsModel) {
    tntbsModel.addEventListener("load", () => {
        if (modelLoading) {
            modelLoading.style.display = "none";
        }
    });
}

if (resetViewButton && tntbsModel) {
    resetViewButton.addEventListener("click", () => {
        tntbsModel.cameraOrbit = "0deg 75deg 105%";
        tntbsModel.cameraTarget = "auto auto auto";
        tntbsModel.fieldOfView = "30deg";
    });
}

const kalderaFrame = document.getElementById("kaldera-frame");
const kalderaImage = document.getElementById("kaldera-image");
const zoomInButton = document.getElementById("zoom-in");
const zoomOutButton = document.getElementById("zoom-out");
const zoomResetButton = document.getElementById("zoom-reset");

if (kalderaFrame && kalderaImage) {
    let scale = 1;
    let translateX = 0;
    let translateY = 0;

    let isDragging = false;
    let startX = 0;
    let startY = 0;

    const minScale = 1;
    const maxScale = 5;
    const zoomStep = 0.25;

    function updateImageTransform() {
        kalderaImage.style.transform =
            `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px)) scale(${scale})`;
    }

    function changeZoom(amount) {
        const nextScale = Math.min(
            maxScale,
            Math.max(minScale, scale + amount)
        );

        scale = nextScale;

        if (scale === 1) {
            translateX = 0;
            translateY = 0;
        }

        updateImageTransform();
    }

    kalderaFrame.addEventListener(
        "wheel",
        function (event) {
            event.preventDefault();

            if (event.deltaY < 0) {
                changeZoom(zoomStep);
            } else {
                changeZoom(-zoomStep);
            }
        },
        { passive: false }
    );

    kalderaFrame.addEventListener("mousedown", function (event) {
        if (scale <= 1) return;

        isDragging = true;
        startX = event.clientX - translateX;
        startY = event.clientY - translateY;

        kalderaFrame.classList.add("dragging");
    });

    window.addEventListener("mousemove", function (event) {
        if (!isDragging) return;

        translateX = event.clientX - startX;
        translateY = event.clientY - startY;

        updateImageTransform();
    });

    window.addEventListener("mouseup", function () {
        isDragging = false;
        kalderaFrame.classList.remove("dragging");
    });

    kalderaFrame.addEventListener("touchstart", function (event) {
        if (scale <= 1 || event.touches.length !== 1) return;

        isDragging = true;
        startX = event.touches[0].clientX - translateX;
        startY = event.touches[0].clientY - translateY;
    });

    kalderaFrame.addEventListener(
        "touchmove",
        function (event) {
            if (!isDragging || event.touches.length !== 1) return;

            event.preventDefault();

            translateX = event.touches[0].clientX - startX;
            translateY = event.touches[0].clientY - startY;

            updateImageTransform();
        },
        { passive: false }
    );

    kalderaFrame.addEventListener("touchend", function () {
        isDragging = false;
    });

    if (zoomInButton) {
        zoomInButton.addEventListener("click", function () {
            changeZoom(zoomStep);
        });
    }

    if (zoomOutButton) {
        zoomOutButton.addEventListener("click", function () {
            changeZoom(-zoomStep);
        });
    }

    if (zoomResetButton) {
        zoomResetButton.addEventListener("click", function () {
            scale = 1;
            translateX = 0;
            translateY = 0;

            updateImageTransform();
        });
    }

    updateImageTransform();
}

if (kitGeologiModel) {
    kitGeologiModel.addEventListener("load", () => {
        if (modelLoading) {
            modelLoading.style.display = "none";
        }
    });
}

if (resetViewButton && kitGeologiModel) {
    resetViewButton.addEventListener("click", () => {
        kitGeologiModel.cameraOrbit = "0deg 75deg 105%";
        kitGeologiModel.cameraTarget = "auto auto auto";
        kitGeologiModel.fieldOfView = "30deg";
    });
}

const latitudeCharacters = [
    {
        name: "Jenandra Kalean Sudiro",
        role: "Musician, Songwriter",
        campus: "Zenith Records",
        image: "images/jenandra.png",
        alt: "Jenandra Kalean Sudiro"
    },
    {
        name: "Naufal Nayaka",
        role: "Geography Education Student",
        campus: "Universitas Negeri Mandala",
        image: "images/naufan.png",
        alt: "Naufal Nayaka"
    }
];

const latitudeCharacterImage =
    document.getElementById("latitude-character-image");

const latitudeCharacterName =
    document.getElementById("latitude-character-name");

const latitudeCharacterRole =
    document.getElementById("latitude-character-role");

const latitudeCharacterCampus =
    document.getElementById("latitude-character-campus");

const latitudeCharacterNumber =
    document.getElementById("latitude-character-number");

const latitudePrevCharacter =
    document.getElementById("latitude-prev-character");

const latitudeNextCharacter =
    document.getElementById("latitude-next-character");

const latitudeCharacterDots =
    document.querySelectorAll(".latitude-character-dot");

let latitudeCurrentCharacter = 0;

function updateLatitudeCharacter(index) {
    if (!latitudeCharacterImage) return;

    latitudeCurrentCharacter = index;

    const character = latitudeCharacters[latitudeCurrentCharacter];

    latitudeCharacterImage.style.opacity = "0";
    latitudeCharacterImage.style.transform = "translateY(8px)";

    setTimeout(() => {
        latitudeCharacterImage.src = character.image;
        latitudeCharacterImage.alt = character.alt;

        latitudeCharacterName.textContent = character.name;
        latitudeCharacterRole.textContent = character.role;
        latitudeCharacterCampus.textContent = character.campus;

        latitudeCharacterNumber.textContent =
            String(latitudeCurrentCharacter + 1).padStart(2, "0") +
            " / " +
            String(latitudeCharacters.length).padStart(2, "0");

        latitudeCharacterDots.forEach((dot, dotIndex) => {
            dot.classList.toggle(
                "active",
                dotIndex === latitudeCurrentCharacter
            );
        });

        latitudeCharacterImage.style.opacity = "1";
        latitudeCharacterImage.style.transform = "translateY(0)";
    }, 180);
}

if (latitudePrevCharacter) {
    latitudePrevCharacter.addEventListener("click", () => {
        const previousIndex =
            (latitudeCurrentCharacter - 1 + latitudeCharacters.length) %
            latitudeCharacters.length;

        updateLatitudeCharacter(previousIndex);
    });
}

if (latitudeNextCharacter) {
    latitudeNextCharacter.addEventListener("click", () => {
        const nextIndex =
            (latitudeCurrentCharacter + 1) %
            latitudeCharacters.length;

        updateLatitudeCharacter(nextIndex);
    });
}

latitudeCharacterDots.forEach((dot) => {
    dot.addEventListener("click", () => {
        const index = Number(dot.dataset.characterIndex);
        updateLatitudeCharacter(index);
    });
});