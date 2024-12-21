
function dealDamage (hero, enemy){
	var dmgDelt = (hero.atk) - (enemy.def/2);
	
	if (effectSearch(hero,11) > 0){
		var roll = Math.random() * 100;
		if(roll > 20 * (effectSearch(hero,11) - effectSearch(enemy,10))) {
			enemy.effects.push(2,'Poisioned',effectSearch(hero,11),3,2);
		}
	}
	if (effectSearch(hero,12) > 0){
		var roll = Math.random() * 100;
		if(roll > 20 * (effectSearch(hero,12) - effectSearch(enemy,9))) {
			enemy.effects.push(1,'Burning',effectSearch(hero,12),3,1);
		}
	}
	if (effectSearch(hero,13) > 0){
		var roll = Math.random() * 100;
		if(roll > 20 * (effectSearch(hero,13) - effectSearch(enemy,8))) {
			enemy.effects.push(3,'Paralyzed',effectSearch(hero,13),3,3);
		}
	}
	if (effectSearch(hero,14) > 0){
		var roll = Math.random() * 100;
		if(roll > 20 * effectSearch(hero,14)) {
			enemy.effects.push(4,'Coroded Armor',effectSearch(hero,14),3,4);
		}
	}


	return dmgDelt * (1 + (effectSearch(5,hero)-effectSearch(6,enemy)));


}
function calculatePartyLevel () {
	var level1 = heroData[heroSquad[0]].level;
	
	var level2 = 0;
	if(heroSquad[1] != -1) level2 = heroData[heroSquad[1]].level;

	var level3 = 0;
	if(heroSquad[2] != -1) level3 = heroData[heroSquad[2]].level;
	
	var avgLevel = level1+level2+level3;
	return avgLevel;
}
function generateBattleXP (){
	var xpGained = 0;

	for(var i in enemies){
		xpGained += enemies[i].xp;
	}
	return xpGained;
}
