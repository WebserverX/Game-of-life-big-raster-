export class Display {
    constructor(screen) {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        console.log(`Width: ${this.width}\nHeight: ${this.height}`);
        this.screen = screen;
        this.screen.width = this.width;
        this.screen.height = this.height;
        this.screen.style.width = this.width + "px";
        this.screen.style.height = this.height + "px";
        this.ctx = this.screen.getContext("2d");
        this.im = this.ctx.createImageData(this.width, this.height);
    }

    setPixel(x, y, r, g, b) {
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
            return;
        }
        const i = (y * this.width + x) * 4;
        this.im.data[i] = r;
        this.im.data[i + 1] = g;
        this.im.data[i + 2] = b;
        this.im.data[i + 3] = 255;
    }

    off(row, col) {
        this.setPixel(col, row, 17, 43, 62);
    }

    on(row, col) {
        this.setPixel(col, row, 0, 220, 150);
    }

    rn(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    randomScreen() {
        for (let row = 0; row < this.height; row++) {
            for (let col = 0; col < this.width; col++) {
                this.setPixel(
                    col,
                    row,
                    this.rn(0, 255),
                    this.rn(0, 255),
                    this.rn(0, 255),
                );
            }
        }
    }

    randomScreen2() {
        let a = false;
        for (let row = 0; row < this.height; row++) {
            for (let col = 0; col < this.width; col++) {
                if (a) {
                    this.setPixel(col, row, 0, 0, 0);
                    a = false;
                } else {
                    this.setPixel(col, row, 255, 255, 255);
                    a = true;
                }
            }
        }
    }

    setScreen(matrix) {
        for (let row = 0; row < this.height; row++) {
            for (let col = 0; col < this.width; col++) {
                const px = matrix[row][col];
                if (px) {
                    this.on(row, col);
                } else {
                    this.off(row, col);
                }
            }
        }
    }

    render() {
        this.ctx.putImageData(this.im, 0, 0);
    }
}