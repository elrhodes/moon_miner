// JS
<script setup>
import { AppState } from './AppState.js';
import { ClickUpgrade } from './models/ClickUpgrades.js';
import { gameService } from './services/GameService.js';

const pickaxe = AppState.ClickUpgrades[0].name

function mineCheese() {
  gameService.mineCheese()
}

function minePickaxe(clickPickaxe) {
  gameService.minePickaxe(clickPickaxe)
}

</script>


// HTML
<template>
  <div>
    <img @click="mineCheese()" class="img-fluid" src="https://em-content.zobj.net/source/skype/289/mouse_1f401.png"
      alt="moon" />
    <p>{{ AppState.cheese }}</p>
  </div>

  <span>
    <button @click="minePickaxe(pickaxe)" type="button" class="btn btn-pink m-3">⛏️ Pickaxe</button>
    <button type="button" class="btn btn-danger">💣 Bomb</button>
  </span>




</template>


// styles
<style lang="scss">
@import "./assets/scss/main.scss";
</style>
