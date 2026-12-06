cabinet.start({ title: "Sloppy Fish", howToPlay: "Unngå teinene!" })

let gameStarted = false;
let playerSprite = sprites.create(assets.image`player`, SpriteKind.Player);
let playerPosition = [40, 60];
let textStart = textsprite.create("PRESS 'A' TO JUMP");
let obstacleImages = [
    assets.image`obstacle1`,
    assets.image`obstacle1`,
    assets.image`obstacle2`,
    assets.image`obstacle3`,
]

scene.setBackgroundImage(assets.image`background`);
playerSprite.setPosition(playerPosition[0], playerPosition[1]);
info.setScore(0);
textStart.setPosition(80, 90);
textStart.setOutline(1, 3)

// jump when A is pressed (and start game)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    playerSprite.vy = -150;
    gameStarted = true;
    textStart.destroy();
})

// game over when obstacle is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite: Sprite, otherSprite: Sprite) {
    cabinet.gameOver(info.score())

    let gameOverSprite = sprites.create(assets.image`gameOver`, SpriteKind.Text);
})

game.onUpdateInterval(1500, function() {
    if (gameStarted) {
    // create obstacles
    let randomImage = obstacleImages[randint(0, obstacleImages.length - 1)];
    let obstacle = sprites.createProjectileFromSide(randomImage, -60, 0);
    let obstacleOffset = randint(35, 85);
    obstacle.setPosition(168, obstacleOffset);

    // increase score
    info.changeScoreBy(1);
    }
})

game.onUpdate(function () {
if (gameStarted) {
    // continuous falling
    playerSprite.vy += 10;
}
    // game over when player is outside bounds
    if (playerSprite.top < -8 || playerSprite.bottom > 128) {
        game.gameOver(true);
    }
})

  