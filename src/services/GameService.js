import { AppState } from "@/AppState.js"

class GameService {

    mineCheese() {
        AppState.cheese += 1

    }


    minePickaxe(clickPickaxe) {
        console.log('ClickUpgrade:', AppState.ClickUpgrades);
        console.log(clickPickaxe);


        const pickaxe = AppState.
            ClickUpgrades.find((pickaxe) => pickaxe.name == clickPickaxe)
        if (!pickaxe) {
            console.error('⚠️ No pickaxe found with name', clickPickaxe)
            return
        }
        const cheese = AppState.cheese
        console.log('pickaxe', (pickaxe.damage))
        console.log('cheese', (cheese));

        let pickaxeDamage = (AppState.cheese -= pickaxe.damage)

        console.log(pickaxeDamage);


    }

}

export const gameService = new GameService()