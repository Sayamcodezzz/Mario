const box = document.querySelector("#box");
const box1 = document.querySelector("#box1");
let box2=document.querySelector("#box2");

let x = window.innerWidth / 2 - 800;
let y = 0;

let velocityY = 0;
let gravity = -0.9;
let isJumping = false;

box.style.left = x + "px";
box.style.bottom = y + "px";

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {
        x += 20;
                box.style.transform="scaleX(1)";

    }

    if (e.key === "ArrowLeft") {
        x -= 20;
        box.style.transform="scaleX(-1)";
    }

    if (e.code === "Space" && !isJumping) {
        velocityY = 30;
        isJumping = true;
    }

    // Left boundary
    if (x < 0) {
        x = 0;
    }

    // Right boundary
    if (x > window.innerWidth - box.offsetWidth) {
        x = window.innerWidth - box.offsetWidth;
    }
});

function handleCollision(obstacle) {
    const rect1 = box.getBoundingClientRect();
    const rect2 = obstacle.getBoundingClientRect();

    if (
        rect1.right > rect2.left &&
        rect1.left < rect2.right &&
        rect1.bottom > rect2.top &&
        rect1.top < rect2.bottom
    ) {

        // Landing on top of platform
        if (
            velocityY <= 0 &&
            rect1.bottom >= rect2.top &&
            rect1.bottom <= rect2.top + 20
        ) {
            y = box1.offsetHeight;
            velocityY = 0;
            isJumping = false;
            // box1.style.backgroundColor="green";
        }

        // Hit left side of obstacle         
        else if (
            rect1.right > rect2.left &&
            rect1.left < rect2.left
        ) {
            x = rect2.left - box.offsetWidth;
        }

        // Hit right side of obstacle
        else if (
            rect1.left < rect2.right &&
            rect1.right > rect2.right
        ) {
            x = rect2.right;
        }


        // hit bottom of platorm


        else if(rect1.top<=rect2.bottom ){
            y = 0;
            
        }

        // box1.style.backgroundColor = "yellow";
    } else {
        // box1.style.backgroundColor = "blue";
    }
}

function checkCollision(){
  handleCollision(box1);
  handleCollision(box2);
}


function gameLoop() {
            
    velocityY += gravity;
    y += velocityY;

    checkCollision();

    // Ground collision
    if (y <= 0) {
        y = 0;
        velocityY = 0;
        isJumping = false;
    }

    box.style.left = x + "px";
    box.style.bottom = y + "px";

    requestAnimationFrame(gameLoop);
}

gameLoop();