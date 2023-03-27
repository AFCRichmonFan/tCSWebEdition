
//armor for use on a hero
class armor {
	constructor(t,n,d,r,e,s){
		this.type = t;
		this.name=n;
		this.defence=d;
		this.rarety=r;
		this.enchantment=e;
		this.sprite=s;
	}
}
class enchantment{

	contructor(t,l,n,r){

	}
}
class item{
	constructor(id,ty,nm,r=1,am=1){
		this.id = id;
		this.type = ty;
		this.rarety = r;
		this.name = nm;
		this.amount = am;
	}
}


class weapon {
	constructor(t,n,d,r,e,s,a){
		this.type = t;
		this.name = n;
		this.damage = d;
		this.rarety = r;
		this.enchantment = e;
		this.sprite = s;
		this.ability = a;
	}
}
