function pick (max){
	var roll =Math.round(Math.random() * max);

	console.log('picking enemy. Got ' + roll);

	return roll;
}

//sets up battle varaibles based on mx+my
function generateBattle(){
	xVelo = 0;
	yVelo = 0;

  keyImput.left = false;
  keyImput.right = false;
  keyImput.up = false;
  keyImput.down = false;


	setBattleVars();
	
	hero = heroData[heroSquad[0]];
	
	soundSystem.PAUSE(newTile.sfx);

	soundSystem.PLAY('Battle');

	soundSystem.RESTART('Battle');

	//chooses battle out of the random ones avalable
	battleNeeded = calculatePartyLevel();

	//confines battle level to tile's min/max
	if (battleNeeded > newTile.max) battleNeeded = newTile.max;
	if (battleNeeded < newTile.min) battleNeeded = newTile.min;

	var roaster = roasters[newTile.roaster];

	//add a single enemy
	enemies.push(new combatEntity( roaster[pick(roaster.length - 1)],1));


	if(Math.random() < 0.5){
		//add a second enemy
		enemies.push(new combatEntity( roaster[pick(roaster.length - 1)],1));
		
		if(Math.random() < 0.5){
			//add a third enemy
			enemies.push(new combatEntity( roaster[pick(roaster.length - 1)],1));
		}
	}
	console.log(enemies);

	combatHero = new combatEntity(heroData[heroSquad[0]], 0);
	
		console.log(combatHero.og.wpn);
	if(combatHero.og.wpn.enchantment != 0){
		en = combatHero.og.wpn.enchantment;
		for(var i in en.blocks){
			combatHero.effects.push(new effect(en.blocks[i].type-1,en.name,en.blocks[i].p1,-1,(en.blocks[i].type) ));
		}
	}

	if(heroSquad[1] != -1){
		//sideHero1 = new combatEntity(heroData[heroSquad[1]],0);
	}
	
	if(heroSquad[2] != -1 ){
		//sideHero2 = new combatEntity(heroData[heroSquad[2]],0);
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
			mod = Math.round(Math.random() * 3) - 2;
			mod = constrain(mod,0,51);
      entity.encountered = true;
		}
		this.level =  battleNeeded + mod;
		this.name = entity.name;
		this.sprite = entity.sprite;
		this.tick = 0;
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

function actionSelection(action){
	clearButtons();
	loadBattleStats();
	switch(action){
		//back out of combat (testing, not present in final verson)
		case 1:
			combatImput = 1; //user selected attack
			targetType = 1; //by default this is a single enemy attack
			break;
		
			//weapon ability
		case 2: 
			if(combatHero.abCooldown == 0){
				Ability = abilityList[combatHero.og.wpn.ability];
				targetType = Ability.targetType;
				combatImput = 2;
				break;
			}

		case 3: 
			//combat ability 
			if(combatHero.ab1Cool == 0){
				Ability = abilityList[combatHero.ability1];
				targetType = Ability.targetType;
				combatImput = 3;
				
			}

			break;

		case 6: //try to run from combat
			
		combatImput = 6; //all we need is to run
		targetType = 4; //team target
			break;
		}
}

//makes sure the user's target is legal based on their selected action
function checkTargetSelection(type){
		if(type == 0 && (imput == 7)) return true; //self target

		if((type == 1 || type == 3) && bc([10,11,12])) return true; //enemy target

		if((type == 2 || type == 5) && bc([8,9])) return true; //single teammate target
		
		if(type == 4 && bc([7,8,9])) return true; //hero team target

		if(imput == 1) {
			combatPhase = 0;
			clearButtons();
			loadBattleGui();
		}

		return false;
}

//adds a turn to the turn order when the player has selected an action and target
function addTurn(type){
	
	//switch to AI stage
	combatPhase=2;
	
	//add the user's turn
	switch (type) {
		case 1: //attack

		//grab the enemy that the hero is attacking
		var enemyID = imput - 10;

		//add the turn
		unsortedTurnOrder.push(
			new turnImput(combatImput,combatHero,
				enemies[enemyID],combatHero.name + " attacks" + enemies[enemyID].name));
		break;

		case 2: //weapon ability		
		case 3: //hero uses his ability
			console.log("hero selected an ability");
			
			switch(targetType) { //switches for ability target
				
			case 0://self
				if(imput == 7){
					unsortedTurnOrder.push(
						new turnImput(3,combatHero,combatHero, 
						combatHero.name + " uses " + Ability.name));
				}
			break;
				
			case 1: //single enemy target
				if(bc([10,11,12])){
					unsortedTurnOrder.push(
						new turnImput(3,combatHero,enemies[imput-10], 
						combatHero.name + " uses " + Ability.name));
				}
			break;
				
			case 2: //single teammate
				if(bc([8,9])){
					if(imput == 8) { var tg = sidehero1} else {var tg = sideHero2;}
					unsortedTurnOrder.push(
						new turnImput(3,combatHero,tg,
						combatHero.name + " uses " + Ability.name));
				}
			break;

				//enemy team
			case 3:
				if(bc([10,11,12])){
					unsortedTurnOrder.push(
					new turnImput(3,combatHero,"enemyTeam",
						combatHero.name + " uses " + Ability.name));
				}
			break;

				//hero team
			case 4:
				if(bc([7,8,9])){
					unsortedTurnOrder.push(
					new turnImput(3,combatHero,"heroTeam",
						combatHero.name + " uses " + Ability.name));
				}
			break;

				
			case 5: //hero teammates
				if(bc([8,9])){
					unsortedTurnOrder.push(
					new turnImput(3,combatHero,"teammates",
					combatHero.name + " uses " + Ability.name));
				}
			break;
		}
		break;


		case 6: //user tries to run
		unsortedTurnOrder.push(
			new turnImput(6,combatHero,enemies[0],
			combatHero.name + " trys to run away!"));
		break;
	}
}
