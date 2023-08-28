
function runAI(entity){
		var ehp = 0;
		var tries = 0;
	var clear = true;
	if(entity.team == 0){
		while(ehp <=0){
			tries ++;
			var tar = random(enemies);
			ehp = tar.hp;
			if(tries > 5) {ehp = 5;clear = false;}
		}
	} else{
		tar = combatHero;

		/*
		while(ehp <= 0){
			tries ++;
		switch(round(random(1,2))){
			case 1: 
				var tar = combatHero;
				ehp = tar.hp;
			break; 
			case 2:
				var tar = sideHero1;
				ehp = tar.hp;
			break;
		}
			if(tries > 5) {ehp = 5;tar = true;}
		}\
		*/
		
	}
	if(clear){
	unsortedTurnOrder.push(new turnImput(
		1,entity,tar,
	entity.name + " attacks " + tar.name));
	console.log(entity.name + " attacks " + tar.name);
	} else {
	unsortedTurnOrder.push(new turnImput(
		0,entity,tar,
	entity.name + " attacks " + tar.name));
	console.log(entity.name + " attacks " + tar.name);

	}
}
