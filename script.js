import { Display } from "./display.js";
import { Life } from "./life.js";

const display = new Display(document.querySelector("canvas#display"));
const life = new Life(window.innerWidth, window.innerHeight);
life.randomInput([false, false, false, false, false, false, false, false, false, false, false, true]);
display.setScreen(life.getFrame());
display.render();

function animate() {
    display.setScreen(life.getFrame());
    display.render();
    life.newFrame();
    requestAnimationFrame(animate);
}

animate();