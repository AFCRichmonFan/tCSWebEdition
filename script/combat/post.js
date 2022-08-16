
function checkForVictory (){
	combatWon = false;
	combatOutcome = false;
	if(combatHero.hp < 0 && sideHero1.hp < 0){
                        //dead, lost, sorry
                        combatOutcome = false;
                        combatWon = true;
                }

                if(!combatWon){
                        combatWon = true;
                        combatOutcome = true;
                        for(var i in enemies){
                                e = enemies[i];
                                if(e.hp > 0){
                                        combatWon = false;
                                }
                        }
                }

                if (combatWon) {
			if(combatOutcome){
				awardXP(JSON.parse(generateBattleXP()));
				var coinage = 0;
				for(var i in enemies){
					coinage += 7*enemies[i].level;
				}
				glamCoins += coinage;
				dropLoot();
				combatHero.og.LevelCalculations();
				Buttons.push( new Button(50,500,100,100,14,0,"Next"));
			}
			clearButtons();
			combatPhase = 6;
		}
}
function awardXP (xpAmount){
	heroData[heroSquad[0]].xp += xpAmount;
	if(heroSquad[1] != -1)  heroData[heroSquad[1]].xp += xpAmount;
	if(heroSquad[2] != -1) heroData[heroSquad[2]].xp += xpAmount;
}
