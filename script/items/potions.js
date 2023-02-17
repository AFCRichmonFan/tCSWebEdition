class potion {
	constructor(name,sprite,rarety,type,power,lg){
		this.name = name;//display
		this.sprite = sprite;//display
		this.rarety = rarety;//display
		this.type = type;//decides which buff (or debuff) to aplly to the target
		this.power = power;//determins how strong of a buff/debuff to aplly. will be a % or lvl
		this.length = lg;//determins how long the effect will be applied
	}
}


