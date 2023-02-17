
function invSearch (id){
	for(var i in inventory){
		if(inventory[i].id == id){
			return inventory[i].amount;
		}
	}
	return 0;
}

function invSearchA (id){
	for(var i in inventory){
		if(inventory[i].id == id){
			return true;
		}
	}
	return false;
}


function has (n){
	if(invSearch(n)+1 == 0) return false;
	return true;
}

function hasEnough(item,target){
	if(invSearch(item) >=  target) return true;
	return false;
}

function canCraft (r){
	if((invSearch(r.item1) >= r.amount1) && (invSearch(r.item2) >= r.amount2))return true;
		return false;
}

function craftItem (r){
	console.log("Crafting a " + r.name+".");
	var item1 = r.item1;
	var item2 = r.item2;
	for(var i in inventory){
		if(item1 == inventory[i].id){
			inventory[i].amount -= r.amount1;
		}
		if(item2 == inventory[i].id){
			inventory[i].amount -= r.amount2;
		}
	}
	
	var dmg = Math.round((Math.random()*9) + 1);

	dmg = dmg + ((r.rarety-1)*10);

	if(r.type == 0) inventory.push(new weapon(r.subtype, r.name, dmg, r.rarety, 0, r.c));
	if(r.type == 1) inventory.push(new armor(r.subtype, r.name, dmg, r.rarety, 0, r.c));
	console.log(inventory[inventory.length-1]);
}
