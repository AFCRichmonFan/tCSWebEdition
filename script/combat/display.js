
function loadBattleGui(){
	clearButtons();
	Buttons.push( new Button(25,525,300,75,1,0,"Attack",true));
	Buttons.push( new Button(25,615,300,75,2,heroData[heroSquad[0]].wpn.type,"Weapon Ability",true, heroData[heroSquad[0]].name));
	Buttons.push( new Button(375,525,300,75,3,0,heroAbilities[combatHero.ability1].name
		,true,
		heroAbilities[combatHero.ability1].disc));
//	Buttons.push( new Button(170,615,75,75,4,0,combatHero.ability2.name,true,combatHero.ability2.disc));
	//Buttons.push( new Button(375,525,300,75,5,0,"Items",true));
	Buttons.push( new Button(375,615,300,75,6,1,"Run",true));
	loadBattleStats();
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
				Buttons.push(new Button(270+i*20,557,20,20,76,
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
			Buttons.push(new Button(e*100 + 270+i*20,657,20,20,76,
				efc.type,efc.name,true, "Power: " + pw,"Remaining turns: " + efc.time));
		}
	}
	}

	Buttons.push( new Button(85,250,100,200,7,5,"Hero's Stats"));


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

