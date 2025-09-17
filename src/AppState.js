import { reactive } from 'vue'
import { ClickUpgrade } from './models/ClickUpgrades.js'
import { AutoUpgrade } from './models/AutoUpgrades.js'

// NOTE AppState is a reactive object to contain app level data
export const AppState = reactive({

  cheese: 0,
  /**@type {ClickUpgrade[]} */
  ClickUpgrades: [
    new ClickUpgrade({
      name: 'pickaxe',
      price: 10,
      damage: 5
    }),
    new ClickUpgrade({
      name: 'bomb',
      price: 15,
      damage: 10
    })
  ],
  /**@type {AutoUpgrade[]} */
  AutoUpgrades: [
    new AutoUpgrade({
      name: 'mice',
      price: 50,
      damage: 100
    }),
    new AutoUpgrade({
      name: 'aliens',
      price: 100,
      damage: 150
    })
  ],

  /**@type {import('@bcwdev/auth0provider-client').Identity} */
  identity: null,
  /** @type {import('./models/Account.js').Account} user info from the database*/
  account: null
})

