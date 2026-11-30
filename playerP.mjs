
import { state } from './state.mjs'
import { keyArray } from './inputL.mjs'
import { hasMoved, playerMoved } from './gamel.mjs'
import { Map, tileCoords, tilesPrinted } from './map.mjs'



export class Player {
        constructor(game) {
         this.game = game
         this.keys = this.game.keys
         this.sprite = document.getElementById("player")
        }

    draw(context){
        if(!tileCoords || tileCoords.length === 0){
            return
        }
        
        context.drawImage(this.sprite, tileCoords[playerMoved].x, tileCoords[playerMoved].y, 150, 150)
    }

    update(context){
        console.log(keyArray)

        }
   
    }

