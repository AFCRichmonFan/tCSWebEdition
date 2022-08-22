//Github repo officially active!
//Lets do this!

//
//TODO add every item
//

let objectToAdd = {
	x: 0,
	y: 0,
	h: 0,
	y: 0,
	t: 0,
	s: 0,
	n: '',
	q: []

}

let itemData = [
	["Fabric",0],
	["Hide",0],
	["Earwax",0],
	["Bat Wing",0],
	["Rock",0],
	["Scrap Metal",0],
	["Goblin Tooth",0],
]

let rewardQuest;

let editDrag = false;

let playerImageRot = 0;
let currentNPC;
let chat = 0;
let currentChunk = 0;

let currentQuest = 0;


let sideQuests = [
	new quest (
		'Main Story',
		[
			"Nothing to do. Check back later!"
		],
		[],
		1000000
	),
	new quest (
		'Recruit Stumpy the Stump',
		[
			'Talk to Stumpy',
			//'Read the signpost',
			//'Report back to Stumpy'
		],
		[1,1,2,2,3],
		10000000,
		1
	),

];

sideQuests[0].step ++;

let storyStep = 0;

var wpnSwapType = 0;

var Rarety = 0;

let startX;
let starty;

let catalysts = [-1,-1,-1,-1,-1];
let catalystRares = [0,0,0,0,0];

let showCat = false;
let catSlot;
let enchantWeapon = 0;
var chances = [-1,-1,-1,-1];

let w = true;
let itemX = 0;
let itemY = 0;
let itemH = 0;
let itemW = 0;
let itemIMG = 0;
let itemTYPE = 0;


let editMode = 0;
let gridSize = 25;
let gridAmount = 700 / gridSize;

//tsfunc();

//test();

let targetType = 0;
var Ability = 0;
let abUsed = 0;
let bsType = 0;
let sellAmount = 0;
let sellItem;
let pages = 0;
let pageOn = 1;
let glamCoins = 0;
let wpnSwap;
let swapDis = false;
var extraMessage;
let invFilters = [
	0,//crafitng item
	1,//weapon / armor
	2,//catalyst
	3//potion
];
let displayR = false;
let shopOver = 0;
let combatTurnPhase = 0;
let turnProcessed = false;
let combatIDcount = 0;
let currentTurn;
let turnsToProcess;
let invTab = 0;
var battleHero = 0;
var sideHero1 = 1;
var sideHero2 = 2;
var Hero1;
var Hero2;
var enemies = [];
var rewards = [];
let currentTile;
let invHero = 0;
let mousePressDown = true;
let combatOver;
let combatWon;
let phase = 1;
let unsortedTurnOrder = [];
let sortedTurnOrder = [];
var menu = 0;

let menuTab = 0;
let mx = 0;
let my = 0;
let combatImput = 0;
let combatPhase = 0;
let rDisplay = 0;


let inventory = [];


inventory.push(new item(0,0,"fabric",1,10));
	
inventory.push(new item(1,0,"cloth",1,10));

inventory.push(new item(7,1,"common catalyst",1,10));
inventory.push(new item(7,1,"uncommon catalyst",2,10));
inventory.push(new item(7,1,"rare catalyst",3,10));
inventory.push(new item(7,1,"epic catalyst",4,10));
inventory.push(new item(7,1,"mythical catalyst",5,10));


let yVelo = 0;
let xVelo = 0;
let speedVelo = 0.3;
let maxVelo = 5;


let heroSquad = [0,1,-1];

function mtm (id){
	for(var i in itemModal.itemsToShow){
		if((typeOf(id) == "weapon" || typeOf(id) == "armor") && invFilters[i] == 1){
			return true;
		} else if (typeOf(id) == "item" && invFilters[i] == 0) {
			return true;
		}
	}
	return false;
}

//enemy for databank

//list of enemies +_stats for databank

function MtypeMatch (id){
	for(var i in itemModal.filters){
	
		if (typeOf(id) == "item" && id.type == 0 && itemModal.filters[i] == 1) return true;
		
		if(typeOf(id) == "weapon" && itemModal.filters[i] == 2) return true;
		
		if(typeOf(id) == 'armor' && itemModal.filters[i] == 3) return true;

		if(typeOf(id) == 'item' && id.type == 1 && itemModal.filters[i] == 4) return true;
	}
	return false;
}

let itemModal = {

	toggle : false,
	
	//positional data
	x: 50,
	y: 150,
	height: 500,
	width: 600,

	//how to layout the items
	itemSize: 75,
	itemMargin: 15,

	//how many rows and colums we need in the modal
	rows: 0,
	colums: 0,
	pages: 0,
	ipp: 0,
	
	//our user's current page
	page: 1,


	//our modal bg color
	bgColor: [100,100,100],

	//the bg of our items
	itemColor: [200,200,200],

	//item filters
	filters: [1,2,3,4,5,6],

	filterLock: false,

	toggleFilter: function(idd){

		if(!this.filterLock){

		var id = -idd;

		id = id - 10;

		this.page = 1;

		for(var i in this.filters){
		console.log(this.filters[i] + ' =  ' + id);
			if(this.filters[i] == id) {
				this.filters.splice(i,1);
			
				addMenuButtons(menu);
				
				console.log('remove item');

				return;
			}
		}


		console.log('add item');
		this.filters.push(id);

		}//end filter lock
	},
	
	clearFilters: function(){
		this.filters = [1,2,3,4,5,6];
		this.page = 1;
	},

	//here's where the user chooses what items they want to use in the modal (can be filtered)
	itemsToShow: [],

	checkOffset: function (inc){

		if(this.ipp * this.page > inc && inc >= this.ipp * (this.page-1)) {

			return true;
		}

		return false;

	},

	reload: function() {
		clearButtons();
		addMenuButtons(menu);
		this.loadButtons();
		if(menu == 6 && sellItem != undefined){
			displaySellItem();
		}
	},

	//this funtion is run in the draw loop to add the modal GUI via p5
	display: function () {
	
		textSize(20);

		if(imput == -2){
			this.page ++;
			this.reload();
		}
		
		if(imput == -3){
			this.page --;
			this.reload();
		}

		if(imput == -1) {
			this.clearFilters();
			this.reload();
		}
		if(imput < -10){
			this.toggleFilter(imput);
			this.reload();
		}

		//bac1kground rectangle
		fill( //set the bg rect's color
			this.bgColor[0],
			this.bgColor[1],
			this.bgColor[2]
		);

		//create the bg of the modal
		rect(this.x,     this.y,
		     this.width, this.height);

		fill(0);


		var itemX = 0;
		var itemY = 0;
			
		//set the color to the items' bg color
		fill (
			this.itemColor[0],
			this.itemColor[1],
			this.itemColor[2]
		);

		for(var i in this.filters){
			push();
				translate(this.x + 45 * JSON.parse(this.filters[i]),this.y-45);
				if(!this.filterLock) rect(0,0,40,40);
			pop();
		}

		var count = 0;
		var offset = this.rows*this.colums * (this.page-1);	

		//loops through the items in the modal
		for(var i in this.itemsToShow){
			

			var itemD = this.itemsToShow[i];
			if(MtypeMatch(itemD)){
		if(this.checkOffset(count) ) {//limits items to a given page\


			push();

			//align items to the top corner of the modal
			translate(this.x,this.y);

			//translate items by the item margin
			translate(this.itemMargin,this.itemMargin);

			//translate to our item's grid position
			translate((this.itemMargin + this.itemSize) * itemX,
				  (this.itemMargin + this.itemSize) * itemY);
				
			//places an item bg rect
			
			rect(0,0,this.itemSize,this.itemSize);
			
			itemX ++;


			if(itemX == this.rows){
				itemX = 0;
				itemY ++;
			}

			pop();
			
			
			}
				count ++;
			

		}//end if

		}//end loop
		
		var off = 0;
		var pagemsg = this.page+" / "+this.pages;

		fill(0);
		if(count < 1){
			off = -90
			pagemsg = 'NO ITEMS FOUND';
		}
		text(pagemsg,this.x+this.width-75 + off,this.y-25);
		

			processButtons();

	},

	calculateSize: function () {
		this.colums = Math.floor ( this.height / (this.itemSize + this.itemMargin));
		this.rows = Math.floor ( this.width / (this.itemSize + this.itemMargin) );
	
		var goodItems = 0;

		for(var i in this.itemsToShow){
			if(MtypeMatch(this.itemsToShow[i])) goodItems ++;
		}

		this.pages = Math.ceil(goodItems / (this.rows * this.colums)  );
		this.ipp = this.rows * this.colums;
	},

	loadButtons: function () {

		if(this.pages > 1 && this.page != this.pages) Buttons.push(new Button(this.x+this.width-30,
			this.y-55,25,50,-2,3,"next",false));

		if(this.page !=1) Buttons.push(new Button(this.x+this.width-110,this.y-55,25,50,-3,4,"back",false));

		if(!this.filterLock){
		Buttons.push(new Button(this.x+5,this.y-45,40,40,-1,0,'clear filters',true));
		
		Buttons.push(new Button(this.x+50,this.y-45,40,40,-11,0,'crafting items',true));
		Buttons.push(new Button(this.x+95,this.y-45,40,40,-12,0,'weapons',true));
		Buttons.push(new Button(this.x+140,this.y-45,40,40,-13,0,'armor',true));
		Buttons.push(new Button(this.x+185,this.y-45,40,40,-14,0,'catalysts',true));
		Buttons.push(new Button(this.x+230,this.y-45,40,40,-15,0,'portions',true));
		Buttons.push(new Button(this.x+275,this.y-45,40,40,-16,0,'brewing ingredients',true));
		}

			
		var offset = this.rows*this.colums * (this.page-1);	
		
		var count = 0;

		var itemX = 0;
		var itemY = 0;
		
		var catAms = {};
		for(var c in catalysts){
			if(catalysts[c] != -1){
				spot = catalysts[c].invLoc;
				if(catAms[spot] != undefined){
					catAms[spot] ++;
				} else {
					catAms[spot] = 1;
				}
			}
		}

		for(var i in this.itemsToShow){
			itemD = this.itemsToShow[JSON.parse(i)];

			var show = true;

			if(showCat){
				console.log(catAms);
				if(itemD.amount - catAms[i] == 0) show = false;
				if(itemD.amount == 0) show = false;
			}

			if(MtypeMatch(itemD) && show){
		
				if(this.checkOffset(count)) {//limits items to a given page\
			var sprite = 0;
			var type = 0;
			var dsc = '';

				itemType = (Object.getPrototypeOf(itemD).constructor.name);
				
				switch (itemType){
					case 'item':

						sprite = itemD.id;
						type = 52;
						var num = 0;
						if(catAms[i] != undefined) num = catAms[i];
						dsc = 'x' + (itemD.amount - num);
						break;
					case 'weapon':

						sprite = itemD.sprite;
						type = 51;

						if(itemD.enchantment != 0){
							e = itemD.enchantment;
							dsc = e.name;
						} else {
							dsc = 'Not Enchanted';
						}

						break;
					case 'armor':

						sprite = itemD.sprite + 1;
						type = 53;

						break;
				}
				

				Buttons.push(new Button (
					this.x+this.itemMargin+((this.itemMargin+this.itemSize)) * itemX,
					this.y+this.itemMargin+((this.itemMargin+this.itemSize)) * itemY, 
					this.itemSize,this.itemSize,
					type,sprite,itemD.name,true,dsc,'',JSON.parse(i)
				));

				itemX ++;

				if(itemX == this.rows){
					itemX = 0;
					itemY ++;
				}
				
			}
			count ++;
		}
		}
	}
}

itemModal.itemsToShow = inventory;

const Enemies = [
	new enemy(
		"Goblin",0,
		4,5,3,1,
		"goblin",1,
		[
			new dropRate(6,25),
			new dropRate(5,25),
			new dropRate(2,40),
			new dropRate(37,5),

		]
	),
	new enemy(
		"Fab Goblin",1,
		5,2,1,3,
		"goblin",2,
		[
			new dropRate(6,50),
			new dropRate(5,75),
			new dropRate(2,30),
			new dropRate(37,5),
		]
	),
	new enemy(
		"Cultist Goblin",2,
		1,4,5,4,
		"test",3,
		[
			new dropRate(6,75),
			new dropRate(5,25),
			new dropRate(2,60),
			new dropRate(37,5),
		]
	),
	new enemy(
		"Alchemist Goblin",3,
		5,2,4,1,
		"test",4,
		[
			new dropRate(6,100),
			new dropRate(5,50),
			new dropRate(2,75),
			new dropRate(37,5),
		]
	),
	new enemy(
		"Goblin Leader",4,
		4,3,4,2,
		"test",5,
		[
			new dropRate(6,72),
			new dropRate(5,75),
			new dropRate(2,50),
			new dropRate(37,5),
		]
	),
	new enemy(
		"Bat",5,
		2,2,3,5,
		"test",1,
		[
			new dropRate(1,10),
			new dropRate(3,50),
			new dropRate(38,5),
		]
	),
	new enemy(
		"Bling Golem",6,
		4,5,5,1,
		"test",7,
		[
			new dropRate(5,75),
			new dropRate(4,45),
			new dropRate(39,5),
		]
	),
	new enemy(
		"Pebble Golem",7,
		3,4,2,2,
		"test",4,
		[
			new dropRate(5,75),
			new dropRate(4,85),
			new dropRate(39,5),
		]
	),
	new enemy(
		"Wolf",8,
		2,2,3,5,
		"test",5,
		[
			new dropRate(1,50),
			new dropRate(0,50),
			new dropRate(2,5),
			new dropRate(38,5),
		]
	),
];

//enemy for use in battle


//ability template

//list of battle templates for databank
const battleTemplates = [
	//will never have a lvl 1
	level1 = [],

	level2 = [
		battle1 = [
			Enemies[0]
		],
		battle2 = [
			Enemies[0],
			Enemies[0]
		],
		battle3= [
			Enemies[1]
		],
		battle4= [
			Enemies[5]
		]
	],
];
//enchantment for use on a weapon or armor

//weapon for use in ahero obj

//default weapon for when game starts
var defaultWeapon = new weapon(0,"Village Sword",1,1,0,1);
var extraWeapon = new weapon(1,"Village Longbow",1,1,0,2);

//default armor when game starts
var defaultArmor = new armor(2,"Guard's Chainmail",1,1,0,1);
var extraArmor = new armor(1,"Guard's Leather",1,1,0,0);
//weapon or armor recipie for forge list

inventory.push(extraWeapon);
inventory.push(extraArmor);

/*Weapon Class/Type Guide
 *
 * Classes --
 * 0 - weapon
 * 1 - armor
 *
 *Weapon Types -- 
 * 0 - sword
 * 1 - spear
 * 2 - bow
 * 3 - hammer
 * 4 - pickAxe
 *
 * Armor Types --
 * 0 - light
* 1 - medium
 * 2 - heavy
 * 3 - magic
 *
 *
*/

//recipie list for databank
const WrecipieData = [
	//yank 11 lines for recipie
	new forgeRecipe(
		"Chippp",
		//w/a, type
		0,0,
		//sprite, rarity
		0,1,
		//item 1,2
		5,1,
		//amount 1,2
		7,3
	),
	new forgeRecipe(
		"Wolf's Bane",
		//w/a, type
		0,1,
		//sprite, rarity
		1,1,
		//item 1,2
		1,3,
		//amount 1,2
		6,4
	),
	new forgeRecipe(
		"The Sneaky Pericer",
		//w/a, type
		0,2,
		//sprite, rarity
		2,1,
		//item 1,2
		4,6,
		//amount 1,2
		4,5
	),
	new forgeRecipe(
		"Rock Smasher",
		//w/a, type
		0,3,
		//sprite, rarity
		3,1,
		//item 1,2
		4,5,
		//amount 1,2
		7,3
	),
	new forgeRecipe(
		"Goblin's Best Freind",
		//w/a, type
		0,4,
		//sprite, rarity
		4,1,
		//item 1,2
		3,2,
		//amount 1,2
		5,5
	),
];


//recipie list for databank
const ArecipieData = [
	new forgeRecipe(
		"Ranger's Tunic",
		//w/a, type
		1,0,
		//sprite, rarity
		0,1,
		//item 1,2
		1,0,
		//amount 1,2
		8,4
	),
	new forgeRecipe(
		"Goblin Chainmail",
		//w/a, type
		1,1,
		//sprite, rarity
		1,1,
		//item 1,2
		1,0,
		//amount 1,2
		8,4
	),
	new forgeRecipe(
		"Golem Caracase",
		//w/a, type
		1,2,
		//sprite, rarity
		2,1,
		//item 1,2
		1,0,
		//amount 1,2
		8,4
	),
	new forgeRecipe(
		"Goblin Mage Robes",
		//w/a, type
		1,3,
		//sprite, rarity
		-1,1,
		//item 1,2
		1,0,
		//amount 1,2
		8,4
	),

];
//potion recipies for databank
brewRecipes = [];


//for use in battle
function activateAbility(ability){
	if(ability.type == 1){
		dealDamage(ability.from,ability.to);
	} else if(abilityType == 2){
		
	}
}

//for use in battle


//chunk type guide
//1 - single dmg
//2 - team dmg
//3 - single enemy stat 
//4 - enemy team stat
//5 - user stat statID, %mult
//6 - team stat
//7 - teamate stat

//status effect guide
//1 - burn
//2 - poison
//3 - paralasys
//4 - acidic
//5 - ATK
//6 - DEF
//7 - SPD
//8 - Heal

//hero data for overworld
let heroData = [
	new hero("Izsak",1,
		3,3,3,3,
		0,0,
		new ability(
			"Swift Evasion",
			"Move quickly, avoiding enemy attacks. Increased SPD and DEF by 50% for 2 turn.",
			0,
			[
				new chunk(2, 5, 2, 0.5),
				new chunk(2, 6, 2, 0.5)
			]
		),
		defaultWeapon,defaultArmor,
	),
	new hero("Mothi",1,
		4,2,3,3,
		1,0,
		new ability(
                        "Charge",
                        "Charge at an enemy. 50% chance to inflict the PAR effect for 2 turns.",
                        1,
                        [
                                new chunk(6, 3, 2, 2, 0.5),
                        ]
                ),
		defaultWeapon,defaultArmor,
	),
];

let allHeros = [
	new hero("Gakoa",5,
		4,1,3,4,
		0,0,
		new ability(
                        "Goblin Trickery",
                        "Utilize goblin tricks to help your team m0ove quickly."
				+ "Reduces the enemy team's SPD by 25%, while increasing the hero team's SPD by 25%",
                        4,
                        [
                                new chunk(4, 7, 2, .25),
                                new chunk(5, 7, 2, -.25)
                        ]
		),
		new ability(
                        "Goblin Trickery",
                        "Utilize goblin tricks to help your team m0ove quickly."
				+ "Reduces the enemy team's SPD by 25%, while increasing the hero team's SPD by 25%",
                        4,
                        [
                                new chunk(4, 7, 2, .25),
                                new chunk(5, 7, 2, -.25)
                        ]
		),
		defaultWeapon,defaultArmor,
	),
	new hero("Stumpy the Stump",2,
		1,4,5,2,
		0,0,
		new ability(
                        "Goblin Trickery",
                        "Utilize goblin tricks to help your team m0ove quickly."
				+ "Reduces the enemy team's SPD by 25%, while increasing the hero team's SPD by 25%",
                        4,
                        [
                                new chunk(4, 7, 2, .25),
                                new chunk(5, 7, 2, -.25)
                        ]
		),
		defaultWeapon,defaultArmor,
	),

]


//for placing buttons in menus


//tracks on screen buttons
var Buttons = [];

//for use in tiles databse


//
//Master compiliation of game tiles and objects
//
//background code, sfx code, object list
//

var tiles = [];

loadMapBorders();

tiles[6][7].objs.push(
	new mapObj(100,100,100,100,0,0),
	new mapObj(300,300,50,50,4,0),
	new mapObj(100,200,50,50,2,1),
);
//tiles[6][7].max = 3;
//tiles[6][7].min = 1;

tiles[5][7].objs.push(
	//blacksmith
	new mapObj(25,25,150,150,0,2),
	new mapObj(25,160,20,150,4,2),
	
	//merchant
	new mapObj(525,25,150,150,0,2),
	new mapObj(525,160,20,150,5,2),

	//wizards
	new mapObj(525,525,20,150,6,3),
	new mapObj(525,525,150,150,6,3),

	//talking stump
	new mapObj(200,200,100,100,11,0,'Stumpy the Stump', [ //chat chunks
		new chatChunk (['Welcome to The Caravae Saga Izsak!','I hope you enjoy this game!',
			'Try to go read that signpost over there.'],0,1,0),
		new chatChunk (['Way to go!.','Now you know how to read a signpost'],2,1,2),

	]),
	new mapObj(400,200,50,50,11,3,'Signpost', [ //chat chunks
		new chatChunk (['Hana Village. HERE','Forest -->'],-1,1,1),
	]),

	new mapObj(600,100,500,50,1,[[0,0],[2,2]],
		2)

	
);

tiles[4][7].objs.push(
	new mapObj(400,200,50,50,11,0,'Grandpa Stump', [ //chat chunks
		new chatChunk (["Why if it Isn't Izsak. Welcome!","Why don't you go try talking to Stumpy?",
			"He may be able to help you in your adventure!"],-1,0,-1,1),
	]),

)

tiles[19][19].objs.push(
	new mapObj(25,160,160,40,12,3,[4,7],[100,100]),

);


let mapObjectsDatabase = [];

getMapObjects();

tiles[19][19].bg = 1;

tiles[5][7].bg = 0;

tiles[4][8].objs.push(
);
//set tile's bg to a bg code
tiles[4][8].bg = 1;

/*
var tiles = [
	row1 = [
		col1 = new mapTile(0,0,0,[
		]),
		col2 = new mapTile(6,4,0,[
		])
	],
	row2 = [
		col1 = new mapTile(5,3,0,[]),
		col2 = new mapTile(03,52,0,[]),
	]

];
*/

let sayNothing = new chatChunk (['...'],0,0),

//overworld x, y, and rotation vars
x = 450;
y = 200;
r = 0;

//check x-y vars for overworld
cx = 0;
cy = 0;


//overworld map positions
mx = 4;
my = 7;



//sprite variable lists
var mapImages = [];
var buttonImages = [];
var inventoryBG;

var IzsakSprite = "https://www.myteklab.com/user_assets/930-Izsak1-62f7b9984c792.png";

var battleFrame = "";

var items = "https://www.myteklab.com/user_assets/930-tCSmasteritems16x16-61aacdd72c2a8.png";

var weapons = "https://www.myteklab.com/user_assets/930-weaponsI-61ae6da655e28.png";
var armorI = "https://www.myteklab.com/user_assets/930-armorpt1-6219170c371ea.png";
var party = "https://www.myteklab.com/user_assets/930-PartySlotDisplayers-61b938db24542.png";
var rarety = "https://www.myteklab.com/user_assets/930-pixelart-project-61ac0a7beb703.png";

var statBG = "https://www.myteklab.com/user_assets/930-Tcsherooverlay-61bb802f24285.png";

var wpnAbl = "https://www.myteklab.com/user_assets/930-tCSweaponabilities-61be32745379f.png";

var statusImgs = "https://www.myteklab.com/user_assets/930-tCSeffectsprites-62e3194f5f34d.png";
var overwatch = "https://www.myteklab.com/user_assets/930-Overwatch-621950d373613.png";

var spn = "https://www.myteklab.com/user_assets/930-positivenegative-61d0f0631f484.png";

var mapBGImages = [];

//default to copy 
//mapBGImages.push("");

mapBGImages.push("https://www.myteklab.com/apps/tileeditor/screenshots/3062.png");

mapBGImages.push("https://www.myteklab.com/apps/tileeditor/screenshots/3113.png");

var menuBackground = "https://www.myteklab.com/user_assets/930-NewFile-6266ce9ca7e54.png";

var gameFont;

function preload() {



	mapImages.push(new mapImg('sprites/stump.png'));
	mapImages.push(new mapImg('https://www.myteklab.com/user_assets/930-Enemy-6219220766421.png',96,6,0.35));
	mapImages.push(new mapImg('https://www.myteklab.com/user_assets/930-pixelart-project-61ac16f1e93f6.png'));
	mapImages.push(new mapImg('https://www.myteklab.com/user_assets/930-WizardsShop-62196c913018f.png',200,6,0.05));
	mapImages.push(new mapImg('https://www.myteklab.com/user_assets/930-tCScampfire-62196de14c403.png',256,10,0.25));
  
 
	soundSystem.add('Battle','music/Battle_theme.mp3');
	soundSystem.add('Forest','music/Rocky_forest_theme.mp3');

	for(var i in mapImages){
		mapImages[i].img = loadImage(mapImages[i].link);
	}

	for(var i in mapBGImages){
		mapBGImages[i] = loadImage(mapBGImages[i]);
	}

  
	//items = loadImage('https://www.myteklab.com/user_assets/930-tCSmasteritems16x16-61aacdd72c2a8.png');
	items= load(items);
	rarety = load(rarety);
	weapons = load(weapons);
	armorI = load(armorI);
	party = load(party);
	IzsakSprite = load(IzsakSprite);
	statBG = load(statBG);
	overwatch = load(overwatch);
	wpnAbl = load(wpnAbl);
	statusImgs = load(statusImgs);
	spn = load(spn);

	menuBackground = load(menuBackground);

	inventoryBG = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61aa8e0c9d2a3.png');

	buttonImages[0] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-6182ef4da4a07.png');
	buttonImages[1] = loadImage('https://www.myteklab.com/user_assets/930-Run-619c456f229d3.png');
	buttonImages[2] = loadImage('https://www.myteklab.com/user_assets/930-combatstatsoutline-61a28f7bc605a.png');
	buttonImages[3] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61d619c3186ef.png');
	buttonImages[4] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61d619b89e372.png');
	buttonImages[22] = loadImage('https://www.myteklab.com/user_assets/930-ForgeButton-61aebad6ab578.png');
	
	buttonImages[32] = loadImage('https://www.myteklab.com/user_assets/930-partswap0-61b93aa20744a.png');
	buttonImages[33] = loadImage('https://www.myteklab.com/user_assets/930-partswap1-61b93aa9b5715.png');
	buttonImages[34] = loadImage('https://www.myteklab.com/user_assets/930-partswap2-61b93aa74adb9.png');

	buttonImages[101] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61aa8e10a5c2b.png');
	buttonImages[102] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61aa8e12dcf46.png');
	buttonImages[103] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61aa8e1561eae.png');
	buttonImages[104] = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-61aa8e180b338.png');

	battleFrame = loadImage('https://www.myteklab.com/user_assets/930-pixelart-project-6181b04f50dc5.png');

	//gameFont = loadFont('');
}

//key vars for mv)ment imput


//sets up the battle variables

var newRow = 0;
var newTile = 0


//loads tiles on page load



var binds = {
        W: "up",
        A: "left",
        S: "down",
        D: "right",
        Q: "interact",
        E: "open inventory",
        Z: "editor",
        X: "",
        C: "",
}

function findBind (bind) {

	for(var i in binds){
		if(binds[i] == bind){
			return i;
		}
	}

	return 'not found';
}

//console.log(findBind('interact'));

var keyImput = {
	up: false,
	down: false,
	left: false,
	right : false,
	
	interact: false,

	editor: false
}

var press = false;
function keyPressed() {
	if(phase == 3){ //overworld
			xVelo = 0;
			yVelo = 0;
		for(var i in keyImput){
			keyImput[i] = false;
		}
		//try {
			keyImput[binds[key]] = true;
		//} catch {}
			//
	} //end phase 3
	press = true;

}
function keyReleased() {

	if(key === 'P'){
		//switch from overwold to itemEdit and back again
		//if (phase == 41) phase = 3;
		//if (phase == 3) phase = 41;
	}
	if(phase == 41){
		if(key === 'E'){
			gridSize += 25;
		}
		if(key === 'Q'){
			gridSize -= 25;
		}
	}
	
	if(phase == 3){
		try {
			keyImput[binds[key]] = false;
			
		} catch {}
			//console.log(binds[key]);
			if(binds[key] == 'interact' && press){
				if(menu > 0){
					if(menu == 11){
						return;
					}
					clearButtons();
					menu = 0;
					w = true;
					chat = 0;
					itemModal.toggle = false;
					return;
				}

				if(shopOver > 0) {
					if(shopOver  == 12){

						mx = currentNPC[0][0]; 
						my = currentNPC[0][1]; 
						
						x = currentNPC[1][0]; 
						y = currentNPC[1][1]; 


						loadMapTiles();

						return;
					}
					showCat = false;
					menu = shopOver;
					if(menu == 11){

						//set our current chunk to our NPC's first chunk in case the other checks fail
						currentChunk = sayNothing;
						
						//loop through every chunk in our current NPC's aresnal
						//we want to loop through chunks in order of their appearance.
						for(var i in currentNPC.chatChunks){
							//grab that chunk
							chunkI = currentNPC.chatChunks[i];

							
							//if we have reacher a minimum point in another quest
							if(chunkI.minimum <= sideQuests[chunkI.quest].step){
								
								//use this chunk
								currentChunk = chunkI;
								
								//if this chunk gives a new sidequest, instantly use it
								if(chunkI.unlock != false){
									
									addMenuButtons(shopOver); //display the btns
									
									//quit the loop
									return;
								}

								//otherwise we keep looping to see if there's a chunk 
								//with a higher minimum or unlocks a sidequest
							}
						}
					}

					addMenuButtons(shopOver); //display shop's btns
					//menu = shopOver;
				} else {
					console.log('menu = 1');
					menu = 1;
					addMenuButtons(1); //display inv btns
				}
				press = false;
			
			}
			
	}

	/*
	if(key==="Q" && phase == 3){
		if(menu == 0){
			swapDis = false;
			if(shopOver == 0){
				//menu = 1;
				menuTab=  100;
				//generateInventory();
				displayInvItems();
			}
			if(shopOver == 1){
				//menu = 1;
				menuTab = shopOver;
				openBlacksmiths();
			}
			if(shopOver == 2){
				//menu = 1;
				menuTab = shopOver;
				wpnSwap = undefined;
				sellItem = undefined;
				openMerchants();
			}
			if(shopOver == 5){
				//menu = 1;
				menuTab = shopOver;
				openPartyManage();
			}
		}else if( menu == 1){
			//menu = 0;
			//console.log(inventory);
			console.log("invetory closed");
			clearButtons();
		}
	}
	*/
}
//sets up the canvas size
function setup() {

	for(var i in mapImages){
		img = mapImages[i];
		if(img.size != 0){
			mapImages[i].img = sheetify(img.img,img.size);
		} else {
			mapImages[i].img = [img.img];
			
		}
	}

	items = sheetify(items, 48);
	rarety = sheetify(rarety, 52);
	weapons = sheetify(weapons, 96);
	armorI = sheetify(armorI, 96);
	wpnAbl = sheetify(wpnAbl, 96);
	party = sheetify(party, 128);
	IzsakSprite = sheetify(IzsakSprite, 192);
	statusImgs = sheetify(statusImgs, 124);
	spn = sheetify(spn, 96);
	statusImgs.push(overwatch);
  createCanvas(700, 700);
	background(220);
}

//var to change btn size on hover
var btnMod = 1;

var soundSystem = new soundSys();
//phase = 1;


//loads tiles when player move to a new tiles in the overworld
loadMapTiles();
loadMapTiles();


let imput = 0;
//main draw functiion
function draw() {
	//basic setup
	clear();
	background(100);
	angleMode(DEGREES);
	

	strokeWeight(1);

	//process buttons and check for clicks
	imput = btnClicks();
	processButtons();
	//if on the main menu
if(phase == 1){

	//console.log(soundSystem.tracks['Forest']);

	soundSystem.PLAY('Forest');

	phase = 3;

} else if (phase == 2){

	if(combatPhase != 6){
			battleStatBlock(combatHero,250,500);
			battleStatBlock(sideHero1,400,500);
			if(heroSquad[2] > 0) battleStatBlock(sideHero2,550,500);
		for(var i in enemies){
			battleStatBlock(enemies[i],250+(150*i+1),600,btn.y);
		}
		
		if(combatHero.effects.length > 3){
			fill(0);
			textSize(20);
			text("+" + (combatHero.effects.length-4),355,575);
		}

		processButtons();
		fill(50);
		rect(5,615,75,(
			(75/4)*combatHero.abCooldown
		),10);
		
		
		if(combatHero.ab1Cool > 0) rect(170,615,75,(75/4)*combatHero.ab1Cool,10);
		if(combatHero.ab2Cool > 0) rect(170,525,75,(75/4)*combatHero.ab2Cool,10);
	}

	//if waiting for imput or wating for target
	if(combatPhase == 0 || combatPhase == 1){
	//checks for btn hover/clicks
		
		//wait for player imput
		if(combatPhase == 0){
			switch(imput){
				//back out of combat
				case 1:
					combatImput = 1;
					combatPhase = 1;
					targetType = 1;
					break;
					//weapon ability
				case 2: 
					if(combatHero.abCooldown == 0){
						Ability = heroData[heroSquad[0]].wpn.type;
						combatImput = 2;
						combatPhase = 1;
						break;
					} else {
						console.log("Please wait for the cooldown to expire!");
						break;
					}

				case 3: 
					//combat ability 1
					if(combatHero.ab1Cool == 0){
						Ability = combatHero.ability1;
						combatImput = 3;
						combatPhase = 1;
						targetType = Ability.targetType;
					}
	
					break;

				case 4:
					//combat ability 2
					/*abUsed = 1;
					if(combatHero.ab2Cool == 0){
						Ability = combatHero.ability2;
						combatImput = 3;
						combatPhase = 1;
						targetType = Ability.targetType;

					}*/
	
					break;
				case 6:

					combatImput = 6;
					combatPhase = 1;

					break;
				}

			//wait for player target imput
		} else if(combatPhase == 1){

			if(combatImput == 1){ //attack
				switch(imput){
					//case 0:
						//phase=3;
						//loadMapTiles();
						//break;

					case 10:
						combatPhase=2;
						unsortedTurnOrder.push(
							new turnImput(combatImput,combatHero,
								enemies[0],combatHero.name + " attacks" + enemies[0].name));
						break;
					case 11:
						combatPhase=2;
						unsortedTurnOrder.push(
							new turnImput(combatImput,combatHero,
								enemies[1],combatHero.name + "attacks " + enemies[1].name));
						break;
					case 12:
						combatPhase=2;
						unsortedTurnOrder.push(
							new turnImput(combatImput,combatHero,
								enemies[2], combatHero.name + " attacks" + enemies[2].name));
						break;
				}
			} else if (combatImput == 2){
					switch (Ability){
						case 0:
							if(imput == 7){
								console.log("hero selected defensive stance");
								unsortedTurnOrder.push(
									new turnImput(2,combatHero,combatHero, 
									combatHero.name + " uses defensive stance"));
								combatPhase =2;
							}
							break;
						case 1:
							if(imput == 7){
								console.log("hero selected Charge");
								unsortedTurnOrder.push(
									new turnImput(2,combatHero,combatHero, 
									combatHero.name + " uses Charge"));
								combatPhase =2;
							}
							break;
						case 2:
							if(imput == 7){
								console.log("hero selected Overwatch");
								unsortedTurnOrder.push(
									new turnImput(2,combatHero,combatHero, 
									combatHero.name + " uses Overwatch"));
								combatPhase =2;
							}
							break;
						case 3:
							if(bc([10,11,12])){
								console.log("hero selected Whirlwind");
								unsortedTurnOrder.push(
									new turnImput(2,combatHero,enemies[imput-9], 
									combatHero.name + "uses Whirlwind"));
								combatPhase =2;
							}
							break;
						case 4:
							if(bc([10,11,12])){
								console.log("hero selected Chip Away");
								unsortedTurnOrder.push(
									new turnImput(2,combatHero,enemies[imput-10], 
									combatHero.name + "uses Chip Away"));
								combatPhase =2;
							}
							break;
					}
				
			} else if (combatImput == 3) {
				switch(targetType) {
						//self
					case 0:
						if(imput == 7){
							console.log("hero selected an ability");
							unsortedTurnOrder.push(
								new turnImput(3,combatHero,combatHero, 
								combatHero.name + " uses " + Ability.name));
								combatPhase =2;
						}

						break;
						//single enemy target
					case 1:
						if(bc([10,11,12])){
							console.log("hero selected an ability");
							unsortedTurnOrder.push(
								new turnImput(3,combatHero,enemies[imput-10], 
								combatHero.name + " uses " + Ability.name));
								combatPhase =2;
							}
						break;

						//single teammate
					case 2:

						if(bc([8,9])){
							if(imput == 8) { var tg = sidehero1} else {var tg = sideHero2;}
                                                        console.log("hero selected an ability");
                                                        unsortedTurnOrder.push(
                                                                new turnImput(3,combatHero,tg,
                                                                combatHero.name + " uses " + Ability.name));
								combatPhase =2;
                                                        }
						break;

						//enemy team
					case 3:
						if(bc([10,11,12])){
                                                        console.log("hero selected an ability");
                                                        unsortedTurnOrder.push(
                                                                new turnImput(3,combatHero,"enemyTeam",
                                                                combatHero.name + " uses " + Ability.name));
								combatPhase =2;
                                                        }
						break;

						//hero team
					case 4:
						if(bc([7,8,9])){
                                                        console.log("hero selected an ability");
                                                        unsortedTurnOrder.push(
                                                                new turnImput(3,combatHero,"heroTeam",
                                                                combatHero.name + " uses " + Ability.name));
								combatPhase =2;
                                                        }
						break;

						//hero teammates
					case 5:
						if(bc([8,9])){
                                                        console.log("hero selected an ability");
                                                        unsortedTurnOrder.push(
                                                                new turnImput(3,combatHero,"teammates",
                                                                combatHero.name + " uses " + Ability.name));
								combatPhase =2;
                                                        }
						break;
				}


		} else if (combatImput == 6){
				//run code

				console.log("You ran away.")
				
				//push an entry to unsortedTurnOrder (see combatImput == 1)
				//makse sure the first param is a 6 (that tells us that we r trying to run)
				//just use enemy[0] as our target since we don't really have one
				//for the msg do whatever you think!

                                                                unsortedTurnOrder.push(
                                                                        new turnImput(6,combatHero,enemies[0],
                                                                        combatHero.name + " trys to run away!"));

				combatPhase = 2;
				
			}

	}

	if(combatPhase == 1){
	push();

		textSize(25);
		fill(0,0,0,50);
		noStroke();
		//upper
		rect(0,0,700,500);
		noStroke();
		//upper
		rect(0,0,700,500);
		//for btns
		rect(0,500,250,200);
		fill(0);
		text("Choose your target",300,450);

		fill(0,0,0,0);
		stroke(200, 20, 20);
		strokeWeight(10);
		

		//gray out the requiered combat blocks
		switch (targetType) {
				

		}

		//place red squares around elligable targets
				pop();
	}
	} else if(combatPhase == 2){
		if(sideHero1.hp >0){
		runAI(sideHero1);}
		for(var i in enemies){
			if(enemies[i].hp > 0){
			runAI(enemies[i]);}
		}
	
		for(var i in unsortedTurnOrder){
			turn = unsortedTurnOrder[i];

			if(effectSearch(turn.entity,1) > 0){
				unsortedTurnOder.push(10,turn.entity,turn.entity,turn.entity.name + " was singed from their burn.",0.1);
			}
			if(effectSearch(turn.entity,2) > 0){
				unsortedTurnOder.push(11,turn.entity,turn.entity,turn.entity.name + " was weakened from their poison.",0.1);
			}
			if(effectSearch(turn.entity,3) > 0){ //paralyze
				turn.type == 12;
				turn.msg == turn.entity + ' is paralyzed, so they are unable to do anything!';
			}
		}

		sortedTurnOrder = unsortedTurnOrder.sort(function(a, b){return a.spd - b.spd});
		turnsToProcess = sortedTurnOrder.length-1;
		
		clearButtons();
		Buttons.push( new Button(50,550,100,100,14,0,"Next"));
		loadBattleStats();

		combatPhase = 3;


	} else if(combatPhase == 3){

		combatTurnPhase = 0;
		combatPhase = 4;

	} else if(combatPhase == 4){
		
		if(combatTurnPhase == 0){
			//process turn data
			
			//set our turn to the next one
			currentTurn = sortedTurnOrder[turnsToProcess];

			//start geenrating a turn msg
			var turnMsg = currentTurn.msg;

			//check to see what kind of action is being done
			
			//normal attack
			if(currentTurn.type == 1){
				var dmg = dealDamage(currentTurn.entity,currentTurn.target);
				if(dmg < 1) dmg = 1;
				currentTurn.target.hp -= dmg;

				dmgChecks();
			}
			//wpn ability is used
			if(currentTurn.type == 2){
					combatHero.abCooldown = 5;
				switch(Ability){
					case 0:
						combatHero.effects.push(new effect(1,"Defensive Stance",0.5,1,0));
						console.log("activate defensive stance");
					break;
					case 1:
						combatHero.effects.push(new effect(0,"Charge",1,0,0));
						console.log("activate charge");
					break;
					case 2:
						combatHero.effects.push(new effect(2,"Overwatch",0.5,2,0));
						console.log("activate overwatch");
					break;
					case 3:
						console.log(enemies);
						for(var i in enemies){
							var dmg = 0.5 * dealDamage(enemies[i],currentTurn.target);
							if(dmg < 1) dmg = 1;
							enemies[i].hp -= Math.round(dmg);
							dmgChecks();
						}

						console.log("activate whirlwind");
					break;
					case 4:
						currentTurn.target.effects.push(new effect(1,"Chip Away",-0.5,1,0));
						console.log("activate chip away");
					break;
				}
			}

			//hero used an ability
			if(currentTurn.type == 3){
				//sets our ab cooldown
				if(abUsed == 1){
					combatHero.ab1Cool = 4;
				 } else {
					combatHero.ab2Cool = 4;
				 }
				abUsed = 0;
				
				for(var i in Ability.chunks){
					var chunk = Ability.chunks[i];
					
					switch(chunk.type){
							//single enemy damage
						case 0:
							var dmg = dealDamage(currentTurn.entity,currentTurn.target) 
								* chunk.param1;
                                			if(dmg < 1) dmg = 1;
                                			currentTurn.target.hp -= dmg;
                                			dmgChecks();
							break;
							//enemy team damage
						case 1:
							for(var i in enemies){
								var dmg = dealDamage(currentTurn.entity,eneies[i])
								* chunk.param1;
                                			
								if(dmg < 1) dmg = 1;
                                				eneemies[i].hp -= dmg;
                                				dmgChecks();
							}
							break;
							//user status condition
						case 2:
							combatHero.effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
							break;
							//user status condition
						case 3:
							currentTurn.target.effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
							break;
							//user status condition
						case 4:
							combatHero.effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
							sideHero1.effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
							sideHero2.effects.push(new effect(chunk.param1,
								Ability.name,chunk.param3,chunk.param2,0));
							break;
						case 5:
								for(var i in enemies){
								enemies[i].effects.push(new effect(chunk.param1,
									Ability.name,chunk.param3,chunk.param2,0));
								}
							break;
							//user status condition w/ a chance to enflict
						case 6:
							if(Math.random() <= chunk.param4){
								currentTurn.target.effects.push(new effect(chunk.param1,
									Ability.name,chunk.param3,chunk.param2,0));
							}
							break;
					}

				}

			}

			//load gui
			clearButtons();
			Buttons.push( new Button(50,500,100,100,14,0,"Next"));
			loadBattleStats();
			
			//move to displaying the data that was just processed
			combatTurnPhase = 1;
			
			if(currentTurn.type == 6){
				//insert a console log
				console.log("You tried to run away.")

				//here's our main logic
				var totalEnemySpd = 0;
				var totalTeamSpd = hero.spd;

				if (sideHero1 != 1) {
    				totalTeamSpd += sideHero1.spd;
				}
				
				if (sideHero2 != 2) {
				totalTeamSpd += sideHero2.spd;
				}
				
				for (var i in enemies) {
					console.log(enemies[i].spd);
					totalEnemySpd += enemies[i].spd;
				}

				if (totalTeamSpd > totalEnemySpd) {
					phase = 3;
					clearButtons();
					console.log("You ran away.");
				}
			}

			if(currentTurn.type == 10){//deal burning damage
				var dmg = (10 * effectSearch(currentTurn.entity, 1) 
					/ effectSearch(currentTurn.entity, 9))
					- (currentTurn.entity.def / 5);
				if(dmg < 1) dmg = 1;
				currentTurn.target.hp -= dmg;

				dmgChecks();
			}
			if(currentTurn.type == 11){//deal posion damage
				var dmg = (5 * effectSearch(currentTurn.entity, 2) 
					/ effectSearch(currentTurn.entity, 10))
					;
				if(dmg < 1) dmg = 1;
				currentTurn.target.hp -= dmg;

				dmgChecks();
			}

			//make sure buttons appear
			processButtons();
		}

		if(combatTurnPhase == 1){
			
			//display our turn message
			combatMessageBlock(currentTurn);
			
			//detects button click
			if(imput == 14) {
				//check if the battle is over
				checkForVictory();

				//move to the next turn
				turnsToProcess --;
				combatTurnPhase = 0;
			}

			//check if the round is over
			if(turnsToProcess <= -1){
				combatPhase = 5;
				sortedTurnOrder = [];
				unsortedTurnOrder = [];
				combatImput = 1;
				clearButtons();
			}
			processButtons();
		}

	} else if(combatPhase == 5){
		combatPhase = 0;
		checkForVictory();
		console.log(combatWon);
		clearButtons();
		if(!combatWon){
		
		combatHero.abCooldown --;
		if(combatHero.abCooldown < 0) combatHero.abCooldown = 0;

		for(var i in combatHero.effects){
			ef = combatHero.effects[i];
			console.log(ef);
			combatHero.effects[i].time -= 1;
			if(ef.time <= 0)combatHero.effects.splice(i,1);
		}
			loadBattleGui();
		}
	
	} else if(combatPhase == 6){
		if(combatOutcome){
			if(Buttons.length == 0){
				Buttons.push( new Button(50,500,100,100,14,0,"Next"));
			}
			push();
				textSize(50);
			fill(0);
				text("Rewards",100,100);
			textSize(25);
				text(combatHero.name + "\'s xp: " + combatHero.og.xp+" Currently level " + combatHero.og.level,100,150);
				fill(150);
				rect(100,170,300,50);
				fill(0,0,255);
				rect(100,170,300*(combatHero.og.xp/combatHero.og.xpND),50);

					var rewardMsgs = "";
				for(var i in rewards){
					image(items[rewards[i].id],100+110*i,300,100,100);
					text(rewards[i].name,100+110*i);
				}	
				fill(0);
				text(rewardMsgs,100,300);
			pop();


			//players w0n
			if(imput == 14){phase = 3;clearButtons();
				soundSystem.PAUSE('Battle');
				soundSystem.RESTART(newTile.sfx);
				soundSystem.PLAY(newTile.sfx);
			}
		} else {
			textSize(50);
			fill(0);
			text("Sorry! All heros have fainted, please try again!",350,350);
		}
	}
	//overworld
} else if (phase == 3){
	
		if(keyImput['editor']){
			phase = 5;
		}

	if(newTile.bg != -1){
		image(mapBGImages[newTile.bg],0,0,700,700);
	}

	
	loadMapImgs();
	
		ImgLoad();
	
	//
	//Load Map Tiles
	//
	
	var te = "false";
	for(var obj in newTile.objs){
		var o = newTile.objs[obj]
		if(colision(newTile.objs[obj]) && newTile.objs[obj].t  > 0
			
		){//collide with an obj
						//todo switch this to checking the obj's type

			console.log(stopPlayer);
			if(stopPlayer){
				//yVelo = 0;
				//xVelo = 0;
			}

					textSize(20);
					fill(255);
				if(newTile.objs[obj].t == 2){ //we are touching an enemy
					console.log('to battle!');
					newTile.objs[obj].t = 3;
					generateBattle();
					phase = 2;
					console.log(newTile.objs);
				}
				
				if (newTile.objs[obj].t == 4){ //we are at a blacksmith's
					shopOver = 5;
					msgDisplay("click 'q' to craft");
				}
				
				if (newTile.objs[obj].t == 5){ //merchant's
					shopOver = 6;
					msgDisplay("click " + findBind('interact') + " to sell!");
				}
				if (newTile.objs[obj].t == 6){ //wizard's
					shopOver = 7;
					msgDisplay("click " + findBind('interact') + " to enchant!");
				}
				if (newTile.objs[obj].t == 11){ //NPC
						currentNPC = newTile.objs[obj];
					shopOver = 11;
					msgDisplay(newTile.objs[obj].name );
				}
				if (newTile.objs[obj].t == 12){ //NPC
						//currentNPC = newTile.objs[obj];
						currentNPC = [newTile.objs[obj].name, newTile.objs[obj].chatChunks];
					shopOver = 12;
					msgDisplay('Door' );
				}
				if (newTile.objs[obj].t == 11223){ //campfire
					shopOver = 10;
					msgDisplay("click 'e' to switch your heros!");
				}
			te = "true";
			var stopPlayer = true;
			if(o.t == 1 && o.name != false){
				if(storyStep >= o.name) {
					stopPlayer = false;
					te = 'false';
				}
			}
			break;
		}else{
			te = "false";}
		text(te,200,100);
	}
	//sets the cx+cy based on rotation
	if(r == 90){
		cx = x + 15 + xVelo;
		cy = y;
	}
	else if (r == 0){
		cx = x;
		cy = y - 15 + yVelo;
	}
	else if (r == 270){
		cx = x - 15 + xVelo;
		cy = y;
	} 
	else if (r == 180){
		cx = x;
		cy = y + 15 + yVelo;
	}
		
	if(keyImput.left) r = 270;
	if(keyImput.right) r = 90;
	if(keyImput.up) r = 0;
	if(keyImput.down) r = 180;
	
	if(te == "false"){
	//detects key presses and moves player
	shopOver = 0;
		if(menu == 0 && phase == 3){
			if(keyImput.left && xVelo > -1*maxVelo) xVelo -= speedVelo;
			if(keyImput.right && xVelo < maxVelo) xVelo += speedVelo;
			if(keyImput.down && yVelo < maxVelo) yVelo += speedVelo;
			if(keyImput.up && yVelo > -1*maxVelo) yVelo -= speedVelo;
		
		}//end menu open check
		
		x += xVelo;
		y += yVelo;
	
	}//end colision check
		
	if(!keyImput.left && !keyImput.right) xVelo = 0;
	if(!keyImput.up && !keyImput.down) yVelo = 0;
	
	if(keyImput.left && keyImput.right) xVelo = 0;
	if(keyImput.up && keyImput.down) yVelo = 0;

	if(x < 21){
		restoreEnemies();
		mx --;	
		fill(200,20,20);
		x = 670;
		loadMapTiles();
	
	} else if(x > 680){
		restoreEnemies();
		mx ++;	
		fill(200,20,20);
		x = 30;
		loadMapTiles();

	} else if(y < 20){
	
		restoreEnemies();
		my --;	
		fill(200,20,20);
		y = 670;
		loadMapTiles();
	
	} else if(y > 680){
		restoreEnemies();
		fill( 200,20,20);
		my ++;	
		y = 30;
		loadMapTiles();

	}else {
		fill(0,0,0);
	}
	

	rect(0,0,20,700);
	rect(680,0,20,700);
	rect(0,0,700,20);
	rect(0,680,700,20);

	fill(220);
	
	//binds player to canvas
	//x=constrain(x,20,380);
	//y=constrain(y,20,380);
	
	text(mx + " - " + my,100,100);

	//
	//Display player and check particle
	//
	if(r == 270) playerImageRot = 0;
	if(r == 90) playerImageRot = 1;
	player(x,y,playerImageRot);
	cParticle(cx,cy);
	

	if(menu > 0){
		displayMenu(menu);

		if((4 >= menu && menu <= 1) && bc([1,2,3,4])){
			//clicks an inv nav btn

			addMenuButtons(imput);
			text("Glam Coins: " + glamCoins, 100,500);
			console.log('display item');
			console.log(menu);

		}

		switch(menu){

			case 1:
			
				if(imput == 2){//user clicks the 'items' tab
				}
				break; //end menu 1

			case 2:


				break; //end menu 2

		}

		//main inv tab???
		if(imput == 101){
			menuTab = 101;
			clearButtons();
			generateInventory();
			loadItems();
		}
		if(imput == 100){
			menuTab = 100;
			clearButtons();
			generateInventory();
			//12345
			displayInvItems();
		}
		if(imput == 22){
		}
		
		if(menuTab == 100){
			//menuTab = 101;
	
			processButtons();
	
			fill(0,0,0,75);
	
		}
		/*
		if(menuTab == 101){
				console.log("clearing filters");
				invFilters = [0,1,2,3];
				clearButtons();
				generateInventory();
				loadItems();
			
			if(imput == 9){
				console.log("going to the next page");
				pageOn ++;
				clearButtons();
				generateInventory();
				loadItems();
			}
			if(imput == 10){
				console.log("going to the previous page");
				pageOn --;
				clearButtons();
				generateInventory();
				loadItems();
			}
			rect(160,80,200,10);
			var gx = 0;
			var gy = 0;
			for(var i in inventory){
				itemType = (Object.getPrototypeOf(inventory[i]).constructor.name);
				
				if(i < (pageOn * 30)+1 && i >= (pageOn-1)*30) {//limits items to a given page
					if(typeMatch(inventory[i])){
						fill(47,22,22);
						rect(70+90*gx,145+90*gy,85,85);
						fill(77,22,22);
						rect(80+90*gx,155+90*gy,65,65);
						

						image(rarety[inventory[i].rarety-1],70+90*gx,145+90*gy,85,85);
						fill(255);
						if(itemType == "item") {
							//image(buttonImages[22],95+90*gx,170+90*gy,40,40);
							//text(inventory[i].amount + "x",75 + 90*gx,170+90*gy);
						}
					}
					if(gx == 5){
						gx = -1;
						gy ++;
					}
					if(pages > 1) text(pageOn + "/" + pages,600,460);
					gx ++;
				}
			}
			processButtons();

			gx = 0;
			gy = 0;

			for(var i in inventory){
					itemType = (Object.getPrototypeOf(inventory[i]).constructor.name);
				if(i < (pageOn * 30)+1 && i >= (pageOn-1)*30 && typeMatch(inventory[i])) {//limits items to a given page
					if(itemType == "item") {
						image(buttonImages[22],130+90*gx,155+90*gy,15,15);
						text(inventory[i].amount + "x",75 + 90*gx,170+90*gy);
					}
					if(gx == 5){
						gx = -1;
						gy ++;
					}
					if(pages > 1) text(pageOn + "/" + pages,600,460);
					gx ++;
				}
			}
				
		}
	
		if(menuTab == 1){
			strokeWeight(1);
	
			//display current recipie
			if(rDisplay == 0){
				textSize(10);
				text("Click on an item \nto see its recipie.",520,100);
			}



			if(imput == 33){
				clearButtons();
			}
			if(imput == 34){
				clearButtons();
			}
		}

		if(menuTab == 2){
		}
	
		if(menuTab == 5){
			var h = 0;
			text(heroData[invHero].name,400,100);
			for (var i = 0; i < 3; i ++){
				for(var f = 0; f < 3; f ++){
					fill(200,20,20);
					if(heroData[h] != undefined){
						if(heroData[h].level >= 1) fill (20,200,20);
					}
					rect(70+120*f,190+120*i,115,115);
					h ++;
				}
			}
			processButtons();
			
			var h = 0;
			for (var i = 0; i < 3; i ++){
				for(var f = 0; f < 3; f ++){
					if(h == heroSquad[0]){
						image(buttonImages[32], 70+120*f, 190+120*i,30,30);
					}
					if(h == heroSquad[1]){
						image(buttonImages[33], 70+120*f, 190+120*i,30,30);
					}
					if(h == heroSquad[2]){
						image(buttonImages[34], 70+120*f, 190+120*i,30,30);
					}
					h ++;
				}
			}

			if(swapDis){
				fill(100);
				rect(25,25,650,650);
				fill(0);
				text("Choose a replacemnt weapon",40,80);
				processButtons();
			}

			if(bc([0,1,2,3,4,5,6,7,8]) && !swapDis){
				clearButtons();
				openPartyManage();
				generateHeroViewButtons();
				invHero = imput;
				console.log("hero view swaped to " + heroData[invHero].name);
			}
			if(imput == 14){
				clearButtons();
				openPartyManage();
				heroSwap(0);
			}
			if(imput == 15){
				clearButtons();
				openPartyManage();
				heroSwap(1);
			}
			if(imput == 16){
				clearButtons();
				openPartyManage();
				heroSwap(2);
			}
			if(swapDis && imput == 51){
				console.log("swapping a weapon for another one!");
				console.log(wpnSwap);
				var ow = heroData[invHero].wpn;
				var nw = inventory[wpnSwap];

				inventory[wpnSwap] = new weapon(ow.type,ow.name,ow.damage,
					ow.rarety,ow.enchantment,ow.sprite);
				heroData[invHero].wpn = new weapon(nw.type,nw.name,nw.damage,
					nw.rarety,nw.enchantment,nw.sprite);
				swapDis = false;
				clearButtons();
				openPartyManage();
			}
			if(swapDis && imput == 53){
				console.log("swapping an armor for another one!");
				console.log(wpnSwap);
				var ow = heroData[invHero].ar;
				var nw = inventory[wpnSwap];

				inventory[wpnSwap] = new armor(ow.type,ow.name,ow.defence,
					ow.rarety,ow.enchantment,ow.sprite);
				heroData[invHero].ar = new armor(nw.type,nw.name,nw.defence,
					nw.rarety,nw.enchantment,nw.sprite);
				swapDis = false;
				clearButtons();
				openPartyManage();
			}
			if(!swapDis && imput == 45){
				swapDis = true;
				displayWeapons();
				console.log("generate wpn switch");
			}
			if(!swapDis && imput == 46){
				swapDis = true;
				displayWeapons(false);
				console.log("generate armor switch");
			}
		}
		*/
	}
} else if (phase == 4){

} else if (phase == 5){

	//rendering
	image(mapBGImages[newTile.bg],0,0,700,700);

	loadMapImgs();

	if(menu == 0){
	for(var i = 0; i < gridAmount; i ++){
		
		//horizontal lines
		line(0,i*gridSize,700,i*gridSize);
			
		for(var f = 0; f < gridAmount; f ++){
			//verticl lines
			line(f*gridSize,0,f*gridSize,700);

		}
	}

	//create mouse cursor
	push();

	fill(51, 204, 255);
	
	if(editDrag){
		fill(0, 102, 255);

		var currentX = gridSize * Math.ceil( mouseX / gridSize );
		if(currentX > startX) var currentX = gridSize * Math.floor( mouseX / gridSize );
		
		var currentY = gridSize * Math.ceil( mouseY / gridSize );
		//if(currentY < startY) var currentY = gridSize * Math.floor( mouseY / gridSize );


		rect(startX, startY, currentX - startX, currentY - startY);
	}

	rect(Math.floor(mouseX / gridSize) * gridSize,Math.floor(mouseY / gridSize) * gridSize,gridSize,gridSize);

	pop();
	} else {
		displayMenu(menu);
	}

}

}

function mousePressed(){
	if(phase == 5){//in editor mode
		if(!editDrag) { //start dragging
			editDrag = true;

			startX = Math.floor( mouseX / gridSize ) * gridSize;
			startY = Math.floor( mouseY / gridSize ) * gridSize;
		} else { //add a new object
			
			var currentX = gridSize * Math.ceil( mouseX / gridSize );
			//if(currentX < startX) var currentX = gridSize * Math.floor( mouseX / gridSize );
		
			var currentY = gridSize * Math.ceil( mouseY / gridSize );
			//if(currentY < startY) var currentY = gridSize * Math.floor( mouseY / gridSize );
			
			objectToAdd.x = startX;
			objectToAdd.y = startY;
			objectToAdd.w = currentX - startX;
			objectToAdd.h = currentY - startY;

			menu = 20;
			addMenuButtons(20);
		}
	}
}

var player = (x,y,r) => {
	push()	;
		translate(x,y);
		//rotate(r);
		fill(0);
		rect(-10,-10,20,20);
		ellipse(0,5,5,5);

		image(IzsakSprite[r],-45,-75,100,100);


	pop();


}


var cParticle = (x,y) => {
	push();
		translate(x,y);
		fill(0);
		ellipse(0,0,5,5);
	pop();
}

var mapobj = (x,y,h,w,t) => {
	push();

	if(t == 1){
		fill(20,200,20);
	} else if (t == 2) {
		fill(20,20,200);
	}

	rect(x,y,h,w);

	pop();
}

var msgDisplay = (txt) => {
	push();

		translate(x+30,y+25);

		text(txt,0,0);

	pop();
}


var battleStatBlock = (entity,x,y) => {
	push();
		translate(x,y);
	fill(255);
		rect(0,0,150,100,40);
	textSize(15);
	fill(0);
	text(entity.name,20,30);
	text(entity.level,110,30);

	fill(200,20,20);
	rect(20,35,100,20);
	fill(20,200,20);
	if(entity.hp > 0){
		rect(20,35,100*(entity.hp/entity.hpMax),20);
		var hpmsg = entity.hp + " / " + entity.hpMax;
	} else {
		var hpmsg = "Dead";

	}
	fill(0);
	text(hpmsg,23,51);

	pop();
}

var combatMessageBlock = (data) => {
	push();
		fill(0);

		text(data.msg,100,100);	
	
	pop();
}

