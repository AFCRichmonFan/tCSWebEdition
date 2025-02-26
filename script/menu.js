
function calculateChances ()  {

	resetChances();

	for(var i in catalysts){
		if(catalysts[i] != -1){
		     catalystRares[i] = catalysts[i].rarety;
		} else {
			catalystRares[i] = 0;
		}
	}

	var points = 0;
	var hold = 0;

	for (var i in catalystRares){
		cat = catalystRares[i];

		if(cat != 0){ //we have a cat in menu
			
			//first add the new points to out point total
			points += Edata.ppr[cat-1];

			//this will loop through our threshholds, basically checking if user has min points for each rarety
			for(var t in Edata.threshHolds){
				var thresh = Edata.threshHolds[t];

				//check to see if we have enough points to meet the next level threshold
				if(points >= thresh){
					//add to our chance
					chances[t] += Edata.ppp[t] * Edata.ppr[cat-1];
				}
			}

		}
	}

	for(var i in chances) {
		if(chances[i] > 100) chances[i] = 100;
	}	

	enchantCost = 0
	for(var i in catalystRares){
		cat = catalystRares[i]
		enchantCost += 2 * 100 * (3**cat)
	}
}


class saveDataArray {

	constructor () {
		this.saves = [];

		this.loginData = "";
	}
}

function saveCheck () {
	if(localStorage.getItem('saveData') == null){
		localStorage.setItem('saveData', JSON.stringify(new saveDataArray()));
	}
	
}

class gameSave {
	constructor(){
		this.heros = heroData;

		this.items = inventory;
		this.saveLocation = [[300,300],[4,7]];
		this.quests = [];

		for(var i in sideQuests){
			this.quests.push(sideQuests[i].step);
		}
	}

	load () {
		console.log('load up your save!');
	}

}


function detectMenuImput(menuu){
		if(menu < 5 && menu >0){
			if(imput < 5 && imput > 0){
				menu = imput;
				addMenuButtons(menu);
			}
		}

	if(phase == 1){
		switch(menu){
			case 0:
				if(imput == 1){ //new game
					phase = 3;
					clearButtons();
					soundSystem.RESTART(newTile.sfx);
					soundSystem.PLAY(newTile.sfx);
				}
				break;
			case 1: //load game save
				if(imput == 98){
					menu = 9;
					addMenuButtons(menu);
				}
				break;
		}
	} else {

	switch (menu){
		
		case 9:

			if(imput > 1){
				data = localStorage.getItem('saveData');
				data = JSON.parse(data);

				data = data.saves[imput - 2];

				heroData = []

				for(var i in data.heros){
					heroData.push(new hero(data.heros[i]));
				}

				inventory = data.items;

				for(var i in data.quests){
					sideQuests[i].step = data.quests[i];
				}

				mx = data.saveLocation[1][0];
				my = data.saveLocation[1][1];
				
				x = data.saveLocation[0][0];
				y = data.saveLocation[0][1];

				menu = 0;
				clearButtons();

			}

			break;

		case 10:

			if(imput == 1){
				saveCheck();

				data = localStorage.getItem('saveData');
				data = JSON.parse(data);

				data.saves.push(new gameSave);

				localStorage.setItem('saveData', JSON.stringify(data));
				menu = 0;

				clearButtons();
			}
			if(imput > 1){
				data = localStorage.getItem('saveData');
				data = JSON.parse(data);

				data.saves[imput] = new GameSave;
				
				localStorage.setItem('saveData', JSON.stringify(data));
				
				menu = 0;
				clearButtons();
				
			}

			break;


		case 13:

			if(imput == 5){
				menu = 0;
				clearButtons();
			}

			break;

		case 21:
			if(imput > 0){
				objectToAdd.s = imput - 1;

				//if we are in pen mode config
				if(editPenMode == 1){
		
					//set to normal pen mode
					editPenMode = 2;

					menu = 0;
					addMenuButtons(22);

					//quit
					return;
				}

				newObjects.push(new mapObj(
					objectToAdd.x,
					objectToAdd.y,
					objectToAdd.h,
					objectToAdd.w,
					
					objectToAdd.t,
					objectToAdd.s,
					[mx,my]

				));

				addMenuButtons(22);
				menu = 0;

				editDrag = false;
			}

			break;

		case 20:

			console.log(imput);
			if(imput == -1){
				menu = 0;
				clearButtons();
				addMenuButtons(22);
				editDrag = false;
			}

			if(imput > 0){
				objectToAdd.t = imput;
				if(imput == 99) objectToAdd.t = 0;
				menu = 21;
				addMenuButtons(menu);
			}

			break;

		case 12:

			if(imput != 12 && imput > 0) {
				currentQuest = JSON.parse(imput) -1;
				menu = 1;
				addMenuButtons(1);
				return;
			}

			break;


		case 11:
	
			if(imput == 5) {
				chat ++;
		
				//if our current ms
				if(chat == currentChunk.texts.length){
			//wipe out our dialouge box and close the menu
			clearButtons();
			menu = 0;
			w = true;
			chat = 0;
			itemModal.toggle = false;
			
				//quick refrence
				quest = currentChunk.quest;

			//does our current chunk move a specific sidequest forward?
			if(currentChunk.up == sideQuests[quest].step &&
				sideQuests[quest].step >= 0 //and our sidequest is unlocked
			) {
				//move that quest up a step
				sideQuests[quest].step ++;
				//update npc img + type if needed
				loadMapImgs()
				sideQuests[quest].complete();
				addMenuButtons(menu);

			}

			if(currentChunk.unlock != false //does our current chunk unlock a sidequest
				&& sideQuests[currentChunk.unlock].step == -1){//and is that sidequest currently locked

					sideQuests[currentChunk.unlock].step = 0; //unlock that sidequest
			}



			return;
		}

				addMenuButtons(menu);
			}
			break;

		case 1: //party inventory btn clicks
			//swap the hero who's stats are being displayed

			if(imput == 7){
				menu = 12;
				console.log('open side quest menu');
				addMenuButtons(menu);
			}

			if(imput >= 80) {
				invHero = imput - 80;
				addMenuButtons(menu);
			}

			if(imput == 51){
				console.log('Switch hero weapon');
				

				itemModal.filterLock = true;

                        	itemModal.calculateSize();
                        	itemModal.loadButtons();

                        
				itemModal.toggle = true;

				menu = 22;

				addMenuButtons(menu);

				itemModal.filters = [2];

				itemModal.reload();

				wpnSwapType = 1;
			}
			
			if(imput == 53){
				console.log('Switch hero armor');

				itemModal.filterLock = true;

                        	itemModal.calculateSize();
                        	itemModal.loadButtons();

                        
				itemModal.toggle = true;

				menu = 22;

				addMenuButtons(menu);

				itemModal.filters = [3];

				itemModal.reload();

				wpnSwapType = 2;

			}
			

			break;

		case 2: //inventory item display

			

			break;

		case 22:
			if(imput > 0){
				if(wpnSwapType == 1){
					var backup = inventory[wpnSwap];
					
					inventory.splice(wpnSwap,1);
					inventory.push(heroData[invHero].wpn);
					heroData[invHero].wpn = backup;
	
					menu = 1;
					addMenuButtons(menu);
					itemModal.toggle = false;
					itemModal.clearFilters();
				} else {
					var backup = inventory[wpnSwap];
					
					inventory.splice(wpnSwap,1);
					inventory.push(heroData[invHero].ar);
					heroData[invHero].ar = backup;

					menu = 1;
					addMenuButtons(menu);
					itemModal.toggle = false;
					itemModal.clearFilters();

				}
			}
			break;
		case 25: //play menu

			if(imput == 98){
				menu = 9;
				addMenuButtons(menu);
			}
			if(imput == 99){
				menu = 10;
				addMenuButtons(menu);
			}

		case 4: //settings

			if(imput == 98){
				menu = 9;
				addMenuButtons(menu);
			}
			if(imput == 99){
				menu = 10;
				addMenuButtons(menu);
			}
			break;

		case 5:

			console.log(imput);

			if(25 >= imput && imput >= 1){
				console.log("chose recipie");

				if(bsType == 0){
					rDisplay = WrecipieData[imput-10];
					//w = true;
					addMenuButtons(menu);
				} else {
					rDisplay = ArecipieData[imput-10];
					//w = true;
					addMenuButtons(menu);
				}
				if(invSearchA(rDisplay.item1)) {	
					Buttons.push(new Button(540,200,70,70,41,rDisplay.item1,false));}
				else{
					Buttons.push(new Button(540,200,70,70,42,0,false));}
				
				if(invSearchA(rDisplay.item2)) {
					Buttons.push(new Button(540,350,70,70,41,rDisplay.item2,false));}
				else{
					Buttons.push(new Button(540,350,70,70,42,0,false));}
	
				if(canCraft(rDisplay)){
					Buttons.push(new Button(540,500,75,75,72,22,"craft",true,"Craftable B)"));
				}
				displayR = true;
				
			}

			if(imput == 33){
				bsType = 0;
				w = true;
				rDisplay = 0;
				addMenuButtons(menu);
			}
			if(imput == 34){
				bsType = 1;
				w = false;
				rDisplay = 0;
				addMenuButtons(menu);
			}
			if(imput == 72){
				console.log("crafting time!");
				craftItem(rDisplay);
				addMenuButtons(menu);
				displayR = false;

			}

			break;

		case 6:



			if(imput > 0){
				//console.log(wpnSwap);
				sellItem = inventory[wpnSwap];
				
				sellAmount = 1;
				
				itemModal.reload();
			}
			
			if(sellItem != undefined){
				if(imput == -5){
					console.log("subtract");
					sellAmount --;
					if(sellAmount < 1) sellAmount = 1;
					if(typeOf(sellItem) == "weapon") sellAmount = 1;
					if(typeOf(sellItem) == "armor") sellAmount = 1;
				}
				if(imput == -6){
					console.log("Add");
					sellAmount ++;
					if(sellAmount > sellItem.amount) sellAmount = sellItem.amount;
					if(typeOf(sellItem) == "weapon") sellAmount = 1;
					if(typeOf(sellItem) == "armor") sellAmount = 1;
				}
				if(imput == -7){
					console.log("sold some items!");
					glamCoins += findPrice(sellItem);
					sellItem.amount -= sellAmount;
					console.log(wpnSwap);
					if(typeOf(sellItem) == "weapon") inventory.splice(wpnSwap,1);
					if(typeOf(sellItem) == "armor") inventory.splice(wpnSwap,1);
					sellItem = undefined;
					sellAmount = 1;
					wpnSwap = undefined;
					//clearButtons();
					//openMerchants();
					itemModal.reload();
				}
			}

			break;


		case 7: //wizards

			if(!showCat){
				if(imput == -2){
					catalysts = [-1,-1,-1,-1,-1];
					
					addMenuButtons(menu);
				}
				if(imput == -4){
					showCat = true;
					itemModal.filters = [2];
					addMenuButtons(menu);
				}
				if(imput == -3){
					var check = false;

					for(var i in catalysts){
						if(catalysts[i] == -1) check = true;
					}

					if(enchantWeapon == 0) check = true;

					if(glamCoins < enchantCost) return

					var hasCat = false
					for (var c in catalystRares){
						if(catalystRares[c] != 0) hasCat = true
					}

					if (!hasCat) return;

					if(!check) return;
					
					console.log('enchant time!');

					for(var i in catalysts){
						catalysts[i].amount --;
						
						if(catalysts[i] != -1){
							catalysts[i] = catalysts[i].rarety;
						} else {
							catalysts[i] = 0;
						}
					}

					

					enchant(enchantWeapon);

					console.log(inventory);

					catalysts = [-1,-1,-1,-1,-1];
				
					resetChances();

					enchantWeapon = 0;

					addMenuButtons(menu);


				}

				if(imput > 0){
					showCat = true;
					itemModal.filters = [4];
					addMenuButtons(menu);
					//itemModal.reload();

				}
			} else {
				if(imput > 0){
					
					if(itemModal.filters[0] == 4){
						console.log(imput);
	
						catalysts[catSlot] = inventory[imput];
						catalysts[catSlot].invLoc = imput;

						showCat = false;

						addMenuButtons(menu);
					} else {
	
						enchantWeapon = inventory[imput];
						
						console.log(enchantWeapon);
						enchantWeapon.invLoc = imput;

						showCat = false;

						addMenuButtons(menu);
						
					}
				}
			}

			break;

	}

}

}

function displaySellItem(){

	if(typeOf(sellItem) == "item"){
		Buttons.push(new Button(400,550,90,90,41,sellItem.id,sellItem.name,true));
	}
	if(typeOf(sellItem) == "weapon"){
		Buttons.push(new Button(400,550,90,90,42,sellItem.sprite,sellItem.name,true));
	}
	if(typeOf(sellItem) == "armor"){
		Buttons.push(new Button(400,550,90,90,43,sellItem.sprite+1,sellItem.name,true));
	}
}


function addMenuButtons (menuu){
			
	clearButtons();
	
	if(menuu < 5 && menuu >0){
		console.log('main inv');

		Buttons.push(new Button(55,25,95,60,1, 101,"Party",2));
		Buttons.push(new Button(155,25,215,60,2,102,"Inventory",2));
		Buttons.push(new Button(375,25,105,60,3,103,"  Map",2));
		Buttons.push(new Button(495,25,135,60,4,104,"Settings",2));
	}

	switch (menuu){

		case 0:
			Buttons.push(new Button(100,300,200,100,1,4,"New Game",true));
			Buttons.push(new Button(350,300,200,100,2,3,"Load Save",true));

			break;


		case 24:

			for(var i in roasters){
				console.log(roasters[i]);
				Buttons.push(new Button( 15,25 + 45 * i,40,40,1,0,'A Roaster',true));
				
			}

			if(roasterPreview > -1){
				push();

				textSize(25);

				loadMapImgs();

				text("Map tile Roaster", 500,30);

				for(var i in roasters[newTile.roaster]){
					enemy = roasters[newTile.roaster][i];

					translate(0, 30);

		text(enemy.name,500,60);
	}
	
				
			}

			break;

		case 22:
			
		if( phase == 5){
			Buttons.push(new Button( 15,25,40,40,-1,0,'Print to Console',true));
			Buttons.push(new Button( 15,75,40,40,-2,0,'Paint Mode Configuration',true));
			Buttons.push(new Button( 15,125,40,40,-3,0,'Drag + Drop Mode',true));
			Buttons.push(new Button( 15,175,40,40,-4,0,'Display Delete Buttons',true));
			Buttons.push(new Button( 15,225,40,40,-5,0,'Hide Delete Buttons',true));
			Buttons.push(new Button( 15,275,40,40,-6,0,'Edit Background',true));
			Buttons.push(new Button( 15,325,40,40,-7,0,'Edit Soundtrack',true));
			Buttons.push(new Button( 15,375,40,40,-8,0,'Change Tile Roaster',true));

			console.log('buttons for editor');

			if(!hideDeleteBtns){
			for(var i in newObjects){

				var o = newObjects[i];

				if(o.name[0] == mx && o.name[1] == my){
					Buttons.push(new Button (o.x,o.y,25,25,JSON.parse(i) + 1,0,'Delete',true));
					Buttons.push(new Button (o.x + 30,o.y,25,25,JSON.parse(i) + 1,0,'Left <--',true));
					Buttons.push(new Button (o.x + 60,o.y,25,25,JSON.parse(i) + 1,0,'Right -->',true));
				}
			}
			}
		}
			break;
	
		case 21:

			var x = 0;
			var y = 0;

			for(var i in mapImages){
				Buttons.push(new Button(20 + 60 * y,20 + 60 * x,50,50,1,JSON.parse(i) + 1,'',false));

				x ++;

				if (x > 10){
					x = 0;
					y ++;
				}
			}

			break;


		case 20:
		
			Buttons.push(new Button(10,10,50,50,-1,0,'Cancel',true));
			
			Buttons.push(new Button(100,110,100,100,1,0,'Normal Object',true));
			Buttons.push(new Button(100,220,100,100,4,0,'Blacksmith',true));
			Buttons.push(new Button(100,330,100,100,5,0,'Merchant',true));
			Buttons.push(new Button(100,440,100,100,6,0,'Wizard',true));
			Buttons.push(new Button(100,550,100,100,11,0,'NPC',true));
			
			//2nd row
			Buttons.push(new Button(210,110,100,100,2,0,'Ememy',true));
			Buttons.push(new Button(210,220,100,100,99,0,'Background Obj',true));

			break;

		case 13:
				Buttons.push(new Button(570,580,50,50,5,0,'close',true));

		
				if(rewardQuest.glamCoins > 0){
				
					console.log('reward some coins');

					glamCoins += rewardQuest.glamCoins;
				}

				if(rewardQuest.rewards.length > 0){

					console.log('reward some items');
				}	

				if(rewardQuest.hero != undefined){
					console.log('reward a new hero');

					heroData.push(allHeros[rewardQuest.hero]);
				}

			break;

		case 12:


			for(var i in sideQuests){
				if(sideQuests[i].step >= 0) {

					var disc = sideQuests[i].objectives[sideQuests[i].step];
					var type = 15;

					if(sideQuests[i].step >= sideQuests[i].objectives.length - 1){
						var disc = 'DONE';
						var type = 0;
						
					}

				Buttons.push(new Button(100 + 110*i,100,100,100,type,0,sideQuests[i].title,
					true,disc,
					'',JSON.parse(i)+1));
				}
			}

			break;

		case 11: //NPC dialouge

			if(chat == currentChunk.texts.length-1){
				Buttons.push(new Button(500,525,100,100,5,0));
			} else {
				Buttons.push(new Button(500,525,100,100,5,3));
			}

			break;

		case 1:
		
			
			Buttons.push( new Button (391,398,
				55,55,
				51,heroData[invHero].wpn.sprite,heroData[invHero].wpn.name,true ));
			
			Buttons.push( new Button (391,478,
				55,55,
				53,heroData[invHero].ar.sprite+1,heroData[invHero].ar.name,true ));


			var x = 0;
			var y = 0;

			for(var i in heroData){

				Buttons.push( new Button (40+100 * x,130+ 100 * y, 75, 75,JSON.parse(i)+80,(heroData[i].sprite + 16),heroData[i].name ,true ));


				for( var h in heroSquad){
					if(heroSquad[h] == i){
						Buttons.push( new Button(40+100 * x, 130+ 100 * y, 
							25, 25,0, 32+JSON.parse(h),'',false));
					}
				}



				if(x == 2) {x = 0; y ++;}

				x ++;
			}
			
			if (heroSquad[0] != invHero) { Buttons.push(new Button(380,230,45,45,10,32));
			

			}
			if (heroSquad[1] != invHero) Buttons.push(new Button(380,280,45,45,11,32));
			if (heroSquad[2] != invHero) Buttons.push(new Button(380,330,45,45,12,32));
			
			
			//Buttons.push(new Button(500,330,100,100,46,
				//heroData[invHero].wpn.sprite+1,heroData[invHero].ar.name,true ));

			Buttons.push(new Button(100,560,75,75,7,0,'Quests',true));

			break;
		case 2:
					itemModal.x = 50;
					itemModal.y = 150;
					itemModal.height= 600;
					itemModal.width = 500;

			itemModal.filterLock = false;

			itemModal.calculateSize();
			itemModal.loadButtons();

			itemModal.toggle = true;

			break;

		case 3:


			break;


		case 25:

			Buttons.push( new Button(100,200,80,50,98,0,"Load Save",true));
			Buttons.push( new Button(200,200,80,50,99,0,"New Game",true));

			break;

		case 5: //bs shop
			displayR = false;
			if(w){
				bsType = 0;
				var h = 0;
				for(var i in WrecipieData){
					rc = WrecipieData[i];
					Buttons.push(new Button(55+90*i,90+115*h,70,70,42,rc.c+1,rc.name,true,'','',JSON.parse(i)+10));
				}
			}else{
				bsType = 1;
				var h = 0;
				for(var i in ArecipieData){
					rc = ArecipieData[i];
					Buttons.push(new Button(55+90*i,90+115*h,70,70,
						43,rc.c+1,rc.name,true,'','',JSON.parse(i)+10));
				}
		
			}

			Buttons.push(new Button(350,29,50,50,33,0,"Weapons",true));
			Buttons.push(new Button(415,29,50,50,34,0,"Armor",true));


			break;

		case 6: //merch shop
			
			
			itemModal.y = 130;

			itemModal.height = 400;
			itemModal.filterLock = false;
			itemModal.clearFilters()

			itemModal.calculateSize();
			itemModal.loadButtons();

			itemModal.toggle = true;

			if(sellItem != undefined){
				Buttons.push(new Button(500,550,25,50,-5,0));
				Buttons.push(new Button(575,550,25,50,-6,0));
				
				if(sellItem.amount > 0 || sellItem.enchantment != undefined) Buttons.push(new Button(500,600,100,50,-7,0));
				

			}

			break;

		case 7: //wizards

			if(!showCat){

				calculateChances();

				var cats = [0,0,0,0,0];

				for(var i in catalysts){
					if(catalysts[i] != -1){
						cats[i] = catalysts[i].id;

					}
				}

				var wpnImg = 0;

				if(enchantWeapon != 0){
					wpnImg = enchantWeapon.sprite;
				}

				Buttons.push(new Button (50,50,150,150,-1,cats[0],1,0));
				Buttons.push(new Button (250,50,150,150,-1,cats[1],2,0));
				Buttons.push(new Button (150,200,150,150,-1,cats[2],3,0));
				Buttons.push(new Button (50,350,150,150,-1,cats[3],4,0));
				Buttons.push(new Button (250,350,150,150,-1,cats[4],5,0));
			
				Buttons.push(new Button (50,575,75,75,-2,0));
			
				Buttons.push(new Button (500,500,150,150,-3,0));
				Buttons.push(new Button (300,570,100,100,-4,wpnImg));
			} else {
					itemModal.toggle = true;
					itemModal.x = 50;
					itemModal.y = 150;
					itemModal.width= 400;
					itemModal.height = 500;
					itemModal.calculateSize();
					itemModal.filterLock = true;
					itemModal.loadButtons();

			}
			break;

		case 8: //brewers


			break;

		case 9: //load game save
			
			var data = localStorage.getItem('saveData');
			data = JSON.parse( data );

			console.log(data);	

			if(data == null){
				console.log("sorry, no save data was found");

				return;
			}		

			for(var i in data.saves){
				Buttons.push(new Button(300,50+80+( 80 * i),200,75, 2 + JSON.parse(i),0,'Old Save \n Izsak\s Level: '+
					data.saves[i].heros[0].level+'',true ));
			}

			break;


		case 10: //save game

			var currentData = new gameSave();

			
			var oldData = localStorage.getItem('saveData');
			console.log(data);
			
			Buttons.push(new Button(300,50+80+( 80 * 0),200,75, 1,0,'New Save',true ));
			if(data != undefined){
				data = JSON.parse( data );
				for(var i in data.saves){
					Buttons.push(new Button(300,50+80+( 80 * i),200,75, 2 + JSON.parse(i),0,'Old Save',true ));
				}
			}

			

			break;


	}
}

function displayMenu(menuu){
		detectMenuImput(menu);
	//generic menu data
	
	fill( 244, 164,  96 );

	if(phase == 1){
		switch(menu){
			case 0:
				push()
					fill(0)
					textSize(40)
					text("TCS", 250,250)
					text("WASD to move, 'Q' to interact", 150,450)
					text("'I' to open inventory", 150,510)


				pop()
		}

	} else {

	
	if(menu == 13){
		push();
		translate(70,450);
		rect(0,0,580,200,15);

		textSize(30);
		fill(0);

		text('Quest ' + rewardQuest.title + ' completed!', 20,40);

		translate(20,80);

		text('Items', 0,0);
		if(rewardQuest.rewards.length > 0){
			
		} else {
			text('None', 0,50);
		}
		

		text('Gold', 200,0);
		text(rewardQuest.glamCoins, 200,50);
		
		text('Heros', 400,0);
		if(rewardQuest.hero != undefined){
		push();

			textSize(10);
			text(allHeros[rewardQuest.hero].name, 400,50);

		pop();
			
		} else {
			text('None', 400,50);
		}

			pop();

	} else 

	if(menu == 11){

		rect(80,500,560,150,15);
	
		push();

		textSize(20);
		fill(0);
		text(currentNPC.name,100,530);
		text(currentChunk.texts[chat],100,570);
		

		pop();

	} else {
		if(phase != 1){
			rect(20,20,660,660,15);
		}
	}

	processButtons();

	switch (menuu) {
		
		case 1: //display party inventory
			
			image(statBG,250,50,600,600);
			var curHero = heroData[invHero];
			textSize(40);
	
			
			textSize(30);
			fill(0);
			text(curHero.name,390,145);
			text("Lvl: " + curHero.level,405,205);

			textSize(20);
			text("Glam Coins: " + glamCoins, 50,500);
			
			q = sideQuests[currentQuest];
			obj = q.objectives[q.step];

			text("Active Quest: " + q.title, 50,525);
			text("Objective: " + obj, 50,550);

			textSize(20);
			fill(20,20,200);
			rect(500,174,138*(curHero.xp / curHero.xpND),33,5);
			fill(0);
			text(curHero.xp + " / " + curHero.xpND,530,200);
			
			fill(200,20,20);11
			text(curHero.Attack(), 452,301);
			text("ATK", 442,344);
			
			fill(0,191,255);
			text(curHero.Speed(), 498,256);
			text("SPD", 440,256);
	
			fill(139,0,139);
			text(curHero.Defence(), 541,301);
			text("DEF", 540,256);
			
			fill(20,200,20);
			text(curHero.Health(), 495,345.5);
			text("HP", 540,344);

			fill(0)
			textSize(30)
			text(abilityList[curHero.wpn.ability].name, 465,435.5);
			text(abilityList[curHero.ability1].name, 465,515.5);

			processButtons();
			
			fill(255,255,255,50);
			rect(55,25,95,60,10);

			break; //end menu 0
		case 2:
			//items inventory
			//itemModal.clearFilters()
			itemModal.reload();
			itemModal.display();


			fill(255,255,255,50);
			rect(155,25,215,60,10);

			break;
		case 3:
			
			push();

			translate(100,100);

			fill(255);

			rect(0,0,493,493);

			fill(20,200,20,0);

			for(var i = 0; i < 17; i ++){


				for(var f = 0; f < 17; f ++){

					image(mapBGImages[tiles[i][f].bg],0 + 29 * i, 0 + 29 * f, 29, 29);

					rect(0 + 29 * i,0 + 29 * f,29,29);
				}
			}

			fill(20,20,200,50);

			rect(0 + 29 * mx,0 + 29 * my,29,29);


			pop();

			
			fill(255,255,255,50);
			rect(375,25,105,60);

			break;
		case 22:
			//empty items

			itemModal.display();

			break;

		case 5: //blacksmith's
			textSize(30);
			strokeWeight(5);
			for(var g = 0; g < 5; g++){
				for(var h = 0; h < 3; h++){
					rect(50+90*g,90+115*h,75,75);
				}
			}
			rect(540,200,75,75);
			rect(540,350,75,75);
			processButtons();
			text("Blacksmith's shop",90,70);
			strokeWeight(20);
			//line(500,0,500,700);
			
			if(displayR){
				fill(0)
				text(rDisplay.name,130,500);
				fill(200,20,20);
				
				
				textSize(20);
				if(invSearch(rDisplay.item1) >= rDisplay.amount1) fill(20,200,20);
				text(invSearch(rDisplay.item1) + "x",630,230);
	
				
				fill(200,20,20);
				if(invSearch(rDisplay.item2) >= rDisplay.amount2) fill(20,200,20);
				text(invSearch(rDisplay.item2) + "x",630,380);
	
				fill(255);
				text(rDisplay.amount1 + "x",630,270);
				text(rDisplay.amount2 + "x",630,420);
			}
			

			break;

		case 6: //merch shop


			push();
			fill('#667e99');
			rect(395,545,100,100);

			itemModal.reload()
			itemModal.display();
			
			textSize(25);
			text("Merchant's", 100,50);
			text("Glam Coins: " + glamCoins, 300,50);
			
			fill(255);
			textSize(20);
			
			if(sellItem != undefined){
				text(sellAmount + "x",540,585);
				text(findPrice(sellItem) + "g",610,585);
			}
			
			pop();
			break;




		case 6: //merch shop


			push();
			fill('#667e99');
			rect(395,545,100,100);

			itemModal.display();
			
			textSize(25);
			text("Merchant's", 100,50);
			text("Glam Coins: " + glamCoins, 300,50);
			
			fill(255);
			textSize(20);
			
			if(sellItem != undefined){
				text(sellAmount + "x",540,585);
				text(findPrice(sellItem) + "g",610,585);
			}
			
			pop();
			break;

		case 7: //wizards


			if(!showCat){
	
				push();

				fill(29,187,5);

				translate(500,50);

				rect(0,0,150,350);

				fill(0);

				text('COMMON',20,20);
				
				translate(0,350);

				fill(187,183,5);

				rect(0,0,150,-(chances[0] / 100 * 350));

				fill(0);
				if(chances[0] != 0) text('UNCOMMON',20,-chances[0]/100*350 + 20);
				
				fill(240,11,8);

				rect(0,0,150,-(chances[1] / 100 * 350));

				fill(0);
				
				if(chances[1] != 0) text('RARE',20,-chances[1]/100*350 + 20);
				fill(16,3,122);

				rect(0,0,150,-(chances[2] / 100 * 350));

				fill(0);
				if(chances[2] != 0) text('EPIC',20,-chances[2]/100*350 + 20);
				
				fill(131,0,193);

				rect(0,0,150,-(chances[3] / 100 * 350));

				fill(0);
				if(chances[3] != 0) text('MYTHICAL',20,-chances[3]/100*350 + 20);
				
				pop();

				fill(0)
				textSize(25)
				text("Glam Coins: " + glamCoins,150,570)
				text("Cost: " + enchantCost,150,600)
				textSize(15)
				if(glamCoins < enchantCost) 	text("Insufficent funds!",150,620)

				var hasCat = false
				for (var c in catalystRares){
					if(catalystRares[c] != 0) hasCat = true
				}
				if(!hasCat) text("Need a catalyst! ",150,640)

		
			} else {
				itemModal.display();
			}

			break;

	}
}
}


function generateInventory(){
}

function openBlacksmiths (w=true) {
}

function openMerchants () {
	console.log("Eh, come here to sell stuff have ye?");
	
	var gx = 0;
	var gy = 0;


	for(var i in inventory){
		if(i < (pageOn * 20)+1 && i >= (pageOn-1)*20) {//limits items to a given page\

			i = JSON.parse(i);
	
			itemType = (Object.getPrototypeOf(inventory[i]).constructor.name);
			console.log(itemType);
			if(typeMatch(inventory[i]) && (inventory[i].amount > 0 || inventory[i].enchantment != undefined)){
				if(itemType == "item"){
					Buttons.push( new Button(80 + 90*gx,150 + 90*gy,75,75,
						52,inventory[i].id,inventory[i].name,true,i));
				}
				else if(itemType == "weapon"){
					Buttons.push( new Button(80 + 90*gx,150 + 90*gy,75,75,
						51,inventory[i].sprite,inventory[i].name,true,i));
				}else if (itemType == "armor"){
					Buttons.push( new Button(80 + 90*gx,150 + 90*gy,75,75,
						53,inventory[i].sprite+1,inventory[i].name,true,i));
				}
				
				if(pages > 1 && pageOn != pages) Buttons.push(new Button(625,600,25,50,9,3,"next",true));
				if(pageOn !=1) Buttons.push(new Button(600,600,25,50,10,4,"back",true));
				
				if(gx == 4){
					gx = -1;
					gy ++;
				}
			gx ++;
			
		}

		
		}
	}
}

function openPartyManage () {
	var h = 0;
	for (var i = 0; i < 3; i ++){
		for(var f = 0; f < 3; f ++){
			if(heroData[h] != undefined){
				rect(80+120*f, 200+120*i,100,100);
				if(heroData[h].level >= 1) Buttons.push(new Button(80+120*f,200+120*i,100,100,
				h,0,heroData[h].name,true));
				
			}
			h++;
		}
	}
}

function heroSwap (slot) {

	console.log("side hero switched");
	var clickedHero = invHero;
	var swappedHero = heroSquad[slot];
	for(var i in heroSquad){
		if(heroSquad[i] == clickedHero){
			heroSquad[i] = swappedHero;
		}
	}
	heroSquad[slot] = clickedHero;			
	
	console.log(heroData[swappedHero].name + "was swapped out for" + heroData[clickedHero].name);
	console.log(heroSquad);
}




function displayInvItems () {
	Buttons.push(new Button(391,397,55,55,42,
		heroData[invHero].wpn.sprite+1,heroData[invHero].wpn.name,true,"Damage: "+heroData[invHero].wpn.damage));
	
	Buttons.push(new Button(391,482,55,55,43,
		heroData[invHero].ar.sprite+1,heroData[invHero].ar.name,true,"Defense: "+heroData[invHero].ar.defence));
	console.log("display weapons for " + heroData[invHero].name);
	
	Buttons.push(new Button(150,200,100,100,0,0,"main hero",true));
	Buttons.push(new Button(90,320,100,100,1,0,"side hero 1",true));
	Buttons.push(new Button(210,320,100,100,2,0,"side hero 2",true));
	
}

function displayWeapons(w=true) {
	clearButtons();
	var h = 0;
	var g = 0;
	for(var i in inventory){
		if(w){
		if(inventory[i].damage != undefined) {
			Buttons.push(new Button(100+100*h,100,75,75,51,
				inventory[i].sprite+1,inventory[i].name,true,i, "Damage: " + inventory[i].damage));
			h ++;
			if(h==5){
				h=0;
				g ++;
			}
		}
		} else {
		if(inventory[i].defence != undefined) {
			Buttons.push(new Button(100+100*h,100,75,75,53,
				inventory[i].sprite+1,inventory[i].name,true,i, "Defence: " + inventory[i].defence));
			h ++;
			if(h==5){
				h=0;
				g ++;
			}
		}

		}
	}
}

function loadItems () {

			Buttons.push(new Button(50,90,50,50,
				0,22,false));
			Buttons.push(new Button(110,90,50,50,
				1,0,false));
			Buttons.push(new Button(170,90,50,50,
				2,0,false));
			Buttons.push(new Button(230,90,50,50,
				3,0,false));
			Buttons.push(new Button(290,90,50,50,
				4,0,false));
	var gx = 0;
	var gy = 0;
	var sorted = true;
	if(invFilters == 0) sorted = false;
	
	pages = Math.ceil(inventory.length / 30);
	
	console.log("Pages: " + pages);
console.log(inventory.length + "length");
	for(var i in inventory){
		if(i < (pageOn * 30)+1 && i >= (pageOn-1)*30) {//limits items to a given page\

			i = JSON.parse(i);
	
			itemType = (Object.getPrototypeOf(inventory[i]).constructor.name);
			if(typeMatch(inventory[i])){
				console.log(itemType);
				if(itemType == "item"){
					Buttons.push( new Button(80 + 90*gx,150 + 90*gy,75,75,
						41,inventory[i].id,inventory[i].name,true));
				}
				else if(itemType == "weapon"){
					Buttons.push( new Button(80 + 90*gx,150 + 90*gy,75,75,
						42,inventory[i].sprite,inventory[i].name,true,
						"Damage: " + inventory[i].damage,
						"Weapon Class: " + inventory[i].type));
				}
				else if(itemType == "armor"){
					Buttons.push( new Button(80 + 90*gx,150 + 90*gy,75,75,
						43,inventory[i].sprite,inventory[i].name,true,
						"Defense: " + inventory[i].defence,
						"Armor Class: " + inventory[i].type));
				}
				
				if(pages > 1 && pageOn != pages) Buttons.push(new Button(625,600,25,50,9,3,"next",true));
				if(pageOn !=1) Buttons.push(new Button(600,600,25,50,10,4,"back",true));
				
				if(gx == 5){
					gx = -1;
					gy ++;
				}
			gx ++;
			
		}

		}
	}
}

function bc (tabs){
	for(var t in tabs){
		if(imput == tabs[t]) return true;
	}
	return false;
}

function typeMatch (id){
	for(var i in invFilters){
		if((typeOf(id) == "weapon" || typeOf(id) == "armor") && invFilters[i] == 1){
			return true;
		} else if (typeOf(id) == "item" && invFilters[i] == 0) {
			return true;
		}
	}
	return false;
}

function typeOf (item) {
	return (Object.getPrototypeOf(item).constructor.name);
}

let prices = [56, 168, 281, 393, 506];

function findPrice (item){
	var basePrice = prices[item.rarety-1] * sellAmount;
	if(typeOf(item) == "weapon"){
		return basePrice * 7;
	}
	return basePrice;
}



class Enchantment {

	constructor (n,r,b){
		this.name = n;
		this.rarety = r;
		this.blocks = b;
	}
}

class Block {
	constructor (t,p1=0,p2=0,p3=0,p4=0,p5=0,p6=0){
		this.type = t;
		this.p1 = p1;
		this.p2 = p2;
		this.p3 = p3;
		this.p4 = p4;
		this.p5 = p5;
		this.p6 = p6;
	}
}

const Edata = {
	ppp: [
		9,//uc
		3,//r
		0.7,//e
		0.3,//m
		
	],

	threshHolds: [
		0,//uc
		9,//r
		50,//e
		80//m
	],

	ppr : [
		1,
		4,
		10,
		35,
		50
	],

	

	wpns: [
		c = [
			new Enchantment (
				"Sharpened I",
				1,
				[
					new Block(
						5, 0.5
					),
				]
			)
		],
		uc = [
			new Enchantment (
				"Sharpened II",
				1,
				[
					new Block(
						5, 1
					),
				]
			)
		]
	]
};

var chances = [0,0,0,0];

let enchantCost = 0;

function resetChances () {
	chances = [0,0,0,0];
}

function enchant (item) {

	Rarety = 0;

	var roll = Math.random() * 100;

	for(var i in chances){
		console.log(chances[i] + ' >= ' + roll );
		if(chances[i] >= roll){
			Rarety ++;
		}
	}

	if(item.damage != undefined){
		//should work!!!
		var choice = Edata.wpns[Rarety][
		(Math.round( Math.random() * (Edata.wpns[Rarety].length - 1))) 
		];
	}
	console.log('You got: ');
	console.log(choice);

	//aplies the new enchantment!
	item.enchantment = choice;

	glamCoins -= enchantCost

	return;
}
