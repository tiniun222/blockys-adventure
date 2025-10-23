enum ActionKind {
    Walking,
    Idle,
    Jumping,
    Taking_too_long
}
namespace SpriteKind {
    export const Boss = SpriteKind.create()
    export const Npc = SpriteKind.create()
    export const Projectile2 = SpriteKind.create()
    export const Proyectile3 = SpriteKind.create()
    export const Hugo = SpriteKind.create()
    export const Item = SpriteKind.create()
    export const Item_2 = SpriteKind.create()
    export const The_knight = SpriteKind.create()
    export const Proyectile4 = SpriteKind.create()
    export const Knight_proyectile_1 = SpriteKind.create()
    export const Sofa = SpriteKind.create()
    export const Nig = SpriteKind.create()
    export const Nig_bullet = SpriteKind.create()
    export const Aimbot = SpriteKind.create()
}
namespace StatusBarKind {
    export const Knight_healt = StatusBarKind.create()
    export const Nig_heal = StatusBarKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico15`, function (sprite, location) {
    Chat_3 = sprites.create(assets.image`Chat_3`, SpriteKind.Npc)
    Chat_3.setPosition(54, 25)
    Chat_3.sayText("Entra para tienda -P", 2000, false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Sofa, function (sprite, otherSprite) {
    mySprite.sayText("Un sofá.", 1000, false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Item, function (sprite, otherSprite) {
    music.play(music.createSoundEffect(WaveShape.Square, 2915, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
    sprites.destroy(mySprite7)
    sprites.destroy(mySprite8)
    statusbar3.max = 15
    statusbar3.value += 15
    statusbar3.setColor(9, 8)
    mySprite.setStayInScreen(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorClosedEast, function (sprite, location) {
    mySprite.setPosition(50, 58)
    pause(100)
    tiles.setCurrentTilemap(tilemap`nivel1`)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark4, function (sprite, location) {
    mySprite4.sayText("El Tiene a mi hermano..", 2000, false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenSouth, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel11`)
    sprites.destroy(mySprite7)
    sprites.destroy(mySprite8)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico36`, function (sprite, location) {
    sprites.destroy(myEnemy)
    sprites.destroy(Myenemy2)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Nig_bullet, function (sprite, otherSprite) {
    statusbar3.value += -3
    pause(1000)
})
sprites.onOverlap(SpriteKind.Boss, SpriteKind.Player, function (sprite, otherSprite) {
    pause(1000)
    statusbar3.value += -1
    pause(1000)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDarkDiamond, function (sprite, location) {
    Chat_2 = sprites.create(assets.image`Chat_2`, SpriteKind.Npc)
    Chat_2.setPosition(86, 50)
    Chat_2.sayText("ASÍ QUE HAS VENIDO..", 2000, false)
    mySprite.setPosition(1000, 0)
    mySprite2.setPosition(1000, 0)
    tiles.setCurrentTilemap(tilemap`nivel5`)
    pause(100)
    statusbar = statusbars.create(50, 4, StatusBarKind.EnemyHealth)
    statusbar.setColor(7, 2, 2)
    statusbar.max = 50
    statusbar.attachToSprite(mySprite3)
    statusbar.positionDirection(CollisionDirection.Bottom)
    statusbar.setLabel("YKCOLB")
    mySprite3.setPosition(90, 30)
    mySprite3.setVelocity(-100, 0)
    mySprite3.setStayInScreen(true)
    mySprite3.setBounceOnWall(true)
    mySprite.setPosition(83, 101)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico33`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel19`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico34`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel18`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico19`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel21`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Aimbot, function (sprite, otherSprite) {
    sprites.destroy(Aimbot)
    statusbar3.value += -1
})
sprites.onOverlap(SpriteKind.Nig, SpriteKind.Player, function (sprite, otherSprite) {
    statusbar3.max += 5
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Aimbot, function (sprite, otherSprite) {
    sprites.destroy(Aimbot)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico29`, function (sprite, location) {
    mySprite.setPosition(29, 66)
    tiles.setCurrentTilemap(tilemap`nivel16`)
    mySprite10.setPosition(130, 54)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico6`, function (sprite, location) {
    Chat_1 = sprites.create(assets.image`Chat_1`, SpriteKind.Npc)
    Chat_1.setPosition(114, 54)
    Chat_1.sayText("Nota:Entra si crees que puedes -YLCOLB", 2500, false)
    animation.runImageAnimation(
    mySprite,
    assets.animation`Asking`,
    500,
    false
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Proyectile3, function (sprite, otherSprite) {
    info.changeLifeBy(-3)
    animation.runImageAnimation(
    mySprite,
    assets.animation`Dame`,
    500,
    false
    )
    mySprite.sayText("Ouch!", 1500, false)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    Proyectile1 = sprites.createProjectileFromSprite(assets.image`Atack_1`, mySprite, 0, -50)
    Proyectile1.setKind(SpriteKind.Projectile)
    pause(1500)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Dash`,
    300,
    false
    )
    pause(300)
    controller.moveSprite(mySprite, 400, 400)
    pause(200)
    controller.moveSprite(mySprite, 100, 100)
})
info.onCountdownEnd(function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Nig_defeat`,
    200,
    false
    )
    tiles.setCurrentTilemap(tilemap`nivel1`)
    mySprite12.setPosition(10000000000, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Item_2, function (sprite, otherSprite) {
    music.play(music.createSoundEffect(WaveShape.Sawtooth, 2827, 0, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
    sprites.destroy(mySprite8)
    sprites.destroy(mySprite7)
    mySprite.setStayInScreen(false)
    statusbar3.value = 10
    statusbar3.setColor(7, 2)
})
statusbars.onZero(StatusBarKind.EnemyHealth, function (status) {
    mySprite3.setVelocity(0, 0)
    mySprite3.setStayInScreen(false)
    mySprite3.setBounceOnWall(false)
    mySprite3.setPosition(134, 19)
    animation.runImageAnimation(
    mySprite3,
    assets.animation`Escape`,
    300,
    false
    )
    pause(100)
    tiles.setCurrentTilemap(tilemap`nivel0`)
    sprites.destroy(statusbar)
    mySprite9 = sprites.create(assets.image`Blue_circly`, SpriteKind.Npc)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    mySprite.setPosition(54, 54)
    pause(100)
    tiles.setCurrentTilemap(tilemap`nivel7`)
    Statusbar2.value += 2
})
statusbars.onZero(StatusBarKind.Health, function (status) {
    controller.moveSprite(mySprite, 0, 0)
    animation.runImageAnimation(
    mySprite,
    assets.animation`Die`,
    500,
    false
    )
    pause(2000)
    game.splash("Parece que has conocido tu final..")
    game.splash("Pero..")
    game.splash("Volverás al reino de las tinieblas?")
    pause(2000)
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico39`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel1`)
    Minimap = textsprite.create("Mundo 1")
    Minimap.setPosition(20, 3)
    Minimap.setIcon(assets.image`Map_1`)
    Minimap.setOutline(1, 6)
})
statusbars.onZero(StatusBarKind.Knight_healt, function (status) {
    animation.runImageAnimation(
    mySprite10,
    assets.animation`Portal`,
    500,
    false
    )
    pause(3000)
    mySprite10.setPosition(10000000, 0)
    tiles.setCurrentTilemap(tilemap`nivel17`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Knight_proyectile_1, function (sprite, otherSprite) {
    sprites.destroy(Proyectile4)
    pause(200)
    statusbar3.value += -1
    Statusbar2.value += 2
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico9`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel6`)
    mySprite6 = sprites.create(assets.image`Hugo`, SpriteKind.Hugo)
    sprites.destroy(mySprite5)
    mySprite6.setPosition(72, 18)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile2, function (sprite, otherSprite) {
    statusbar3.value += -1
    sprites.destroy(projectile2)
    animation.runImageAnimation(
    mySprite,
    assets.animation`Damage`,
    500,
    false
    )
    pause(2000)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.The_knight, function (sprite, otherSprite) {
    mySprite10.setVelocity(0, 0)
    animation.runImageAnimation(
    mySprite10,
    assets.animation`Knight`,
    500,
    false
    )
    statusbar3.value += -2
    pause(1000)
    mySprite10.setVelocity(50, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Hugo, function (sprite, otherSprite) {
    mySprite6.sayText("Segarro?", 2000, false)
    pause(1500)
    statusbar3.value += -1
    pause(1500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico8`, function (sprite, location) {
    mySprite.setPosition(71, 25)
    pause(100)
    tiles.setCurrentTilemap(tilemap`nivel1`)
    sprites.destroy(mySprite6)
})
scene.onOverlapTile(SpriteKind.Player, sprites.builtin.field1, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel22`)
})
scene.onOverlapTile(SpriteKind.Projectile, assets.tile`miMosaico12`, function (sprite, location) {
    mySprite5.sayText("Activadando..")
    animation.runImageAnimation(
    mySprite5,
    assets.animation`Easter_egg`,
    700,
    false
    )
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark1, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel1`)
    mySprite.setPosition(80, 104)
    sprites.destroy(mySprite11)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark5, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel3`)
    mySprite.setPosition(76, 24)
    mySprite11 = sprites.create(assets.image`Sofa`, SpriteKind.Sofa)
    mySprite11.setPosition(28, 56)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico32`, function (sprite, location) {
    game.splash("BLOCKYS ADVENTURE")
    game.splash("Final de mundo 1")
    tiles.setCurrentTilemap(tilemap`nivel18`)
    animation.runImageAnimation(
    myEnemy,
    assets.animation`Enemy`,
    500,
    false
    )
    animation.runImageAnimation(
    Myenemy2,
    assets.animation`2_enemy`,
    500,
    false
    )
})
scene.onOverlapTile(SpriteKind.Enemy, assets.tile`transparency16`, function (sprite, location) {
    sprites.destroy(myEnemy, effects.fire, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico31`, function (sprite, location) {
    mySprite.sayText("Pone knight.", 1000, false)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Hugo, function (sprite, otherSprite) {
    tiles.setCurrentTilemap(tilemap`nivel8`)
    info.startCountdown(60)
    mySprite.setPosition(73, 93)
    sprites.destroy(mySprite6, effects.blizzard, 500)
    mySprite12.setPosition(114, 22)
    mySprite12.setVelocity(0, 50)
    statusbar4 = statusbars.create(10, 4, StatusBarKind.Nig_heal)
    statusbar4.attachToSprite(mySprite12)
    statusbar4.positionDirection(CollisionDirection.Bottom)
    statusbar4.setLabel("Negro supremo")
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.The_knight, function (sprite, otherSprite) {
    sprites.destroy(Proyectile1)
    animation.runImageAnimation(
    mySprite10,
    assets.animation`Knight`,
    500,
    false
    )
    mySprite10.setPosition(110, 77)
    pause(1000)
    mySprite10.setPosition(83, 36)
    Statusbar2.value += -1
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenWest, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel4`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico37`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel18`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico27`, function (sprite, location) {
    mySprite7.sayText("Aumenta tu HP Máximo de 10->15", 1000, false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel23`)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    mySprite.setPosition(60, 46)
    pause(100)
    mySprite5 = sprites.create(assets.image`Pc`, SpriteKind.Npc)
    mySprite5.setPosition(70, 20)
    tiles.setCurrentTilemap(tilemap`nivel9`)
    sprites.destroy(mySprite6)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark2, function (sprite, location) {
    mySprite.setPosition(80, 73)
    pause(100)
    mySprite6 = sprites.create(assets.image`Hugo_1`, SpriteKind.Hugo)
    mySprite6.setPosition(72, 18)
    tiles.setCurrentTilemap(tilemap`nivel6`)
})
sprites.onOverlap(SpriteKind.Boss, SpriteKind.Projectile, function (sprite, otherSprite) {
    sprites.destroy(Proyectile1)
    pause(1000)
    statusbar.value += -1
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico28`, function (sprite, location) {
    mySprite8.sayText("Te permite meterte a lugares que no deberias", 1000, false)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenNorth, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel12`)
    mySprite.setPosition(78, 92)
    Chat_4 = sprites.create(assets.image`Chat_4`, SpriteKind.Npc)
    Chat_4.sayText("Bienvenido de vuelta!Soy en vendedor pero por derrotar a ese bloque todo lo que quieras de aquí será tuyo", 2000, false)
    Chat_4.setPosition(48, 70)
    mySprite7 = sprites.create(assets.image`Item_1`, SpriteKind.Item)
    mySprite7.setPosition(55, 54)
    mySprite8 = sprites.create(assets.image`Item_2`, SpriteKind.Item_2)
    mySprite8.setPosition(113, 55)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(myEnemy)
    sprites.destroy(Myenemy2)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairSouth, function (sprite, location) {
    animation.runImageAnimation(
    mySprite10,
    assets.animation`Block`,
    700,
    false
    )
    Statusbar2 = statusbars.create(20, 4, StatusBarKind.Knight_healt)
    Statusbar2.max = 20
    Statusbar2.value += 20
    Statusbar2.attachToSprite(mySprite10)
    Statusbar2.setLabel("The knight")
    Statusbar2.positionDirection(CollisionDirection.Top)
    Statusbar2.setColor(15, 1)
    sprites.destroy(mySprite9)
    mySprite4.setKind(SpriteKind.Proyectile4)
    tiles.setCurrentTilemap(tilemap`nivel15`)
    mySprite.setPosition(77, 88)
    mySprite10.setPosition(83, 36)
    mySprite10.setBounceOnWall(true)
    mySprite10.setVelocity(50, 0)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.floorDark3, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`nivel11`)
    Minimap.setIcon(assets.image`Minimap_2`)
    mySprite9.follow(mySprite, 50)
    mySprite9.sayText("Vamos BLOCKY!Yo te seguire", 2000, false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    statusbar3.value += -1
    myEnemy.setPosition(10000000, 0)
    Myenemy2.setPosition(100000, 0)
    animation.runImageAnimation(
    mySprite,
    assets.animation`Damage`,
    500,
    false
    )
})
let Knight_bullet: Sprite = null
let Nig_bullet: Sprite = null
let Chat_4: Sprite = null
let statusbar4: StatusBarSprite = null
let mySprite11: Sprite = null
let projectile2: Sprite = null
let mySprite5: Sprite = null
let mySprite6: Sprite = null
let Proyectile4: Sprite = null
let Minimap: TextSprite = null
let Statusbar2: StatusBarSprite = null
let mySprite9: Sprite = null
let Proyectile1: Sprite = null
let Chat_1: Sprite = null
let Aimbot: Sprite = null
let statusbar: StatusBarSprite = null
let Chat_2: Sprite = null
let mySprite8: Sprite = null
let mySprite7: Sprite = null
let Chat_3: Sprite = null
let mySprite12: Sprite = null
let mySprite10: Sprite = null
let mySprite3: Sprite = null
let Myenemy2: Sprite = null
let myEnemy: Sprite = null
let mySprite4: Sprite = null
let mySprite2: Sprite = null
let statusbar3: StatusBarSprite = null
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`Menu`)
mySprite = sprites.create(assets.image`Blocky`, SpriteKind.Player)
statusbar3 = statusbars.create(15, 4, StatusBarKind.Health)
statusbar3.max = 10
statusbar3.setColor(7, 2, 7)
statusbar3.attachToSprite(mySprite)
statusbar3.positionDirection(CollisionDirection.Top)
statusbar3.setLabel("HP")
mySprite.setStayInScreen(true)
mySprite.setPosition(40, 44)
controller.moveSprite(mySprite)
mySprite2 = sprites.create(assets.image`Chat`, SpriteKind.Npc)
mySprite4 = sprites.create(assets.image`Chat_0`, SpriteKind.Player)
mySprite4.setPosition(49, 99)
mySprite.x += 0
mySprite2.setPosition(124, 64)
myEnemy = sprites.create(assets.image`Enemy_phase_1`, SpriteKind.Enemy)
Myenemy2 = sprites.create(assets.image`Enemy_phase_1`, SpriteKind.Enemy)
myEnemy.setPosition(1000000, 0)
Myenemy2.setPosition(1000000000000, 0)
mySprite3 = sprites.create(assets.image`Boss_1`, SpriteKind.Boss)
mySprite3.setPosition(100000000, 0)
mySprite10 = sprites.create(assets.image`Side_knight`, SpriteKind.The_knight)
mySprite10.setPosition(10000000, 0)
mySprite12 = sprites.create(assets.image`miImagen`, SpriteKind.Nig)
mySprite12.setPosition(100000000, 0)
mySprite12.setBounceOnWall(true)
game.onUpdateInterval(15000, function () {
    Myenemy2.follow(mySprite, 29)
    Myenemy2.setPosition(146, 52)
})
game.onUpdateInterval(15000, function () {
    myEnemy.setPosition(146, 52)
    myEnemy.follow(mySprite, 29)
})
game.onUpdateInterval(700, function () {
    Proyectile4 = sprites.createProjectileFromSprite(assets.image`Knight_attack`, mySprite10, 0, 50)
    Proyectile4.setKind(SpriteKind.Knight_proyectile_1)
})
game.onUpdateInterval(27000, function () {
    myEnemy.setPosition(1000000, 0)
    Myenemy2.setPosition(100000000, 0)
})
game.onUpdateInterval(70000, function () {
    animation.runImageAnimation(
    mySprite,
    assets.animation`Blink_anim`,
    300,
    false
    )
})
game.onUpdateInterval(1500, function () {
    projectile2 = sprites.createProjectileFromSprite(assets.image`Boss_stage_1`, mySprite3, 0, 50)
    projectile2.setKind(SpriteKind.Projectile2)
})
game.onUpdateInterval(500, function () {
    Nig_bullet = sprites.createProjectileFromSprite(assets.image`Nig_bullet`, mySprite12, -50, 0)
    Nig_bullet.setKind(SpriteKind.Nig_bullet)
})
game.onUpdateInterval(8000, function () {
    Knight_bullet = sprites.createProjectileFromSprite(assets.image`Sword`, mySprite10, 50, 50)
    Knight_bullet.setKind(SpriteKind.Knight_proyectile_1)
})
game.onUpdateInterval(10000, function () {
    Aimbot = sprites.createProjectileFromSprite(assets.image`Aimbot`, mySprite12, -50, 0)
    Aimbot.follow(mySprite, 20)
    Aimbot.setKind(SpriteKind.Aimbot)
})
