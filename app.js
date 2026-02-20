const pokemon = require('./data.js');

const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
};

/* ------------------EXERCISE 1 ------------------- */

console.log("========== EXERCISE 1 ==========");
console.log("Pokemon #59:", pokemon[58].name); // Arcanine

/* ------------------EXERCISE 2 ------------------- */

console.log("\n========== EXERCISE 2 ==========");
console.log("Initial Game Object:");
console.dir(game, { depth: null });

/* ------------------EXERCISE 3 ------------------- */

console.log("\n========== EXERCISE 3 ==========");
game.difficulty = "Medium";
console.log("Game difficulty set to:", game.difficulty);

/* ------------------EXERCISE 4 ------------------- */

console.log("\n========== EXERCISE 4 ==========");
game.party.push(pokemon[3]); // Charmander
console.log("Starter added:", game.party[0].name);

/* ------------------EXERCISE 5 ------------------- */

console.log("\n========== EXERCISE 5 ==========");
game.party.push(pokemon[58]);  // Arcanine
game.party.push(pokemon[129]); // Gyarados
game.party.push(pokemon[149]); // Mewtwo

console.log("Party after adding 3 more:");
game.party.forEach(p => console.log("-", p.name));

/* ------------------EXERCISE 6 ------------------- */

console.log("\n========== EXERCISE 6 ==========");
game.gyms.forEach(gym => {
  if (gym.difficulty < 3) {
    gym.completed = true;
  }
});
console.log("Gyms after completing difficulty < 3:");
console.log(game.gyms);

/* ------------------EXERCISE 7 ------------------- */

console.log("\n========== EXERCISE 7 ==========");
game.party.splice(0, 1, pokemon[4]); // Charmander → Charmeleon
console.log("Starter evolved into:", game.party[0].name);

/* ------------------EXERCISE 8 ------------------- */

console.log("\n========== EXERCISE 8 ==========");
console.log("Current Party:");
game.party.forEach(p => console.log(p.name));

/* ------------------EXERCISE 9 ------------------- */

console.log("\n========== EXERCISE 9 ==========");
console.log("Starter Pokémon:");
pokemon.forEach(p => {
  if (p.starter) {
    console.log("-", p.name);
  }
});

/* ------------------EXERCISE 10 ------------------- */

console.log("\n========== EXERCISE 10 ==========");
game.catchPokemon = function(pokemonObj) {
  this.party.push(pokemonObj);
};

game.catchPokemon(pokemon[24]); // Pikachu
console.log("Caught:", pokemon[24].name);
console.log("Party size:", game.party.length);

/* ------------------EXERCISE 11 -------------------- */

console.log("\n========== EXERCISE 11 ==========");
game.catchPokemon = function(pokemonObj) {
  this.party.push(pokemonObj);

  const pokeball = this.items.find(item => item.name === "pokeball");
  pokeball.quantity--;
};

game.catchPokemon(pokemon[6]); // Squirtle
console.log("Caught:", pokemon[6].name);
console.log("Items after catching:");
console.log(game.items);

/* ------------------EXERCISE 12 ------------------- */
console.log("\n========== EXERCISE 12 ==========");
game.gyms.forEach(gym => {
  if (gym.difficulty < 6) {
    gym.completed = true;
  }
});
console.log("Gyms after completing difficulty < 6:");
console.log(game.gyms);

/* ------------------EXERCISE 13 ------------------- */

console.log("\n========== EXERCISE 13 ==========");
game.gymStatus = function() {
  const gymTally = { completed: 0, incomplete: 0 };

  this.gyms.forEach(gym => {
    gym.completed ? gymTally.completed++ : gymTally.incomplete++;
  });

  console.log("Gym Status:", gymTally);
};

game.gymStatus();

/* ------------------EXERCISE 14 ------------------- */

console.log("\n========== EXERCISE 14 ==========");
game.partyCount = function() {
  return this.party.length;
};

console.log("Total Pokémon in party:", game.partyCount());

/* ------------------EXERCISE 15 ------------------- */

console.log("\n========== EXERCISE 15 ==========");
game.gyms.forEach(gym => {
  if (gym.difficulty < 8) {
    gym.completed = true;
  }
});
console.log("Gyms after completing difficulty < 8:");
console.log(game.gyms);

/* ------------------EXERCISE 16 ------------------- */

console.log("\n========== EXERCISE 16 ==========");
console.log("FINAL GAME OBJECT:");
console.dir(game, { depth: null });

/* ------------------EXERCISE 17 ------------------- */

console.log("\n========== EXERCISE 17 ==========");

// Sort descending by HP
game.party.sort((a, b) => b.hp - a.hp);

console.log("Party sorted by HP (highest first):");
game.party.forEach(p => {
  console.log(`${p.name} - HP: ${p.hp}`);
});

/* ------------------EXERCISE 18 ------------------- */

console.log("\n========== EXERCISE 18 ==========");

// Add collection property
game.collection = [];

// New catchPokemon version
game.catchPokemon = function(pokemonObj) {
  const pokeball = this.items.find(item => item.name === "pokeball");
  pokeball.quantity--;

  if (this.party.length < 6) {
    this.party.push(pokemonObj);
    console.log(`${pokemonObj.name} added to PARTY`);
  } else {
    this.collection.push(pokemonObj);
    console.log(`${pokemonObj.name} added to COLLECTION`);
  }
};

// Catch some Pokemon
game.catchPokemon(pokemon[10]);
game.catchPokemon(pokemon[20]);

console.log("Party size:", game.party.length);
console.log("Collection size:", game.collection.length);
console.log("Items:", game.items);

/* ------------------EXERCISE 19 ------------------- */

console.log("\n========== EXERCISE 19 ==========");

game.catchPokemon = function(pokemonObj) {
  const pokeball = this.items.find(item => item.name === "pokeball");

  if (pokeball.quantity <= 0) {
    console.log("Not enough pokeballs!");
    return;
  }

  pokeball.quantity--;

  if (this.party.length < 6) {
    this.party.push(pokemonObj);
    console.log(`${pokemonObj.name} added to PARTY`);
  } else {
    this.collection.push(pokemonObj);
    console.log(`${pokemonObj.name} added to COLLECTION`);
  }
};

// Force pokeballs to 0 for test
game.items.find(i => i.name === "pokeball").quantity = 0;

game.catchPokemon(pokemon[30]); // Should fail

/* ------------------EXERCISE 20 ------------------- */

console.log("\n========== EXERCISE 20 ==========");

game.catchPokemon = function(pokemonName) {
  const foundPokemon = pokemon.find(p => 
    p.name.toLowerCase() === pokemonName.toLowerCase()
  );

  if (!foundPokemon) {
    console.log("That Pokémon does not exist!");
    return;
  }

  const pokeball = this.items.find(item => item.name === "pokeball");

  if (pokeball.quantity <= 0) {
    console.log("Not enough pokeballs!");
    return;
  }

  pokeball.quantity--;

  if (this.party.length < 6) {
    this.party.push(foundPokemon);
    console.log(`${foundPokemon.name} added to PARTY`);
  } else {
    this.collection.push(foundPokemon);
    console.log(`${foundPokemon.name} added to COLLECTION`);
  }
};

// Reset pokeballs
game.items.find(i => i.name === "pokeball").quantity = 5;

game.catchPokemon("PiKaChu"); // Should work
game.catchPokemon("FakeMon"); // Should fail

/* ------------------EXERCISE 21 ------------------- */

console.log("\n========== EXERCISE 21 ==========");

const pokemonByType = {};

pokemon.forEach(p => {
  if (!pokemonByType[p.type]) {
    pokemonByType[p.type] = [];
  }
  pokemonByType[p.type].push(p);
});

console.dir(pokemonByType, { depth: null });