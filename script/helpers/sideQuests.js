class quest  {
	constructor (t,o,r=[],gc=0,h=undefined) {
		this.title = t; //a title for the quest
		this.step = -1; //the current objective the player is working on
		this.objectives = o; //a list of objectives to compleat the quest
		this.rewards = r //any items the quest rewards on compleation
		this.glamCoins = gc; //an amount of glam coins the quest gives as an reward
		this.hero = h; //any heros the quest gives as a reward

	}

	complete () { //returns true if the quest is compleat, or false if it isn't
		if(this.step == this.objectives.length) {
			menu = 13;
			rewardQuest = this;
			return true;
		}
		return false;
	}


}
