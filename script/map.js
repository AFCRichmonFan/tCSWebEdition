
//loads imgs for overworld tiles when moves to a new tile
function loadMapImgs(){

	if(phase == 5 && newObjects.length != 0) {

	var things = [];

	for(var i in newObjects){
		o = newObjects[i];

		if(o.name[0] == mx && o.name[1] == my){
			things.push(o);
		}
	}

	var objs = newTile.objs.concat(things); 

	} else {
		var objs = newTile.objs;
	}
			for (var q in objs){
				var obj = objs[q];
				push();
				noStroke();
					if(objs.t == 3){
						fill(200,20,20);
					} else {
						fill(20,200,20);
					}
                			//rect(obj.x, obj.y, obj.w, obj.h);
				pop();
					if(obj.t == 4) {
					} else {
						var ig;
						if(typeOf(obj.s) == 'Array'){
							//loop though4 each img for the stored obj
							ig = obj.s[0][2];
							for(var f in obj.s){
							//default img
								igChunk = obj.s[f]
								if(sideQuests[igChunk[0]].step >= igChunk[1]){
									ig=igChunk[2];
									if(igChunk.length == 4)
										obj.t = f[3]
								}
							}

						} else {
							ig = obj.s
						}
						push();

						imageMode(CENTER);

						translate(obj.x + obj.w / 2,obj.y + obj.h / 2);

						rotate(obj.r);
                				
						image(mapImages[ig].img[
							Math.floor(obj.tick)
							
						],0,0,obj.w,obj.h);

						pop();
						
						//detect an animated obj
						var img = mapImages[ig];
						if(img.size != 0){
							obj.tick += img.speed;
							if(obj.tick >= img.frames){
								obj.tick = 0;
							}
						}
					}
        		}

}

var mousePressedDown = false;

//changes enemies from defeated to alive when player leaves a tile on overworld
//revers enemies to their og XY positions when the player leaves a tile
function restoreEnemies(){
	for (var e in newTile.objs){
		var en = newTile.objs[e];
		if(en.t == 3){
			en.t = 2;
			en.x = en.ogx;
			en.y = en.ogy;
		}
	}
}
//loads imgs into overworld
function ImgLoad(){
try{
	for (let q = 0; q < i; q ++){
                var obj = lt[q];
		console.log("low imgs load");
                rect(obj.x, obj.y, obj.h, obj.w);
		console.log(obj.s);
         	//image(mapImages,obj.x,obj.y,obj.w,obj.h);
		if(obj.tick >= obj.fames){
			obj.tick = 0;
		}
        }}catch{};
}

var buffer = 10;

//cheks if player its something in ovewrworld
function colision(over,c){
	if(c.x > over.x&& c.x < over.x+over.w
	   && c.y > over.y&& c.y < over.y + over.h
	){
	//check if y is between
		return true;
	} else {
		return false;
	}
}
function loadMapTiles(){
	oldTile = newTile;
	newRow = tiles[mx];
	newTile = newRow[my];
	
	if(oldTile.sfx != newTile.sfx && oldTile != 0){
		soundSystem.PAUSE(oldTile.sfx);
		
		soundSystem.PLAY(newTile.sfx);
		soundSystem.RESTART(newTile.sfx);
	}

	objAmount = newTile.objs.length;
}


function loadMapBorders(){

for(var i = 0; i < 22; i ++){
	tiles.push(row = []);
	for(var f = 0; f < 22; f ++) {
		tiles[i].push(new mapTile('Forest',2,[],1,50));
			if(i == 0) tiles[i][f].objs.push(new mapObj(0,0,700,30,0,0));
			if(f == 0) tiles[i][f].objs.push(new mapObj(0,0,30,700,0,0));
			if(i == 17) tiles[i][f].objs.push(new mapObj(670,0,700,30,0,0));
	}
}
}


//allows map editor to change teh sfx for many tiles at once in a rectangular pattern
function changeMapSFX (sx,sy,ex,ey,sfxTrack){
	for(var x = sx; x < ex; x ++){
		for(var y = sy; y < ey; y ++){
			tiles[x][y].sfx = sfxTrack;
		}
	}
}

class mapTile{
	constructor(sfx,bg,objs,min=1,max=1) {
		this.sfx = sfx;
		this.max = max;
		this.min = min;
		this.roaster = 0;
		this.bg = bg;
		this.objs = objs;
	}

}
//for placable items in map tiles
class mapObj{
	constructor(x,y,h,w,t,s,n=false,c=false,q=0){
		this.x =x;
		this.y =y;

		this.ogx = x; //the og x/y pos for enemies so they can be returned to their original positions after chasing the hero
		this.ogy = y;

		this.xVelo = 0; //movements velocities if enemy
		this.yVelo = 0;

		this.checkPoints = {
			right: new checkPoint,
			up: new checkPoint,
			down: new checkPoint,
			left: new checkPoint
		};

		this.h =h;
		this.w =w;
		this.t =t;
		this.s =s;
		this.r = 0;
		if(typeOf(this.t) == 'Array'){
			this.r = this.t[1];
			this.t = this.t[0];
		}

			this.name = n;
			this.chatChunks = c;

		this.frames = this.s.frames;
		this.tick = 0;
		this.q=q
	}

	move () {
		//update check points locations

		this.moveCheckPoints();
		
		for(var i in this.checkPoints){
			var c = this.checkPoints[i];
			ellipse(c.x, c.y,5);
			for(var j in newTile.objs){
				var obj = newTile.objs[j];
				//
				
				//console.log(c);
				if(colision(obj,c)) {
					this.checkPoints[i].triggered = true;
				} else {
					
				}
			}
		}
		
		if(this.x > x && !this.checkPoints.right.triggered){
			this.x --;
		} else if(!this.checkPoints.left.triggered) {
			this.x ++;
		}
		
		//if enemy y is below player y and not against upper wall
		if (this.y > y  && !this.checkPoints.up.triggered){ 
			//if enemy up check is triggered, move enemy down to move off the obj
			this.y --;

			//if enemy is above player and not against lower wall
		} else if (!this.checkPoints.down.triggered){
			//this.checkPoints[i].triggered = false;
			this.checkPoints.up.triggered = false;

			//move enemy up
			this.y ++;
		}
	}

	moveCheckPoints () {
		this.checkPoints.left.x = this.x - this.w / 4;
		this.checkPoints.left.y = this.y + this.h / 2;
		
		this.checkPoints.right.x = this.x + this.w;
		this.checkPoints.right.y = this.y + this.h / 2;
		
		this.checkPoints.up.x = this.x + this.w / 2;
		this.checkPoints.up.y = this.y;
		
		this.checkPoints.down.x = this.x + this.w / 2;
		this.checkPoints.down.y = this.y + this.h;
	}
}

class chatChunk {
	constructor(t,m, q=0,u = -1,unlock=false){
		this.texts = t;
		this.minimum = m;
		this.quest = q;
		this.up = u;
		this.unlock = unlock;
		
	}
}

class mapImg {
	constructor (i,s=0,f=0,sp=1) {
		this.img;
		this.link = i;
		this.size = s;
		this.frames = f;
		this.speed = sp;
	}
}
