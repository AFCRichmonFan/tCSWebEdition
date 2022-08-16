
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
		this.atk= a;
		this.def = d;
		this.hp = h;
		this.spd = s;
		this.drops=drops;
		this.level = l;
		this.tactic = tc;
		this.ability1=a1;
		this.ability2=a2;
		this.ability3=a3;
		this.xp = this.level*100;
	}
	Attack(mod=0){
		return Math.round(
			this.atk * 3 + 
			(this.level+mod)*4
		);
	}
	Defence(mod=0){
		return Math.round(
			this.def * 3 + 
			(this.level+mod)*4 
		);
	}
	Speed(mod=0,m=0){
		return this.spd * 4 + ((this.level+mod));
	}
	Health(mod=0,m=0){
		return 5 * this.hp * this.level;
	}
}

class enemyCombatSprite {
	constructor(){

	}
}
