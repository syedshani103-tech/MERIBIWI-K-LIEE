const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("startBtn");
const toPlaylist = document.getElementById("toPlaylist");
const finalBtn = document.getElementById("finalBtn");

const digits = document.querySelectorAll(".digit");

const audioPlayer = document.getElementById("audioPlayer");

const secretCode = "1432";

/* PAGE SWITCH */

function showPage(pageId){

    pages.forEach(page=>{
        page.classList.remove("active-page");
    });

    document
    .getElementById(pageId)
    .classList
    .add("active-page");
}

/* START */

startBtn.addEventListener("click",()=>{

    showPage("page2");

});

const loveInput =
document.getElementById("loveInput");

loveInput.addEventListener("input",()=>{

    const value =
    loveInput.value
    .trim()
    .toLowerCase();

    if(value === "i love you shyn"){

        document
        .querySelector(".heart")
        .style.transition = ".6s";

        document
        .querySelector(".heart")
        .style.transform =
        "rotate(-45deg) scale(1.1)";

        setTimeout(()=>{

            showPage("page3");

        },800);

    }

});

/* PHOTO SLIDER */

const images = [

    "photo1.jpeg",
    "photo2.jpeg",
    "photo3.jpeg",
    "photo4.jpeg",

];

const sliderImage =
document.getElementById("sliderImage");

let imageIndex = 0;

setInterval(()=>{

    if(!sliderImage) return;

    imageIndex++;

    if(imageIndex >= images.length){

        imageIndex = 0;

    }

    sliderImage.style.opacity = "0";

    setTimeout(()=>{

        sliderImage.src =
        images[imageIndex];

        sliderImage.style.opacity = "1";

    },400);

},3500);

/* LETTER PAGE OPEN */

setTimeout(()=>{

    const photoPage =
    document.getElementById("page3");

    photoPage.addEventListener("click",()=>{

        showPage("page4");

    });

},1000);

/* PLAYLIST PAGE */

toPlaylist.addEventListener("click",()=>{

    showPage("page5");

});

/* MUSIC CARDS */

document
.querySelectorAll(".music-card")
.forEach(card=>{

    card.addEventListener("click",()=>{

        const song =
        card.dataset.audio;

        audioPlayer.src = song;

        audioPlayer.play();

    });

});

/* FINAL PAGE */

finalBtn.addEventListener("click",()=>{

    showPage("page6");

    setTimeout(()=>{

        document.body.style.transition =
        "3s";

        document.body.style.opacity =
        "0";

    },5000);

});

/* FLOWERS */

function createFlowers(){

    setInterval(()=>{

        const flower =
        document.createElement("div");

        flower.innerHTML = "🌸";

        flower.style.position = "fixed";

        flower.style.left =
        Math.random() *
        window.innerWidth + "px";

        flower.style.top = "-50px";

        flower.style.fontSize =
        Math.random()*20 + 20 + "px";

        flower.style.pointerEvents =
        "none";

        flower.style.zIndex = "999";

        const duration =
        Math.random()*5 + 5;

        flower.style.transition =
        `transform ${duration}s linear,
        top ${duration}s linear,
        opacity ${duration}s`;

        document
        .getElementById("flowers")
        .appendChild(flower);

        setTimeout(()=>{

            flower.style.top =
            window.innerHeight + 100 + "px";

            flower.style.transform =
            `rotate(${Math.random()*720}deg)
            translateX(${Math.random()*200-100}px)`;

            flower.style.opacity = "0";

        },50);

        setTimeout(()=>{

            flower.remove();

        },duration*1000);

    },10);

}

createFlowers();
document.addEventListener("click", () => {

    const bgMusic =
    document.getElementById("bgMusic");

    if(bgMusic.paused){

        bgMusic.play();

    }

}, { once:true });