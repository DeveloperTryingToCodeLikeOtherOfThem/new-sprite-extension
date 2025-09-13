interface CharacterLike {
    camera: scene.Camera
    __drawCore(camera: scene.Camera): void
}

class BaseCharacter implements CharacterLike {
    constructor() { }

    _camera: scene.Camera

    get camera(): scene.Camera {
        return this._camera
    }

    set camera(cam: scene.Camera) {
        this._camera = cam
    }

    __drawCore(camera: scene.Camera) {
        const sprite = new Sprite(img`.`)
        game.currentScene().physicsEngine.addSprite(sprite)
        sprite.__drawCore(camera)
    }
}

class Character extends BaseCharacter {
    _x: Fx8
    _y: Fx8

    private _sprite: Sprite

    /**
    * for setting the sprites x position
    */
    get x(): number {
        return Fx.toFloat(this._x)
    }

    /**
    * for setting the sprites x position
    */
    set x(v: number) {
        const sc = game.currentScene().physicsEngine
        sc.moveSprite(
            this._sprite,
            Fx8(v),
            Fx8(0)
        )
    }


    /**
    * for setting the sprites y position
    */
    get y(): number {
        return Fx.toFloat(this._y)
    }

    /**
    * for setting the sprites y position
    */
    set y(v: number) {
        const sc = game.currentScene().physicsEngine
        sc.moveSprite(
            this._sprite,
            Fx8(0),
            Fx8(v)
        )
    }


    constructor() {
        super()
        this._sprite = new Sprite(img`.`)
        const engine = game.currentScene().physicsEngine
        engine.addSprite(this._sprite)
        this._x = Fx.oneHalfFx8
        this._y = Fx.oneHalfFx8
        this.x = 0
        this.y = 0
    }

    /**
     * to destroy the sprite
     */
    destroy(s: Sprite, effect?: effects.ParticleEffect, on?: boolean, win?: boolean) {
        if (effect) {
            effect.destroy(s)
            if (on) {
                pause(2000)
                if (win) {
                    game.over(win)
                } else {
                    game.over(false)
                }
            }
        } else {
            this._sprite = s
            s.destroy()
            if (on) {
                pause(2000)
                if (win) {
                    game.over(win)
                } else {
                    game.over(false)
                }
            }
        }
    }

    /**
     * this is not meant for basic users to use,
     * this is meant for people know what they are doing can use this.
     * reccomend use create instead
     */
    __drawSprite(camera: scene.Camera) {
        this._sprite.__drawCore(camera)
    }

    setPosition(x: number, y: number) {
        this.x = x
        this.y = y

        const physicsEngine = game.currentScene().physicsEngine
        physicsEngine.moveSprite(
            this._sprite,
            Fx8(x),
            Fx8(y)
        )
    }

    isStatic(): boolean {
        return this._sprite.isStatic()
    }
}
