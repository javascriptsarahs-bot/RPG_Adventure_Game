
const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ==================================================
// GAME SETTINGS (DO NOT MODIFY)
// ==================================================

const MONSTER_ATTACK_INTERVAL = 180000;
const MENU_DELAY = 3000;

let gameOver = false;
let waitingForMenu = false;
let monsterTimer = null;
let menuTimer = null;

// ==================================================
// PART 1: CREATE THE PLAYER OBJECT
// ==================================================

// TODO:
// Create a player object with:
//
// Properties:
// name, hp, maxHp, gold, attackPower
//
// Nested object:
// inventory (potion: 3)
//
// Methods:
// attack(target)
// heal()
// showStatus()
// buyPotion()
//
// Use "this" to access the player's properties.

const player = {

};


// ==================================================
// PART 2: CREATE THE MONSTER OBJECT
// ==================================================

// TODO:
// Create a monster object with:
//
// Properties:
// name, hp, attackPower
//
// Method:
// attack(target)
//
// The monster should reduce the target's HP.
// HP must never go below 0.

const monster = {

};


// ==================================================
// GAME ENGINE (DO NOT MODIFY)
// ==================================================

function endGame(message) {
  if (gameOver) return;

  gameOver = true;

  clearInterval(monsterTimer);
  clearTimeout(menuTimer);

  console.log(`\n${message}`);
  console.log("===== GAME OVER =====");

  rl.close();
}

function showMenu() {
  if (gameOver) return;

  waitingForMenu = false;

  console.log("\n================================");
  console.log("        RPG ADVENTURE");
  console.log("================================");
  console.log("1. Attack Monster");
  console.log("2. Use Potion");
  console.log("3. View Status");
  console.log("4. Buy Potion (30 Gold)");
  console.log("5. View Inventory");
  console.log("6. Exit");
  console.log("================================");
  console.log("Choose an option:");
}

function returnToMenu() {
  if (gameOver) return;

  waitingForMenu = true;

  console.log("\nReturning to main menu in 3 seconds...");

  menuTimer = setTimeout(function() {
    if (gameOver) return;
    showMenu();
  }, MENU_DELAY);
}

function startMonsterAttack() {
  monsterTimer = setInterval(function() {
    if (gameOver) return;

    monster.attack(player);

    if (player.hp <= 0) {
      endGame("You were defeated!");
    } else if (!waitingForMenu) {
      console.log("\nThe monster is still attacking!");
      console.log("Choose an option:");
    }
  }, MONSTER_ATTACK_INTERVAL);
}

// ==================================================
// PART 3: COMPLETE THE PLAYER ACTIONS
// ==================================================

// TODO:
// Complete the switch statement.
//
// 1. Attack the monster.
//    If the monster dies, reward 50 gold
//    and end the game.
//
// 2. Use a potion.
//
// 3. Show player status.
//
// 4. Buy a potion.
//
// 5. Display the inventory.
//
// 6. Exit the game.

function handleChoice(choice) {
  if (gameOver) return;

  if (waitingForMenu) {
    console.log("Please wait for the main menu...");
    return;
  }

  switch (choice.trim()) {

    case "1":
      // TODO: Attack monster
      break;

    case "2":
      // TODO: Use potion
      break;

    case "3":
      // TODO: Show player status
      break;

    case "4":
      // TODO: Buy potion
      break;

    case "5":
      // TODO: Display inventory
      break;

    case "6":
      // TODO: Exit game
      return;

    default:
      console.log("\nInvalid option!");
  }

  returnToMenu();
}

// ==================================================
// START GAME (DO NOT MODIFY)
// ==================================================

rl.on("line", handleChoice);

console.log("================================");
console.log("     WELCOME TO RPG ADVENTURE");
console.log("================================");
console.log("A Goblin appears!");
console.log("The Goblin attacks every 3 minutes.");
console.log("Prepare for battle!");

showMenu();
startMonsterAttack();
