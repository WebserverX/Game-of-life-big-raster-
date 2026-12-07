export class Life {
    constructor(width, height) {
        this.height = height;
        this.width = width;
        this.Matrix = []
        for (let row = 0; row < height; row++) {
            let line = []
            for (let col = 0; col < width; col++) {
                line.push(false);
            }
            this.Matrix.push(line);
        }
    }

    on(row, col) {
        this.Matrix[row][col] = true;
    }

    off(row, col) {
        this.Matrix[row][col] = false;
    }

    rn(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    randomInput(chanceRate) {
        for (let row = 0; row < this.Matrix.length; row++) {
            for (let col = 0; col < this.Matrix[row].length; col++) {
                let n = this.rn(0, chanceRate.length);
                let d = chanceRate[n];
                this.Matrix[row][col] = d;
            }
        }
    }

    countNeighbors(matrix, row, col) {
        let neighbors = 0;

        for (let offsetY = -1; offsetY <= 1; offsetY++) {
            for (let offsetX = -1; offsetX <= 1; offsetX++) {

                if (offsetX === 0 && offsetY === 0) continue;

                let checkRow = row + offsetY;
                let checkCol = col + offsetX;

                if (
                    checkRow >= 0 &&
                    checkRow < matrix.length &&
                    checkCol >= 0 &&
                    checkCol < matrix[checkRow].length
                ) {
                    if (matrix[checkRow][checkCol] === true) {
                        neighbors++;
                    }
                }
            }
        }

        return neighbors;
    }

    decidePixel(matrix, row, col) {
        const n = this.countNeighbors(matrix, row, col);
        const px = matrix[row][col];

        if (px) {
            if (n < 2) {
                return false;
            } else if (n === 2 || n === 3) {
                return true;
            } else {
                return false;
            }
        } else {
            return n === 3;
        }
    }

    newFrame() {
        const oldMatrix = this.Matrix;
        const newMatrix = [];

        for (let row = 0; row < oldMatrix.length; row++) {
            let line = [];

            for (let col = 0; col < oldMatrix[row].length; col++) {
                line.push(this.decidePixel(oldMatrix, row, col));
            }

            newMatrix.push(line);
        }

        this.Matrix = newMatrix;
    }

    getFrame() {
        return this.Matrix;
    }
}