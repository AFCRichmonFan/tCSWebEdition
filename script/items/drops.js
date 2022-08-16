//truly the master item list for the game!

//
//TODO add every item
//
var itemData = [
	["Fabric",0],
	["Hide",0],
	["Earwax",0],
	["Bat Wing",0],
	["Rock",0],
	["Scrap Metal",0],
	["Goblin Tooth",0],
]

console.log(itemData[0][0]);

function dropLoot () {
	console.log("dropping loot for x enemies: " + enemies.length);
	for(var i in enemies){
		for(var d in enemies[i].og.drops){
			var dropTry = enemies[i].og.drops[d];
			var chance = Math.random()*100;
			if(chance < dropTry.chance){
				console.log("dropped loot#: " + dropTry.itemID);
				rewards.push(new item(dropTry.itemID,0,dropTry.name,0));
			}

		}
	}
	console.log(rewards);
	for(var i in rewards){
		var added = false;
		for(var f in inventory){
			if(inventory[f].enchantment == undefined && rewards[i].id == inventory[f].id){
				inventory[f].amount ++;
				added = true;
			}
		}
		if(!added){
			console.log(rewards[i].id);
			inventory.push(new item(rewards[i].id,itemData[rewards[i].id][1],itemData[rewards[i].id][0],1));
		}
	}

	console.log(inventory);

	if(rewards.length == 0) console.log("No loot this time. try again!");
}

class dropRate{
	constructor(id,c,r,n="Item"){
		this.itemID = id;
		this.chance = c;
		this.name = n;
		this.rarety = r;
	}
}
