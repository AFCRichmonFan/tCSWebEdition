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
		targetType = 0; //team target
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
				enemies[enemyID],combatHero.name + " attacks " + enemies[enemyID].name + "!"));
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

//for use in battle
function activateAbility(ability){
	if(ability.type == 1){
		dealDamage(ability.from,ability.to);
	} else if(abilityType == 2){
		
	}
}


function processPreTurn (){
			//if(sideHero1.hp >0) runAI(sideHero1);
		
			for(var i in enemies){
				if(enemies[i].hp > 0) runAI(enemies[i]);
			}
		
			for(var i in unsortedTurnOrder){
				turn = unsortedTurnOrder[i];
	
				if(effectSearch(turn.entity,1) > 0){
					unsortedTurnOder.push(10,turn.entity,turn.entity,turn.entity.name + " was singed from their burn.",0.1);
				}
				if(effectSearch(turn.entity,2) > 0){
					unsortedTurnOder.push(11,turn.entity,turn.entity,turn.entity.name + " was weakened from their poison.",0.1);
				}
				if(effectSearch(turn.entity,3) > 0){ //paralyze
					turn.type == 12;
					turn.msg == turn.entity + ' is paralyzed, so they are unable to do anything!';
				}
			}
	
			sortedTurnOrder = unsortedTurnOrder.sort(function(a, b){return a.spd - b.spd});
			turnsToProcess = sortedTurnOrder.length-1;
			
			clearButtons();
			Buttons.push( new Button(50,550,100,100,14,0,"Next"));
			loadBattleStats();
	
			combatPhase = 3;	
}

function processTurns() {
	if(combatTurnPhase == 0){
		//process turn data
		
		//set our turn to the next one
		currentTurn = sortedTurnOrder[turnsToProcess];

		//start genrating a turn msg
		var turnMsg = currentTurn.msg;

		//check to see what kind of action is being done
		
		//normal attack
		if(currentTurn.type == 1){
			var dmg = dealDamage(currentTurn.entity,currentTurn.target);
			if(dmg < 1) dmg = 1;
			currentTurn.target.hp -= dmg;

			dmgChecks();
		}
		//wpn ability is used
		if(currentTurn.type == 2){
				combatHero.abCooldown = 5;
			switch(Ability){
				case 0:
					combatHero.effects.push(new effect(1,"Defensive Stance",0.5,1,0));
					console.log("activate defensive stance");
				break;
				case 1:
					combatHero.effects.push(new effect(0,"Charge",1,0,0));
					console.log("activate charge");
				break;
				case 2:
					combatHero.effects.push(new effect(2,"Overwatch",0.5,2,0));
					console.log("activate overwatch");
				break;
				case 3:
					console.log(enemies);
					for(var i in enemies){
						var dmg = 0.5 * dealDamage(enemies[i],currentTurn.target);
						if(dmg < 1) dmg = 1;
						enemies[i].hp -= Math.round(dmg);
						dmgChecks();
					}

					console.log("activate whirlwind");
				break;
				case 4:
					currentTurn.target.effects.push(new effect(1,"Chip Away",-0.5,1,0));
					console.log("activate chip away");
				break;
			}
		}

		//hero used an ability
		if(currentTurn.type == 3){
			//sets our ab cooldown
			if(abUsed == 1){
				combatHero.ab1Cool = 4;
			 } else {
				combatHero.ab2Cool = 4;
			 }
			abUsed = 0;
			
			for(var i in Ability.chunks){
				var chunk = Ability.chunks[i];
				
				switch(chunk.type){
						//single enemy damage
					case 0:
						var dmg = dealDamage(currentTurn.entity,currentTurn.target) 
							* chunk.param1;
										if(dmg < 1) dmg = 1;
										currentTurn.target.hp -= dmg;
										dmgChecks();
						break;
						//enemy team damage
					case 1:
						for(var i in enemies){
							var dmg = dealDamage(currentTurn.entity,eneies[i])
							* chunk.param1;
										
							if(dmg < 1) dmg = 1;
											eneemies[i].hp -= dmg;
											dmgChecks();
						}
						break;
						//user status condition
					case 2:
						combatHero.effects.push(new effect(chunk.param1,
							Ability.name,chunk.param3,chunk.param2,0));
						break;
						//user status condition
					case 3:
						currentTurn.target.effects.push(new effect(chunk.param1,
							Ability.name,chunk.param3,chunk.param2,0));
						break;
						//user status condition
					case 4:
						combatHero.effects.push(new effect(chunk.param1,
							Ability.name,chunk.param3,chunk.param2,0));
						//sideHero1.effects.push(new effect(chunk.param1,
							//Ability.name,chunk.param3,chunk.param2,0));
						//sideHero2.effects.push(new effect(chunk.param1,
							//Ability.name,chunk.param3,chunk.param2,0));
						break;
					case 5:
							for(var i in enemies){
							enemies[i].effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
							}
						break;
						//user status condition w/ a chance to enflict
					case 6:
						if(Math.random() <= chunk.param4){
							currentTurn.target.effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
						}
						break;
				}

			}

		}

		//load gui
		clearButtons();
		Buttons.push( new Button(50,550,100,100,14,0,"Next"));
		loadBattleStats();
		
		//move to displaying the data that was just processed
		combatTurnPhase = 1;
		
		if(currentTurn.type == 6){
			//insert a console log
			console.log("You tried to run away.")

			//here's our main logic
			var totalEnemySpd = 0;
			var totalTeamSpd = hero.spd;

			//if (sideHero1 != 1) {
				//totalTeamSpd += sideHero1.spd;
			//}
			
			//if (sideHero2 != 2) {
			//totalTeamSpd += sideHero2.spd;
			//}
			
			for (var i in enemies) {
				console.log(enemies[i].spd);
				totalEnemySpd += enemies[i].spd;
			}

			if (totalTeamSpd > totalEnemySpd) {
				phase = 3;
				clearButtons();
				console.log("You ran away.");
			}
		}

		if(currentTurn.type == 10){//deal burning damage
			var dmg = (10 * effectSearch(currentTurn.entity, 1) 
				/ effectSearch(currentTurn.entity, 9))
				- (currentTurn.entity.def / 5);
			if(dmg < 1) dmg = 1;
			currentTurn.target.hp -= dmg;

			dmgChecks();
		}
		if(currentTurn.type == 11){//deal posion damage
			var dmg = (5 * effectSearch(currentTurn.entity, 2) 
				/ effectSearch(currentTurn.entity, 10))
				;
			if(dmg < 1) dmg = 1;
			currentTurn.target.hp -= dmg;

			dmgChecks();
		}

		//make sure buttons appear
		processButtons();
	}

	if(combatTurnPhase == 1){
		
		//display our turn message
		combatMessageBlock(currentTurn);
		
		//detects button click
		if(imput == 14) {
			//check if the battle is over
			checkForVictory();

			//move to the next turn
			turnsToProcess --;
			combatTurnPhase = 0;
		}

		//check if the round is over
		if(turnsToProcess <= -1){
			combatPhase = 5;
			sortedTurnOrder = [];
			unsortedTurnOrder = [];
			combatImput = 1;
			clearButtons();
		}
		processButtons();
	}
}