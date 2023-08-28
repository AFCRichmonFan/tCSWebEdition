
function loadBattleGui(){
	clearButtons();
	Buttons.push( new Button(25,525,300,75,1,0,"Attack",false));
	Buttons.push( new Button(25,615,300,75,2,0,abilityList[combatHero.og.wpn.ability].name,false, abilityList[combatHero.og.wpn.ability].disc));
	Buttons.push( new Button(375,525,300,75,3,5,abilityList[combatHero.ability1].name
		,false,
		abilityList[combatHero.ability1].disc));
//	Buttons.push( new Button(170,615,75,75,4,0,combatHero.ability2.name,true,combatHero.ability2.disc));
	//Buttons.push( new Button(375,525,300,75,5,0,"Items",true));
	Buttons.push( new Button(375,615,300,75,6,5,"Run",false));



	loadBattleStats();
}

function displayEffects(){
 //if we have more than 3 effects
 if(combatHero.effects.length > 3){
	fill(0);
	textSize(20);
	text("+" + (combatHero.effects.length-4),355,575);
}
}

function displayAbilityData(){
			//cover up the hero's ability if it has a coldown
		fill(50);

		//weapon ab
		if(combatHero.abCool > 0) rect(5,615,75,((75/4)*combatHero.abCooldown),10);

		//hero ab
		if(combatHero.ab1Cool > 0) rect(170,615,75,(75/4)*combatHero.ab1Cool,10);

		fill(200);
		rect(25,525,300,75,15);
		rect(25,615,300,75,15);
		rect(375,525,300,75,15);
		rect(375,615,300,75,15);

		textSize(25);
		fill(0);
		text("Attack",45,525 + 25);
		text("Run",395,625 + 15);
		
		text(abilityList[combatHero.og.wpn.ability].name,45,625 + 15);
		text(abilityList[combatHero.ability1].name,395,525 + 25);
		
		textSize(15);
		text("Attack an enemy with your \n weapon",45,525 + 50);
		text("Attempt to leave combat",395,615 + 50);
		text(abilityList[combatHero.og.wpn.ability].disc,45,625 + 40);
		text(abilityList[combatHero.ability1].disc,395,525 + 50);
}

function displayBattleSprites(){

	push();
	
	fill('black');

		image(combatBackgrounds[0], 0,0,700,515);
		
		fill('tan');
		rect(0,515,700,300);
		
		translate(20,250);

      image(heroCombatSprites[combatHero.sprite][0][Math.round(combatHero.tick)],
				0,0,200,200);

        fill('red');
        rect(85,240,80,10);
        
        fill('green');
        if(combatHero.hp > 0) rect(85,240,80 * (combatHero.hp/combatHero.hpMax),10);
        
        textSize(15);
        fill('black');
		textSize(20);
        text(combatHero.name,85,230);

		


        combatHero.tick += heroCombatSprites[combatHero.sprite][2] / 60;
        if(combatHero.tick > heroCombatSprites[combatHero.sprite][1]) combatHero.tick = 0;
			
      pop();

      //battleStatBlock(combatHero,250,500);
			//battleStatBlock(sideHero1,400,500);
			//if(heroSquad[2] > 0) battleStatBlock(sideHero2,550,500);
		for(var i in enemies){
push();
			//battleStatBlock(enemies[i],250+(150*i+1),600,btn.y);
			e = enemies[i];
      var p = 0;
      if(i == 1) p += 40;
			translate(220 + 140 * i,75 + p);

        fill('red');
        rect(50,-20,80,10);
        
        fill('green');
        if(e.hp > 0) rect(50,-20,80 * (e.hp/e.hpMax),10);
        
        textSize(20);
        fill('black');
        text(e.name + " Lv: " + e.level,50,-30);

			image(enemySprites[e.sprite][0][Math.round(e.tick)],
				0,0,175,175);

			var timer = enemySprites[e.sprite][1];
			var speed = enemySprites[e.sprite][2] / 60;

			e.tick += speed;

			if(e.tick > timer) e.tick = 0;

			pop();
		}

}

function displayTargets(type){
	push();
	
	fill('black');
	textSize(30);
	text("Choose your target",200,600);
	
	fill(0,0,0,0);
	stroke('red');
	strokeWeight(4);
	if(type == 0) { //self target
		rect(75,240,120,220);
	}
	if(type == 1) { //single enemy target
		for(var i in enemies){
			push();
			e = enemies[i];
			var p = 0;
			if(i == 1) p += 40;
			translate(240 + 140 * i,75 + p);

			rect(10,10,100,200);
			pop();
		}
	}

	pop();
}

function loadBattleStats(){

	for(var i in combatHero.effects){
		efc = combatHero.effects[i];
		if(i <= 4){
			var pw = "???";
			var time = efc.time;
			if (efc.type >= 4 && efc.type <= 7){
				pw = efc.power * 100 + "%";
			}
			if(efc.time < 0) time = 'Permanent';
				Buttons.push(new Button(50+i*20,450,20,20,76,
					efc.type,efc.name,true, "Power: " + pw,"Remaining turns: " + time));
		}
	}
	for(var e in enemies){
	for(var i in enemies[e].effects){
		efc = enemies[e].effects[i];
		if(i <= 4){
			var pw = efc.power;
			console.log(efc);
			switch (efc.type){
				case 0: case 1: case 2:
					pw = (efc.power * 100) + "%";
					break;
			};
			Buttons.push(new Button(e*100 + 270+i*20,240,20,20,76,
				efc.type,efc.name,true, "Power: " + pw,"Remaining turns: " + efc.time));
		}
	}
	}

	Buttons.push( new Button(85,250,100,200,7,5,"Hero's Stats"));
	if(combatPhase == 1) Buttons.push( new Button(50,550,100,100,1,0,"Back", true));

	if(heroSquad[1] >=0){
		Hero1 = heroData[heroSquad[1]];
	Buttons.push( new Button(200,250,100,200,8,5,"Side Hero1 's Stats"));
	} else {
		Hero1 = -1;
	}
	if(heroSquad[2] >= 0){
		Hero2 = heroData[heroSquad[2]];
	Buttons.push( new Button(315,250,100,200,9,5,"Side Hero2's Stats"));
	} else {
		Hero2 = -1;
	}
	for(var i in enemies){
			//translate(220 + 140 * i,75 );
      var p = 0;
      if(i == 1) p += 40;
		Buttons.push(new Button(250+(140*i),75 + p,100,200,(10+JSON.parse(i)),5,"Enemy#" + i, false,false));
	}
}

