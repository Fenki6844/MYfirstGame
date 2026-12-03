import { Game, GameFramework } from "./index.js";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const SIZE = 50;

class Rectangle {
    public x: number;
    public y: number;
    public vx: number;
    public vy: number;
    private color: string;

    public constructor(x: number, y: number, vx: number, vy: number, color: string) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
    }

    public update(deltaTime: number): void {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;

        // An den Wänden abprallen
        if (this.x <= 0 || this.x + SIZE >= CANVAS_WIDTH) this.vx = -this.vx;
        if (this.y <= 0 || this.y + SIZE >= CANVAS_HEIGHT) this.vy = -this.vy;
    }

    public collidesWith(other: Rectangle): boolean {
        return Math.abs(this.x - other.x) < SIZE && Math.abs(this.y - other.y) < SIZE;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, SIZE, SIZE);
    }
}

class MyGame extends Game {
    private a: Rectangle = new Rectangle(0, 0, 100, 100, "red");
    private b: Rectangle = new Rectangle(400, 300, -150, 120, "blue");

    init(): void { }

    update(deltaTime: number): void {
        this.a.update(deltaTime);
        this.b.update(deltaTime);

        if (this.a.collidesWith(this.b)) {
            [this.a.vx, this.b.vx] = [this.b.vx, this.a.vx];
            [this.a.vy, this.b.vy] = [this.b.vy, this.a.vy];
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        this.a.render(ctx);
        this.b.render(ctx);
    }
}

const game = new MyGame();
const framework = new GameFramework(game, CANVAS_WIDTH, CANVAS_HEIGHT, "canvas");
framework.start();