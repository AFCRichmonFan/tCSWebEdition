
//sets up battle varaibles based on mx+my
function generateBattle(){
	setBattleVars();
	
	hero = heroData[heroSquad[0]];
	
	soundSystem.PAUSE(newTile.sfx);

	soundSystem.PLAY('Battle');

	soundSystem.RESTART('Battle');

	//chooses battle out of the random ones avalable
	var battleNeeded = calculatePartyLevel();

	if (battleNeeded > newTile.max) battleNeeded = newTile.max;
	if (battleNeeded < newTile.min) battleNeeded = newTile.min;

	var areaBattles = battleTemplates[battleNeeded-1];
	
	if(areaBattles == undefined){
		/*while(areaBattles = undefined){
			var i = 0;
			areaBattles = battleTemplates[battleNeeded-1-i];
			i++;
		}*/
		areaBattles = battleTemplates[1];
	}

	battleChosen = Math.round(Math.random()*(areaBattles.length-1));
	battleInfo = areaBattles[battleChosen];
	
	for(var i in battleInfo){
		e = battleInfo[i];
		enemies.push(new combatEntity(e,1));
	}

	combatHero = new combatEntity(heroData[heroSquad[0]], 0);
	
		console.log(combatHero.og.wpn);
	if(combatHero.og.wpn.enchantment != 0){
		en = combatHero.og.wpn.enchantment;
		for(var i in en.blocks){
			combatHero.effects.push(new effect(en.blocks[i].type-1,en.name,en.blocks[i].p1,-1,(en.blocks[i].type) ));
		}
	}

	if(heroSquad[1] != -1){
		sideHero1 = new combatEntity(heroData[heroSquad[1]],0);
	}
	
	if(heroSquad[2] != -1 ){
		sideHero2 = new combatEntity(heroData[heroSquad[2]],0);
	}
	
	loadBattleGui();

	
}
function setBattleVars() {
	combatPhase = 0;
	combatImput = 0;
	batteHero = 0;
	sideHero1 = 1;
	sideHero2 = 2;
	enemies = [];
	unsortedTurnOrder = [];
	sortedTurnOrder = [];
	rewards = [];
	combatIDcount = 0;
}

class turnImput{
	constructor(t,e,tg,m,md=0){
		this.type = t;
		this.entity = e;
		this.target = tg;
		this.spd = e.spd;
		this.spd -= md;
		this.msg = m;
	}
}

class combatEntity {
	constructor(entity,team=0){
		var mod = 0;
		if(team==1){
			mod = Math.round(Math.random()*4)-2;
			mod = constrain(mod,0,51);
		}
		this.level = entity.level + mod;
		this.name = entity.name;
		this.sprite = entity.sprite;
		this.atk = entity.Attack(mod);
		this.def = entity.Defence(mod);
		this.spd = entity.Speed(mod);
		this.hp = entity.Health(mod);
		this.hpMax = this.hp;
		this.effects = [];
		this.ability1 = entity.ability1;
		this.ability2 = entity.ability2;
		this.ab1Cool = 0;
		this.ab2Cool = 0;
		this.team = team;
		this.tactic = entity.tactic;
		this.xp = entity.xp + 100*mod;
		this.og = entity;
		this.abCooldown = 0;
	}
	
	applyPotion (potion){
		this.effects.push(new effect(potion.type,potion.name,potion.power,potion.length,potion.type));
	}
}

function dmgChecks() {

	//makes sure we are below max hp (for healing)
	if(currentTurn.target.hp > currentTurn.target.hpMax) {
		currentTurn.target.hp = currentTurn.target.hpMax
	}

	//searches for overwatch
	if(effectSearch(18,currentTurn.target) != 0){
		console.log("overwatch activated!");
		currentTurn.entity.hp -= dmg * effectSearch(18,currentTurn.target);
	}

	//makes sure the target's health is rounded
	currentTurn.target.hp = Math.round(currentTurn.target.hp);
}

class effect {
	constructor(t,n,p,m,s){
		this.type = t;
		this.name = n;
		this.power = p;
		this.time = m;
		this.sprite = s;
	}
}

function effectSearch(type,entity){
	var number = 0;
	for (var i in entity.effects){
		e = entity.effects[i];
		var match = (e.type==type);
		
		if(match){
		switch(e.type) {
			case 0,1,2:
				number += e.power;
				break;
		}//switch end
		}
	}
	return number;
}

