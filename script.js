const enterButton = document.getElementById("enterButton");
const universe = document.getElementById("universe");
const storyScene = document.getElementById("storyScene");
const storyButton = document.getElementById("storyButton");
const storyPlanet = document.querySelector(".story-planet");
const nextStoryButton = document.getElementById("nextStoryButton");

const backgroundMusic = document.getElementById("backgroundMusic");

const meetingScene = document.getElementById("meetingScene");
const voiceScene = document.getElementById("voiceScene");
const photoScene = document.getElementById("photoScene");
const feelingsScene = document.getElementById("feelingsScene");
const letterScene = document.getElementById("letterScene");
const questionScene = document.getElementById("questionScene");
const finalScene = document.getElementById("finalScene");

const meetingButton = document.getElementById("meetingButton");
const voiceButton = document.getElementById("voiceButton");
const photoButton = document.getElementById("photoButton");
const feelingsButton = document.getElementById("feelingsButton");
const letterButton = document.getElementById("letterButton");

const yesButton = document.getElementById("yesButton");
const thinkButton = document.getElementById("thinkButton");

let universeStarted = false;
let storyStarted = false;
let universeOpened = false;

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

/* =========================================================
   MÚSICA
========================================================= */

function startMusic() {

    if (!backgroundMusic) return;

    backgroundMusic.volume = 0;

    const playPromise = backgroundMusic.play();

    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                let volume = 0;

                const fade = setInterval(() => {

                    volume += 0.02;

                    if (volume >= 0.55) {

                        volume = 0.55;
                        clearInterval(fade);

                    }

                    backgroundMusic.volume = volume;

                }, 100);

            })
            .catch(error => {

                console.log(
                    "No se pudo iniciar la música:",
                    error
                );

            });

    }
}


/* =========================================================
   INTRO → HISTORIA
========================================================= */

if (enterButton) {

    enterButton.addEventListener("click", async () => {

        if (universeStarted) return;

        universeStarted = true;

        enterButton.disabled = true;

        /*
         * La música comienza aquí porque
         * el usuario acaba de hacer clic.
         */

        startMusic();

        universe.classList.add("entering");

        await wait(1800);

        universe.style.display = "none";

        storyScene.classList.add("active");

        requestAnimationFrame(() => {

            storyScene.classList.add(
                "story-ready"
            );

        });

    });

}


/* =========================================================
   HISTORIA → UNIVERSO
========================================================= */

if (storyButton) {

    storyButton.addEventListener("click", async () => {

        if (
            storyStarted ||
            !storyScene.classList.contains("active")
        ) return;

        storyStarted = true;

        storyButton.disabled = true;

        storyScene.classList.add(
            "continuing"
        );

        storyButton.classList.add(
            "button-fading"
        );

        await wait(180);

        storyScene.classList.add(
            "split"
        );

        universeOpened = true;

        await wait(500);

        storyScene.classList.add(
            "universe-revealed"
        );

        await wait(600);

        storyScene.classList.add(
            "planet-awake"
        );

    });

}


/* =========================================================
   MOVIMIENTO DEL MOUSE
========================================================= */

document.addEventListener(
    "mousemove",
    event => {

        if (
            !storyScene.classList.contains(
                "active"
            )
        ) return;

        const x =
            event.clientX /
            window.innerWidth -
            0.5;

        const y =
            event.clientY /
            window.innerHeight -
            0.5;

        storyScene.style.setProperty(
            "--mouse-x",
            `${x * 10}px`
        );

        storyScene.style.setProperty(
            "--mouse-y",
            `${y * 10}px`
        );

        if (
            universeOpened &&
            storyPlanet
        ) {

            storyPlanet.style.setProperty(
                "--planet-x",
                `${x * 4}px`
            );

            storyPlanet.style.setProperty(
                "--planet-y",
                `${y * 4}px`
            );

        }

    }
);


/* =========================================================
   PLANETA
========================================================= */

if (storyPlanet) {

    storyPlanet.addEventListener(
        "click",
        () => {

            if (!universeOpened) return;

            storyScene.classList.add(
                "planet-clicked"
            );

            setTimeout(() => {

                storyScene.classList.remove(
                    "planet-clicked"
                );

            }, 1000);

        }
    );

}


/* =========================================================
   ESCENA 01 → ESCENA 02
========================================================= */

if (nextStoryButton) {

    nextStoryButton.addEventListener(
        "click",
        async () => {

            if (!universeOpened) return;

            nextStoryButton.disabled = true;

            nextStoryButton.classList.add(
                "next-clicked"
            );

            await wait(300);

            storyScene.classList.add(
                "next-chapter"
            );

            await wait(1000);

            storyScene.classList.remove(
                "active"
            );

            meetingScene.classList.add(
                "scene-active"
            );

            meetingScene.scrollIntoView({
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   FUNCIÓN PARA CAMBIAR DE ESCENA
========================================================= */

function goToScene(current, next) {

    if (!next) return;

    if (current) {

        current.classList.add(
            "scene-exit"
        );

    }

    setTimeout(() => {

        if (current) {

            current.classList.remove(
                "scene-active",
                "scene-exit"
            );

        }

        next.classList.add(
            "scene-active"
        );

    }, 700);

}


/* =========================================================
   ESCENA 02 → 03
========================================================= */

if (meetingButton) {

    meetingButton.addEventListener(
        "click",
        () => {

            goToScene(
                meetingScene,
                voiceScene
            );

        }
    );

}


/* =========================================================
   ESCENA 03 → 04
========================================================= */

if (voiceButton) {

    voiceButton.addEventListener(
        "click",
        () => {

            goToScene(
                voiceScene,
                photoScene
            );

        }
    );

}


/* =========================================================
   ESCENA 04 → 05
========================================================= */

if (photoButton) {

    photoButton.addEventListener(
        "click",
        () => {

            goToScene(
                photoScene,
                feelingsScene
            );

        }
    );

}


/* =========================================================
   ESCENA 05 → 06
========================================================= */

if (feelingsButton) {

    feelingsButton.addEventListener(
        "click",
        () => {

            goToScene(
                feelingsScene,
                letterScene
            );

        }
    );

}


/* =========================================================
   ESCENA 06 → 07
========================================================= */

if (letterButton) {

    letterButton.addEventListener(
        "click",
        () => {

            goToScene(
                letterScene,
                questionScene
            );

        }
    );

}


/* =========================================================
   SÍ ❤️
========================================================= */

if (yesButton) {

    yesButton.addEventListener(
        "click",
        () => {

            questionScene.classList.add(
                "accepted"
            );

            setTimeout(() => {

                goToScene(
                    questionScene,
                    finalScene
                );

            }, 1200);

        }
    );

}


/* =========================================================
   "DÉJAME PENSARLO"
========================================================= */

if (thinkButton) {

    thinkButton.addEventListener(
        "mouseenter",
        () => {

            const maxX =
                window.innerWidth / 2 - 100;

            const maxY =
                window.innerHeight / 2 - 50;

            const x =
                Math.random() * maxX * 2 -
                maxX;

            const y =
                Math.random() * maxY * 2 -
                maxY;

            thinkButton.style.transform =
                `translate(${x}px, ${y}px)`;

        }
    );

}


/* =========================================================
   TECLA ENTER
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            if (!universeStarted) {

                enterButton?.click();

                return;

            }

            if (
                storyScene.classList.contains(
                    "active"
                ) &&
                !storyStarted
            ) {

                storyButton?.click();

            }

        }

        if (
            event.key.toLowerCase() === "r" &&
            event.ctrlKey
        ) {

            location.reload();

        }

    }
);


/* =========================================================
   CARGA
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);


/* =========================================================
   EVITAR MENÚ DERECHO
========================================================= */

document.addEventListener(
    "contextmenu",
    event => event.preventDefault()
);


/* =========================================================
   EVITAR ARRASTRAR IMÁGENES
========================================================= */

document.addEventListener(
    "dragstart",
    event => {

        if (
            event.target.tagName === "IMG"
        ) {

            event.preventDefault();

        }

    }
);


/* =========================================================
   RESIZE
========================================================= */

window.addEventListener(
    "resize",
    () => {

        storyScene.style.setProperty(
            "--mouse-x",
            "0px"
        );

        storyScene.style.setProperty(
            "--mouse-y",
            "0px"
        );

    }
);