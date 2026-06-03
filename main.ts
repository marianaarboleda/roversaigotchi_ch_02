input.onButtonPressed(Button.A, function () {
    if (playing == 1) {
        bird2.change(LedSpriteProperty.X, -1)
    }
})
roversa.onEvent(RoversaPin.P16, RoversaEvent.Click, function () {
    states.setState("asleep")
    for (let index = 0; index < 5; index++) {
        roversa.forward()
        basic.pause(500)
        roversa.stop()
        basic.pause(500)
        roversa.backward()
    }
})
states.setEnterHandler("wakeup", function () {
    music.stopAllSounds()
    music.stopMelody(MelodyStopOptions.All)
    music.setVolume(0)
    for (let index = 0; index < 4; index++) {
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            . # # # .
            . . . . .
            `)
        basic.pause(500)
        basic.showIcon(IconNames.Asleep)
    }
    states.setState("Idle")
})
states.addLoopHandler("Idle", function () {
    if (wellbeing < 50) {
        basic.showIcon(IconNames.Angry)
    } else if (wellbeing < 80) {
        basic.showIcon(IconNames.Sad)
    } else {
        basic.showIcon(IconNames.Fabulous)
    }
})
input.onButtonPressed(Button.B, function () {
    if (playing == 1) {
        bird2.change(LedSpriteProperty.X, 1)
    }
})
input.onGesture(Gesture.Shake, function () {
    if (states.matchCurrent("asleep")) {
        states.setState("wakeup")
    }
})
states.setEnterHandler("asleep", function () {
    basic.showIcon(IconNames.Asleep)
    music.setVolume(127)
    for (let index = 0; index < 2; index++) {
        music.playTone(330, music.beat(BeatFraction.Quarter))
        music.rest(music.beat(BeatFraction.Quarter))
        music.playTone(330, music.beat(BeatFraction.Quarter))
        music.rest(music.beat(BeatFraction.Quarter))
        music.playTone(392, music.beat(BeatFraction.Whole))
        music.rest(music.beat(BeatFraction.Whole))
    }
    music.playTone(330, music.beat(BeatFraction.Quarter))
    music.rest(music.beat(BeatFraction.Quarter))
    music.playTone(392, music.beat(BeatFraction.Quarter))
    music.rest(music.beat(BeatFraction.Quarter))
    music.playTone(523, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Half))
    music.playTone(494, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Half))
    music.playTone(440, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Half))
    music.playTone(440, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Half))
    music.playTone(392, music.beat(BeatFraction.Whole))
    for (let index = 0; index < 2; index++) {
        music.playTone(294, music.beat(BeatFraction.Quarter))
        music.rest(music.beat(BeatFraction.Quarter))
        music.playTone(330, music.beat(BeatFraction.Quarter))
        music.rest(music.beat(BeatFraction.Quarter))
        music.playTone(349, music.beat(BeatFraction.Half))
        music.rest(music.beat(BeatFraction.Half))
        music.play(music.tonePlayable(294, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        music.rest(music.beat(BeatFraction.Half))
    }
    music.playTone(349, music.beat(BeatFraction.Quarter))
    music.rest(music.beat(BeatFraction.Quarter))
    music.playTone(494, music.beat(BeatFraction.Quarter))
    music.rest(music.beat(BeatFraction.Quarter))
    music.playTone(440, music.beat(BeatFraction.Quarter))
    music.rest(music.beat(BeatFraction.Quarter))
    music.playTone(392, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Half))
    music.playTone(494, music.beat(BeatFraction.Half))
    music.rest(music.beat(BeatFraction.Quarter))
    music.playTone(523, music.beat(BeatFraction.Double))
})
roversa.onEvent(RoversaPin.P15, RoversaEvent.Click, function () {
    obstacles2 = []
    bird2 = game.createSprite(2, 0)
    ticks2 = 0
    bird2.set(LedSpriteProperty.Blink, 300)
    playing = 1
    while (playing == 1) {
        while (obstacles2.length > 0 && obstacles2[0].get(LedSpriteProperty.Y) == 0) {
            obstacles2.removeAt(0).delete()
        }
        for (let obstacle2 of obstacles2) {
            obstacle2.change(LedSpriteProperty.Y, -1)
        }
        if (ticks2 % 3 == 0) {
            emptyObstacleY2 = randint(0, 4)
            for (let index22 = 0; index22 <= 4; index22++) {
                if (index22 != emptyObstacleY2) {
                    obstacles2.push(game.createSprite(index22, 4))
                }
            }
        }
        for (let obstacle3 of obstacles2) {
            if (obstacle3.get(LedSpriteProperty.Y) == bird2.get(LedSpriteProperty.Y) && obstacle3.get(LedSpriteProperty.X) == bird2.get(LedSpriteProperty.X)) {
                basic.showString("GAME OVER")
                // control.reset()
                playing = 0
                bird2.delete()
                for (let obs of obstacles2) {
                    obs.delete()
                }
                obstacles2 = []
                basic.clearScreen()
                basic.showString("GAME OVER")
                states.setState("Idle")
            }
        }
        ticks2 += 1
        basic.pause(1000)
    }
})
let emptyObstacleY2 = 0
let ticks2 = 0
let obstacles2: game.LedSprite[] = []
let bird2: game.LedSprite = null
let playing = 0
let wellbeing = 0
radio.setGroup(1)
wellbeing = 50
playing = 0
states.setState("Idle")
basic.showIcon(IconNames.Sad)
