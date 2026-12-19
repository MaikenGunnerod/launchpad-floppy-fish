namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 320;
    export const ARCADE_SCREEN_HEIGHT = 240;
}

cabinet.start({ title: "Floppy Fish", howToPlay: "Unngå teinene!" })

let gameStarted = false;
let playerSprite = sprites.create(assets.image`player`, SpriteKind.Player);
let playerPosition = [60, 120];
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
textStart.setPosition(160, 200);
textStart.setOutline(1, 3)

// jump when A is pressed (and start game)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    playerSprite.vy = -150;
    gameStarted = true;
    textStart.destroy();
    music.play(music.melodyPlayable(music.thump), music.PlaybackMode.InBackground)
})

// game over when obstacle is hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite: Sprite, otherSprite: Sprite) {
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
    cabinet.gameOver(info.score())
})

game.onUpdateInterval(1500, function () {
    if (gameStarted) {
        // create obstacles
        let randomImage = obstacleImages[randint(0, obstacleImages.length - 1)];
        let obstacle = sprites.createProjectileFromSide(randomImage, -60, 0);
        let obstacleOffset = randint(35, 200);
        obstacle.setPosition(325, obstacleOffset);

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
    if (playerSprite.top < -8 || playerSprite.bottom > 248) {
        music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
        cabinet.gameOver(info.score())
    }
})
