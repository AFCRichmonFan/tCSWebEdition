class checkPoint {
	constructor(){
		this.x = 0;
		this.y = 0;
		this.triggered = false;
	}
}

class enemy{
	constructor(
		n,sp,//visuals
		a,d,h,s,//stats
		tc,l,//tactic and level
		drops,
		a1=-1,a2=-1,a3=-1//abilities
	){
		this.name = n;
		this.sprite = sp;
		this.atk= a / eb;
		this.def = d / eb;
		this.hp = h / eb;
		this.spd = s / eb;
		this.drops=drops;
		this.level = l;
		this.tactic = tc;
		this.ability1=a1;
		this.ability2=a2;
		this.ability3=a3;
		this.xp = this.level*100;
    this.encountered = false;

	}
	Attack(mod=0){
		return Math.round(
			this.atk * 2 + 
			(this.level+mod)*4
		);
	}
	Defence(mod=0){
		return Math.round(
			this.def * 2 + 
			(this.level+mod)*4 
		);
	}
	Speed(mod=0,m=0){
		return this.spd * 3 + ((this.level+mod));
	}
	Health(mod=0,m=0){
		return 4 * this.hp * this.level;
	}
}

class enemyCombatSprite {
	constructor(){

	}
}
