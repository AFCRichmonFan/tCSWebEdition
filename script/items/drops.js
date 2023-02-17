//truly the master item list for the game!

function dropLoot () {
	console.log("dropping loot for x enemies: " + enemies.length);
	for(var i in enemies){
		for(var d in enemies[i].og.drops){
			var dropTry = enemies[i].og.drops[d];
			var chance = Math.random()*100;
			if(chance < dropTry.chance){
				console.log("dropped loot#: " + dropTry.itemID);
	
				if(dropTry.item == 'item'){
					rewards.push(new item(dropTry.itemID,0,itemData[dropTry.itemID][0],0));
				} else if (dropTry.type == 'weapon') {
					rewards.push(item);
				}
	
			}

		}
	}
	console.log(rewards);
	for(var i in rewards){
		var itemr = rewards[i];
		var added = false;
		for(var f in inventory){
			if(inventory[f].enchantment == undefined && rewards[i].id == inventory[f].id){
				inventory[f].amount ++;
				added = true;
			}
		}
		if(!added){
			console.log(rewards[i].id);

			if(typeOf(itemr != 'item')){
				inventory.push(itemr);
			}

				/*
			inventory.push(new item(
				
				rewards[i].id, //id
				//'new item',
				itemData[rewards[i].id][1], //name
				itemData[rewards[i].id][0], //type
				1 //rarety
			));
			*/
		}
	}

	console.log(inventory);

	if(rewards.length == 0) console.log("No loot this time. try again!");
}

class dropRate{
	constructor(id,c,it='item'){
		this.itemID = id;
		this.chance = c;
		this.item = it;
		//this.type = ty;
	}
}
