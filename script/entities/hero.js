
class hero{
	constructor(name,level,atk,def,spd,hp,sprite,overSprites,ability1,wpn,ar){
		if(typeof name != 'string'){
			//bascially if we pass in a non custom object from the save function create a hero with their paramaters
			
			var d = name;

			this.name=d.name;
			this.level = d.level;
			this.atk=d.atk;
			this.xp = d.xp;
			this.xpND = d.level * Math.round(1000**1.231);
			this.def=d.def;
			this.spd=d.spd;
			this.hp = d.hp;
			this.sprite=d.sprite;
			this.overSprites=d.overSprites;
			this.ability1=d.ability1;
			this.wpn=d.wpn;
			this.ar=d.ar;

			return;
			
		}

		this.name=name;
		this.level = level;
		this.atk=atk;
		this.xp = 0;
		this.xpND = Math.round(1000**1.231);
		this.def=def;
		this.spd=spd;
		this.hp = hp;
		this.sprite=sprite;
		this.overSprites=overSprites;
		this.ability1=ability1;
		this.wpn=wpn;
		this.ar=ar;
	}
	Attack (mod=0,m=1){
		var bff = 0;
		if(this.ar.type == 3){
			bff = 5 * this.level;
		}
		var f =  Math.round(
			this.atk * 4 + 
			(this.level+mod)*3 + 
			this.wpn.damage*2
		) + bff;
		
		if(f < 0) f = 1;
		return f;
	}
	Defence (mod=0){
		var f = Math.round(
			this.def * 4 + 
			(this.level+mod)*3 + 
			this.ar.defence*2
		);
		if(f < 0) f = 1;
		return f;
	}
	Speed (mod=0){
		var bff = 0;
		switch(this.ar.type){
			case 0: 
				bff = 4 * this.level;
				break;
			case 1: 
				bff = 2 * this.level;
				break;
			case 2:
				bff = (6 * this.level) * -1;
				break;
		}
		var f = this.spd*4*this.level + bff;

		if(f < 0) f = 1;
		return f;
	}
	Health (mod=0){
		var bff;
		switch(this.ar.type){
			case 0: 
				bff = -1 * (4 * this.level)
				break;
			case 1: 
				bff = -1 * (2 * this.level);
				break;
			case 2:
				bff = (6 * this.level);
				break;
			case 3: 
				bff = (5 * this.level) * -1;
				break;
		}
		var f = (this.hp+20) * this.level + bff;

		if(f < 0) f = 1;
		return f * 4;

	}
	LevelCalculations(){
		if (this.xp >= this.xpND) {
			this.xp -= this.xpND;
			this.xpND = round(this.level*1000**1.231);
			this.level ++;
		}
	}
}

class chunk {
	constructor(t,d1,d2,d3,d4){
		this.type = t;
		this.param1 = d1;
		this.param2 = d2;
		this.param3 = d3;
		this.param4 = d4;

	}
}

class ability  {
	constructor(n,d,tt,c){
		this.name = n;
		this.disc = d;
		this.targetType = tt;
		this.chunks = c;
	}
}



