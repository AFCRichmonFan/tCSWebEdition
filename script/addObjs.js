function addAllObjs(){
tiles[0][0].objs.push( 
  	 new mapObj(100,0,100,100,0,8), 
 	 new mapObj(200,0,100,100,0,8), 
 	 new mapObj(300,0,100,100,0,8), 
 	 new mapObj(400,0,100,100,0,8), 
 	 new mapObj(500,0,100,100,0,8), 
 	 new mapObj(100,0,100,100,1,2), 
 	 new mapObj(200,0,100,100,1,2), 
 	 new mapObj(300,0,100,100,1,2), 
 	 new mapObj(400,0,100,100,1,2), 
 	 new mapObj(500,0,100,100,1,2), 
 	 new mapObj(600,0,100,100,1,4), 
 	 new mapObj(600,100,100,100,1,4), 
 	 new mapObj(600,200,100,100,1,4), 
 	 new mapObj(600,300,100,100,1,4), 
 	 new mapObj(600,400,100,100,1,4), 
 	 new mapObj(0,0,100,100,[1,180],4), 
 	 new mapObj(0,100,100,100,[1,180],4), 
 	 new mapObj(0,200,100,100,[1,180],4), 
 	 new mapObj(0,300,100,100,[1,180],4), 
 	 new mapObj(0,400,100,100,[1,180],4), 
); //outline of jailer's room
tiles[0][0].objs.push( 
  	 new mapObj(200,125,100,25,1,11), 
 	 new mapObj(200,25,100,25,0,11), 
 	 new mapObj(300,25,100,25,1,11), 
 	 new mapObj(300,125,100,25,1,11), 
 	 new mapObj(400,25,100,25,1,11), 
 	 new mapObj(400,125,100,25,1,11), 
 	 new mapObj(500,25,100,25,1,11), 
 	 new mapObj(500,125,100,25,1,11), 
);//vertical jail cell

//mothi sprite
tiles[0][0].objs.push( 
	new mapObj(400,100,100,100,1,[[0,0,20],[0,2,21]]), 
);

//table with key
tiles[0][0].objs.push( 
	new mapObj(525,375,75,75,11,[[0,0,16],[0,1,19]],"Table",
	  	[ //array of chat chunks
			new chatChunk(
				["The key lies on the table...\nYou pick it up!"],0,0,0
			),
			new chatChunk(
				["What could that key unlock?"],1,0
			)
		]), 
);

//enemies for first hallway
tiles[1][1].objs.push( 
	new mapObj(200,150,50,50,2,1), 
   new mapObj(350,250,50,50,2,1), 
   new mapObj(550,500,50,50,2,1), 
);



//Wizard at the end of L-1
tiles[1][7].objs.push( 
	new mapObj(400,600,100,200,1,15), 
	new mapObj(300,300,100,100,11,5,"Crazy Wizard",
		[ //array of chat chunks
			new chatChunk(
				["You must obtain the GOLDEN MEDALION\nto proced. Keep exploring\nuntil you find it!"],0,0,0
			),
			new chatChunk(
				["What could that key unlock?"],1,0
			)
		]
	),
);

//blacksmith
tiles[1][5].objs.push( 
	new mapObj(300,400,100,100,11,18,"Female Blacksmith",
		[ //array of chat chunks
			new chatChunk(
				["Feel free to use my anvil to make weapons or armor \nwith the items you've found"],0,0,0
			),
		]
	), 
   new mapObj(225,450,75,75,4,17), 
);


//test shops
tiles[0][0].objs.push( 
	//new mapObj(225,450,75,75,4,0),  
	//  new mapObj(100,400,50,50,5,1),
  //	 new mapObj(450,450,75,75,6,1), 
);

tiles[0][0].objs.push(
  	 new mapObj(100,200,100,100,1,9),
 	 new mapObj(200,200,100,100,0,9),
 	 new mapObj(300,200,100,100,1,9),
 	 new mapObj(400,200,100,100,1,9),
 	 new mapObj(500,200,100,100,1,9),
 	 new mapObj(100,200,100,100,0,5),
 	 new mapObj(200,200,100,100,0,13),
 	 new mapObj(300,200,100,100,8,5),
 	 new mapObj(400,200,100,100,11,5, "Mothi",
		[
			new chatChunk(
				['"HEY ISZAK, LET ME OUT WOULDA?!?!"','"I think the key is over there."'],0
			),
			new chatChunk(
				['"Thanks! Lets see if we can find a way out of here."'],1,0,1
			),
		]
	),
 	 new mapObj(500,200,100,100,0,5),
	new mapObj(125,50,50,50,11,14,"Etching on Wall",
	  	[ //array of chat chunks
			new chatChunk(
				["The bricks to your left are loose, you should be \n able to go through them"],0
			),
		]
	),
	//CHANGE THIS 300 TO 100
	new mapObj(100,500,100,100,11,[[0,0,15],[0,3,21,3]],"South Gate",
	[ //array of chat chunks
	  new chatChunk(
		  ["It seems the gate is locked..."],0
	  ),
	  new chatChunk(
		["*I should rescure Mothi before adventuring \nout there...*"],0,0
	),
	new chatChunk(
		["You unlock the gate \nand set forth on a great adventure!"],2,0,2,1
	),
  ]
), //gate blocking hall south
);//horizontal jail wall and doors

/*
class chatChunk {
	constructor(t,m, q=0,u = -1,unlock=false){
		this.texts = t;
		this.minimum = m;
		this.quest = q;
		this.up = u;
		this.unlock = unlock;
		
	}
}
*/


//ENEMIES
tiles[3][0].objs.push( 
	new mapObj(350,400,50,50,2,1), 
   new mapObj(450,550,50,50,2,1), 
   new mapObj(600,400,50,50,2,1), 
); 
tiles[4][0].objs.push( 
	new mapObj(100,500,50,50,2,1), 
); 
tiles[4][1].objs.push( 
	new mapObj(300,300,150,150,2,1), 
   new mapObj(150,375,75,75,2,1), 
   new mapObj(375,525,75,75,2,1), 
   new mapObj(450,225,75,75,2,1), 
); 
tiles[4][2].objs.push( 
	new mapObj(375,450,75,75,2,1), 
   new mapObj(150,300,75,75,2,1), 
   new mapObj(300,75,75,75,2,1), 
); 
tiles[3][1].objs.push( 
	new mapObj(225,300,75,75,2,1), 
   new mapObj(300,400,50,50,2,1), 
   new mapObj(300,150,50,50,2,1), 
); 
tiles[3][2].objs.push( 
	new mapObj(450,400,50,50,2,1), 
   new mapObj(150,100,50,50,2,1), 
); 
tiles[2][4].objs.push( 
	new mapObj(350,350,50,50,2,1), 
   new mapObj(150,400,50,50,2,1), 
   new mapObj(100,150,50,50,2,1), 
   new mapObj(550,400,50,50,2,1), 
); 
tiles[1][4].objs.push( 
	new mapObj(400,350,50,50,2,1), 
   new mapObj(550,400,50,50,2,1), 
   new mapObj(100,400,50,50,2,1), 
); 
tiles[2][2].objs.push( 
	new mapObj(200,100,0,-100,2,1), 
   new mapObj(300,100,50,50,2,1), 
); 
tiles[2][3].objs.push( 
	new mapObj(350,250,50,50,2,1), 
   new mapObj(150,150,50,50,2,1), 
); 
tiles[1][3].objs.push( 
	new mapObj(500,250,50,50,2,1), 
   new mapObj(350,50,50,50,2,1), 
); 
tiles[2][2].objs.push( 
	new mapObj(300,400,50,50,2,1), 
   new mapObj(150,450,75,75,2,1), 
); 
tiles[1][2].objs.push( 
	new mapObj(375,375,75,75,2,1), 
   new mapObj(525,525,75,75,2,1), 
); 
tiles[0][2].objs.push( 
	new mapObj(300,200,100,100,2,1), 
   new mapObj(400,300,100,100,2,1), 
); 
tiles[0][3].objs.push( 
	new mapObj(350,300,50,50,2,1), 
   new mapObj(350,425,25,25,2,1), 
   new mapObj(375,600,25,25,2,1), 
); 
tiles[0][4].objs.push( 
	new mapObj(300,250,50,50,2,1), 
   new mapObj(450,400,50,50,2,1), 
); 
tiles[0][5].objs.push( 
	new mapObj(350,400,50,50,2,1), 
   new mapObj(400,500,50,50,2,1), 
); 
tiles[0][6].objs.push( 
	new mapObj(400,450,50,50,2,1), 
   new mapObj(350,200,50,50,2,1), 
); 
tiles[1][6].objs.push( 
	new mapObj(50,500,50,50,2,1), 
   new mapObj(500,550,50,50,2,1), 
); 
tiles[1][5].objs.push( 
	new mapObj(150,100,50,50,2,1), 
); 
tiles[2][5].objs.push( 
	new mapObj(200,150,50,50,2,1), 
); 
tiles[2][6].objs.push( 
	new mapObj(250,300,50,50,2,1), 
);

tiles[0][0].objs.push(
  	 new mapObj(0,600,100,100,[1,180],4),
 	 new mapObj(0,500,100,100,[1,180],4),
 	 new mapObj(200,500,100,100,[1,90],4),
 	 new mapObj(200,600,100,100,1,4),
 	 new mapObj(300,500,100,100,[1,90],4),
 	 new mapObj(400,500,100,100,[1,90],4),
 	 new mapObj(500,500,100,100,[1,90],4),
 	 new mapObj(200,500,100,100,1,7),
 	 new mapObj(300,600,100,100,1,8),
 	 new mapObj(400,600,100,100,1,8),
 	 new mapObj(500,600,100,100,1,8),
 	 new mapObj(600,600,100,100,1,8),
 	 new mapObj(600,500,100,100,1,8),
); //jail lower walls
tiles[0][1].objs.push( 
  	 new mapObj(600,0,100,100,1,2), 
 	 new mapObj(200,0,100,100,1,2), 
 	 new mapObj(300,0,100,100,1,2), 
 	 new mapObj(400,0,100,100,1,2), 
 	 new mapObj(500,0,100,100,1,2), 
 	 new mapObj(200,300,100,100,[1,90],4), 
 	 new mapObj(300,300,100,100,[1,90],4), 
 	 new mapObj(400,300,100,100,[1,90],4), 
 	 new mapObj(500,300,100,100,[1,90],4), 
 	 new mapObj(600,300,100,100,[1,90],4), 
 	 new mapObj(100,300,100,100,[1,90],4), 
 	 new mapObj(0,200,100,100,[1,180],4), 
 	 new mapObj(0,100,100,100,[1,180],4), 
 	 new mapObj(0,0,100,100,[1,180],4), 
	 new mapObj(0,300,100,100,1,8),
); //hall from jail
tiles[0][1].objs.push(
  	 new mapObj(500,400,100,100,1,2),
 	 new mapObj(400,400,100,100,1,2),
 	 new mapObj(300,400,100,100,1,2),
 	 new mapObj(200,400,100,100,1,2),
 	 new mapObj(100,400,100,100,1,2),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(600,600,100,100,1,4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(0,400,100,100,[1,180],4),
 	 new mapObj(0,500,100,100,[1,180],4),
 	 new mapObj(0,600,100,100,[1,180],4),
 	 new mapObj(0,300,100,100,1,8),
); //top of leader's room
tiles[1][1].objs.push(
  	 new mapObj(0,0,100,100,1,2),
 	 new mapObj(100,0,100,100,1,2),
 	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(400,0,100,100,1,2),
 	 new mapObj(0,300,100,100,[1,90],4),
 	 new mapObj(100,300,100,100,[1,90],4),
 	 new mapObj(200,300,100,100,[1,90],4),
 	 new mapObj(300,300,100,100,[1,90],4),
 	 new mapObj(400,300,100,100,[1,90],4),
); //storage room hallway next tile
tiles[1][1].objs.push(
  	 new mapObj(600,0,100,100,1,4),
 	 new mapObj(600,100,100,100,1,4),
 	 new mapObj(600,200,100,100,1,4),
 	 new mapObj(600,300,100,100,1,4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(600,600,100,100,1,4),
 	 new mapObj(400,400,100,100,[1,180],4),
 	 new mapObj(400,500,100,100,[1,180],4),
 	 new mapObj(400,600,100,100,[1,180],4),
 	 new mapObj(400,300,100,100,[1,180],7),
 	 new mapObj(0,400,300,400,1,8),
); //vertical halway between storage hallway and stairs
tiles[1][2].objs.push( 
 	 new mapObj(600,0,100,100,1,2), 
 	 new mapObj(400,0,100,100,[1,180],4), 
 	 new mapObj(400,100,100,100,[1,180],4), 
 	 new mapObj(500,200,100,100,[1,90],4), 
 	 new mapObj(600,200,100,100,[1,90],4), 
);//bottom hall that intesects with storage hallway
tiles[1][2].objs.push(
  	 new mapObj(0,200,100,100,1,2),
 	 new mapObj(100,200,100,100,1,2),
 	 new mapObj(200,200,100,100,1,2),
 	 new mapObj(300,200,100,100,1,2),
 	 new mapObj(400,200,100,100,1,2),
 	 new mapObj(500,200,100,100,1,9),
 	 new mapObj(600,200,100,100,1,9),
 	 new mapObj(0,500,100,100,[1,90],4),
 	 new mapObj(100,500,100,100,[1,90],4),
 	 new mapObj(200,600,100,100,[1,180],4),
	new mapObj(200,500,100,100,[1,90],12), 
);//top of mess hall
tiles[2][2].objs.push(
  	 new mapObj(0,0,100,100,1,2),
 	 new mapObj(100,0,100,100,1,2),
 	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(400,0,100,100,1,2),
 	 new mapObj(500,0,100,100,1,2),
 	 new mapObj(600,0,100,100,1,2),
 	 new mapObj(0,200,100,100,[1,90],4),
 	 new mapObj(100,200,100,100,[1,90],4),
 	 new mapObj(200,200,100,100,[1,90],4),
 	 new mapObj(300,200,100,100,[1,90],4),
 	 new mapObj(400,200,100,100,[1,90],4),
 	 new mapObj(500,200,100,100,[1,90],4),
 	 new mapObj(600,200,100,100,[1,90],4),
);//continuation of hallway from storage to northeast
tiles[3][2].objs.push(
  	 new mapObj(0,0,100,100,1,2),
 	 new mapObj(100,0,100,100,1,2),
 	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(500,0,100,100,1,4),
 	 new mapObj(500,100,100,100,1,4),
 	 new mapObj(500,200,100,100,1,4),
 	 new mapObj(500,300,100,100,1,4),
 	 new mapObj(500,400,100,100,1,4),
 	 new mapObj(500,500,100,100,1,4),
 	 new mapObj(500,600,100,100,1,4),
 	 new mapObj(300,600,100,100,[1,180],4),
 	 new mapObj(300,500,100,100,[1,180],4),
 	 new mapObj(300,400,100,100,[1,180],4),
 	 new mapObj(300,300,100,100,[1,180],4),
 	 new mapObj(0,200,100,100,[1,90],4),
 	 new mapObj(100,200,100,100,[1,90],4),
 	 new mapObj(200,200,100,100,[1,90],4),
 	 new mapObj(300,200,100,100,[1,90],12),
); //t section betewen storage hallway, ca room and sport arena
tiles[1][0].objs.push( 
  	 new mapObj(600,600,100,100,1,12), 
 	 new mapObj(400,600,100,100,[1,180],4), 
 	 new mapObj(400,500,100,100,[1,180],4), 
 	 new mapObj(400,400,100,100,[1,180],4), 
 	 new mapObj(500,400,100,100,1,2), 
 	 new mapObj(600,400,100,100,1,2), 
);//ebow between north south hallway off storage hallway and stairs to level 4
tiles[2][0].objs.push(
	//northmost hallway
  	 new mapObj(0,400,100,100,1,2),
 	 new mapObj(200,400,100,100,1,2),
 	 new mapObj(100,400,100,100,1,2),
 	 new mapObj(300,400,100,100,1,2),
 	 new mapObj(400,400,100,100,1,2),
 	 new mapObj(500,400,100,100,1,2),
 	 new mapObj(600,400,100,100,1,2),
);
tiles[3][0].objs.push(
	//northmost hallway
  	 new mapObj(0,400,100,100,1,2),
 	 new mapObj(100,400,100,100,1,2),
 	 new mapObj(200,400,100,100,1,2),
);
tiles[2][0].objs.push(
	//northmost hallway
  	 new mapObj(0,600,100,100,[1,90],4),
 	 new mapObj(100,600,100,100,[1,90],4),
 	 new mapObj(600,600,100,100,[1,90],4),
);
tiles[3][0].objs.push(
	//northmost hallway
  	 new mapObj(200,600,100,100,[1,90],4),
 	 new mapObj(100,600,100,100,[1,90],4),
 	 new mapObj(0,600,100,100,[1,90],4),
);
tiles[2][0].objs.push(
  	 new mapObj(200,600,100,100,[1,90],12),
 	 new mapObj(500,600,100,100,1,12),
);
tiles[3][1].objs.push( 
  	 new mapObj(500,600,100,100,1,12), 
 	 new mapObj(300,600,100,100,[1,90],12), 
 	 new mapObj(600,500,100,100,1,4), 
 	 new mapObj(600,400,100,100,1,4), 
 	 new mapObj(600,300,100,100,1,4), 
 	 new mapObj(600,200,100,100,1,4), 
 	 new mapObj(200,600,100,100,[1,90],4), 
 	 new mapObj(100,600,100,100,[1,90],4), 
 	 new mapObj(0,500,100,100,[1,180],4), 
 	 new mapObj(0,400,100,100,[1,180],4), 
 	 new mapObj(0,300,100,100,[1,180],4), 
 	 new mapObj(0,200,100,100,[1,180],4), 
 	 new mapObj(0,100,100,100,[1,180],4), 
 	 new mapObj(600,100,100,100,1,4), 
 	 new mapObj(100,0,100,100,1,2), 
 	 new mapObj(300,0,100,100,1,2), 
	  	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(0,0,100,100,[1,180],4),
 	 new mapObj(600,0,100,100,1,4),
); //sports watching room
tiles[3][0].objs.push(
  	 new mapObj(300,600,100,100,[1,90],12),
 	 new mapObj(600,600,100,100,1,12),
 	 new mapObj(600,300,100,100,1,2),
 	 new mapObj(500,300,100,100,1,2),
 	 new mapObj(400,300,100,100,1,2),
 	 new mapObj(300,300,100,100,1,2),
 	 new mapObj(200,300,100,100,[1,180],4),
);//t join between noth hallway and sports watching room
tiles[4][0].objs.push(
  	 new mapObj(300,600,100,100,1,4),
 	 new mapObj(300,500,100,100,1,4),
 	 new mapObj(300,400,100,100,1,4),
 	 new mapObj(300,300,100,100,1,4),
 	 new mapObj(200,300,100,100,1,2),
 	 new mapObj(100,300,100,100,1,2),
 	 new mapObj(0,300,100,100,1,2),
 	 new mapObj(0,600,100,100,[1,90],12),
);//join between north hallway and sports arena

tiles[4][1].objs.push(
  	 new mapObj(0,0,100,100,[1,180],4),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(0,200,100,100,[1,180],4),
 	 new mapObj(0,300,100,100,[1,180],4),
 	 new mapObj(0,400,100,100,[1,180],4),
 	 new mapObj(0,500,100,100,[1,180],4),
 	 new mapObj(0,600,100,100,[1,180],4),
 	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(400,0,100,100,1,2),
 	 new mapObj(500,0,100,100,1,2),
 	 new mapObj(600,0,100,100,1,4),
 	 new mapObj(600,100,100,100,1,4),
 	 new mapObj(600,200,100,100,1,4),
 	 new mapObj(600,300,100,100,1,4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(600,600,100,100,1,4),
);//top of sports arena
tiles[3][3].objs.push(
  	 new mapObj(100,0,100,100,1,2),
 	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(500,0,100,100,1,2),
 	 new mapObj(600,0,100,100,1,4),
 	 new mapObj(600,100,100,100,1,4),
 	 new mapObj(600,200,100,100,1,4),
 	 new mapObj(600,300,100,100,1,4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(0,500,100,100,[1,180],4),
 	 new mapObj(0,400,100,100,[1,180],4),
 	 new mapObj(0,300,100,100,[1,180],4),
 	 new mapObj(0,200,100,100,[1,180],4),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(0,0,100,100,[1,180],4),
	  	 new mapObj(300,600,100,100,1,12),
 	 new mapObj(0,600,100,100,[1,180],4),
 	 new mapObj(400,600,100,100,[1,90],4),
 	 new mapObj(500,600,100,100,[1,90],4),
);//ca room

tiles[4][2].objs.push( 
  	 new mapObj(0,100,100,100,[1,180],4), 
 	 new mapObj(0,0,100,100,[1,180],4), 
 	 new mapObj(600,0,100,100,1,4), 
 	 new mapObj(600,100,100,100,1,4), 
 	 new mapObj(600,200,100,100,1,4), 
 	 new mapObj(600,300,100,100,1,4), 
 	 new mapObj(600,400,100,100,1,4), 
 	 new mapObj(600,500,100,100,1,4), 
 	 new mapObj(600,600,100,100,1,4), 
 	 new mapObj(0,600,100,100,[1,180],4), 
 	 new mapObj(0,500,100,100,[1,180],4), 
 	 new mapObj(0,400,100,100,[1,180],4), 
 	 new mapObj(0,300,100,100,[1,180],4), 
 	 new mapObj(0,200,100,100,[1,180],4), 
  	 new mapObj(300,200,100,100,1,9), 
 	 new mapObj(400,200,100,100,1,9), 
 	 new mapObj(500,200,100,100,1,9), 
);//bottom of sports arena and top of preproom
tiles[4][3].objs.push(
  	 new mapObj(600,0,100,100,1,4),
 	 new mapObj(600,100,100,100,1,4),
 	 new mapObj(600,200,100,100,1,4),
 	 new mapObj(0,0,100,100,[1,180],4),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(0,200,100,100,[1,180],4),
 	 new mapObj(100,300,100,100,[1,90],4),
 	 new mapObj(200,300,100,100,[1,90],4),
 	 new mapObj(300,300,100,100,[1,90],4),
 	 new mapObj(400,300,100,100,[1,90],4),
 	 new mapObj(500,300,100,100,[1,90],4),
);//bottom of preproom

tiles[3][4].objs.push(
  	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(400,0,100,100,1,2),
 	 new mapObj(500,0,100,100,1,2),
 	 new mapObj(0,0,100,100,[1,180],4),
 	 new mapObj(0,200,100,100,[1,180],12),
 	 new mapObj(100,600,100,100,[1,90],4),
 	 new mapObj(200,600,100,100,[1,90],4),
 	 new mapObj(300,600,100,100,[1,90],4),
 	 new mapObj(500,600,100,100,[1,90],4),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(600,300,100,100,1,4),
 	 new mapObj(600,200,100,100,1,4),
 	 new mapObj(600,100,100,100,1,4),
 	 new mapObj(600,0,100,100,1,4),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(400,600,100,100,[1,90],4),
 	 new mapObj(0,500,100,100,[1,90],12),
);//kitchen
tiles[1][3].objs.push( 
  	 new mapObj(200,0,100,100,[1,180],4), 
 	 new mapObj(200,100,100,100,[1,180],4), 
 	 new mapObj(200,200,100,100,[1,180],4), 
 	 new mapObj(200,300,100,100,[1,180],4), 
);//mess hall
tiles[2][2].objs.push( 
  	 new mapObj(500,300,100,100,1,4), 
 	 new mapObj(500,400,100,100,1,4), 
 	 new mapObj(500,500,100,100,1,4), 
 	 new mapObj(500,600,100,100,1,4), 
); //mess hall
tiles[2][3].objs.push( 
  	 new mapObj(500,0,100,100,1,4), 
 	 new mapObj(500,200,100,100,1,4), 
 	 new mapObj(500,100,100,100,1,4), 
 	 new mapObj(500,300,100,100,1,4), 
);//mess hall
tiles[2][3].objs.push( 
  	 new mapObj(0,400,100,100,[1,90],12), 
 	 new mapObj(200,400,100,100,1,12), 
 	 new mapObj(300,400,100,100,[1,90],4), 
 	 new mapObj(400,400,100,100,[1,90],4), 
 	 new mapObj(200,500,100,100,1,4), 
 	 new mapObj(200,600,100,100,1,4), 
 	 new mapObj(0,600,100,100,[1,180],4), 
 	 new mapObj(0,500,100,100,[1,180],4), 
);//bottom of east mess hall
tiles[1][3].objs.push(
  	 new mapObj(300,400,100,100,[1,90],4),
 	 new mapObj(400,400,100,100,[1,90],4),
 	 new mapObj(500,400,100,100,[1,90],4),
 	 new mapObj(600,400,100,100,[1,90],4),
);//bottom of west mess hall

tiles[2][2].objs.push(
  	 new mapObj(0,200,100,100,0,9),
 	 new mapObj(100,200,100,100,0,9),
 	 new mapObj(200,200,100,100,0,9),
 	 new mapObj(300,200,100,100,0,9),
 	 new mapObj(400,200,100,100,0,9),
 	 new mapObj(500,200,100,100,0,12),
);//top of east mess hall
tiles[2][4].objs.push(
  	 new mapObj(600,500,100,100,[1,90],4),
 	 new mapObj(500,500,100,100,[1,90],4),
 	 new mapObj(400,500,100,100,[1,90],4),
 	 new mapObj(300,500,100,100,[1,90],4),
 	 new mapObj(200,500,100,100,[1,90],4),
 	 new mapObj(100,500,100,100,[1,90],4),
 	 new mapObj(0,500,100,100,[1,90],4),
 	 new mapObj(200,0,100,100,1,4),
 	 new mapObj(0,0,100,100,[1,180],4),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(0,200,100,100,1,2),
 	 new mapObj(300,200,100,100,1,2),
 	 new mapObj(400,200,100,100,1,2),
 	 new mapObj(500,200,100,100,1,2),
 	 new mapObj(600,200,100,100,1,2),
 	 new mapObj(200,200,100,100,1,2),
 	 new mapObj(200,100,100,100,1,4),
);//t join between kitchen and mess hall

tiles[1][4].objs.push(
  	 new mapObj(0,500,100,100,[1,90],4),
 	 new mapObj(100,500,100,100,[1,90],4),
 	 new mapObj(200,500,100,100,[1,90],4),
 	 new mapObj(300,500,100,100,[1,90],4),
 	 new mapObj(400,500,100,100,[1,90],4),
 	 new mapObj(500,500,100,100,[1,90],4),
 	 new mapObj(600,500,100,100,[1,90],4),
 	 new mapObj(400,200,100,100,1,2),
 	 new mapObj(500,200,100,100,1,2),
 	 new mapObj(600,200,100,100,1,2),
 	 new mapObj(400,100,100,100,1,4),
 	 new mapObj(400,0,100,100,1,4),
 	 new mapObj(0,200,100,100,[1,0],2),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(0,0,100,100,[1,180],4),
 	 new mapObj(300,200,100,100,1,2),
);//hallway out of kitchen/mess hall t join
tiles[0][2].objs.push( 
  	 new mapObj(600,0,100,100,1,4), 
 	 new mapObj(600,200,100,100,1,4), 
 	 new mapObj(600,100,100,100,1,4), 
 	 new mapObj(600,200,100,100,1,4), 
   	 new mapObj(600,500,100,100,[1,90],4), 
 	 new mapObj(600,200,100,100,1,2),  
	new mapObj(0,0,100,100,[1,180],4), 
 	 new mapObj(0,100,100,100,[1,180],4), 
 	 new mapObj(0,200,100,100,[1,180],4), 
 	 new mapObj(0,300,100,100,[1,180],4), 
 	 new mapObj(0,400,100,100,[1,180],4), 
 	 new mapObj(100,500,100,100,[1,90],4), 
 	 new mapObj(200,500,100,100,[1,90],12), 
 	 new mapObj(500,500,100,100,1,12), 
  	 new mapObj(500,600,100,100,1,4), 
 	 new mapObj(200,600,100,100,[1,180],4), 
);//bpttom of leader's room
tiles[0][3].objs.push(
  	 new mapObj(500,0,100,100,1,4),
 	 new mapObj(500,100,100,100,1,4),
 	 new mapObj(500,200,100,100,1,4),
 	 new mapObj(500,300,100,100,1,4),
 	 new mapObj(500,400,100,100,1,4),
 	 new mapObj(500,500,100,100,1,4),
 	 new mapObj(500,600,100,100,1,4),
 	 new mapObj(200,600,100,100,[1,180],4),
 	 new mapObj(200,500,100,100,[1,180],4),
 	 new mapObj(200,400,100,100,[1,180],4),
 	 new mapObj(200,300,100,100,[1,180],4),
 	 new mapObj(200,200,100,100,[1,180],4),
 	 new mapObj(200,100,100,100,[1,180],4),
 	 new mapObj(200,0,100,100,[1,180],4),
);//hallway south of leader's room
tiles[0][4].objs.push(
  	 new mapObj(500,0,100,100,1,4),
 	 new mapObj(500,100,100,100,1,4),
 	 new mapObj(200,0,100,100,[1,180],4),
 	 new mapObj(200,200,100,100,[1,180],4),
 	 new mapObj(200,300,100,100,[1,180],4),
 	 new mapObj(200,400,100,100,[1,180],4),
 	 new mapObj(200,500,100,100,[1,180],4),
 	 new mapObj(200,600,100,100,[1,180],4),
 	 new mapObj(600,200,100,100,1,2),
 	 new mapObj(500,200,100,100,1,2),
 	 new mapObj(600,500,100,100,[1,90],4),
 	 //new mapObj(500,500,100,100,1,4),
 	 new mapObj(500,600,100,100,1,4),
 	 new mapObj(500,500,100,100,1,12),
 	 new mapObj(200,100,100,100,[1,180],4),
);//t join between leader's hallway and kitchen hallway
tiles[0][5].objs.push( 
  	 new mapObj(500,300,100,100,1,12), 
 	 new mapObj(600,300,100,100,[1,90],4), 
 	 new mapObj(500,400,100,100,1,4), 
 	 new mapObj(500,500,100,100,1,4), 
 	 new mapObj(500,600,100,100,1,4), 
 	 new mapObj(200,600,100,100,[1,180],4), 
 	 new mapObj(200,500,100,100,[1,180],4), 
 	 new mapObj(200,300,100,100,[1,180],4), 
 	 new mapObj(200,400,100,100,[1,180],4), 
 	 new mapObj(200,200,100,100,[1,180],4), 
 	 new mapObj(200,100,100,100,[1,180],4), 
 	 new mapObj(200,0,100,100,[1,180],4), 
 	 new mapObj(500,0,100,100,1,2), 
 	 new mapObj(600,0,100,100,1,2), 
);//t join betewen west hallway and hallway below kitchen hall

tiles[1][5].objs.push(
  	 new mapObj(0,0,100,100,1,2),
 	 new mapObj(100,0,100,100,1,2),
 	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(300,0,100,100,1,2),
 	 new mapObj(400,0,100,100,1,2),
 	 new mapObj(500,0,100,100,1,2),
 	 new mapObj(600,0,100,100,1,2),
 	 new mapObj(0,200,100,100,[1,90],4),
 	 new mapObj(200,200,100,100,[1,90],4),
 	 new mapObj(300,200,100,100,[1,90],4),
 	 new mapObj(400,200,100,100,[1,90],4),
 	 new mapObj(500,200,100,100,[1,90],4),
 	 new mapObj(600,200,100,100,[1,90],4),
 	 new mapObj(100,200,100,100,[1,90],4),
);//hallway below kitchen hall
tiles[2][5].objs.push(
  	 new mapObj(100,200,100,100,[1,90],12),
 	 new mapObj(0,0,100,100,1,2),
 	 new mapObj(100,0,100,100,1,2),
 	 new mapObj(200,0,100,100,1,2),
 	 new mapObj(300,0,100,100,1,4),
 	 new mapObj(300,100,100,100,1,4),
 	 new mapObj(300,200,100,100,1,4),
 	 new mapObj(300,300,100,100,1,4),
 	 new mapObj(300,400,100,100,1,4),
 	 new mapObj(300,500,100,100,1,4),
  	 new mapObj(0,200,100,100,[1,90],4), 
 	 new mapObj(100,300,100,100,[1,180],4), 
 	 new mapObj(100,500,100,100,[1,180],4), 
 	 new mapObj(100,400,100,100,[1,180],4), 
 	 new mapObj(100,600,100,100,[1,180],4), 
 	 new mapObj(300,600,100,100,1,4), 
);//top of loop to sleeping
tiles[0][6].objs.push(
  	 new mapObj(200,0,100,100,[1,180],4),
 	 new mapObj(200,100,100,100,[1,180],4),
 	 new mapObj(200,200,100,100,[1,180],4),
 	 new mapObj(200,300,100,100,[1,180],4),
 	 new mapObj(200,400,100,100,[1,180],4),
 	 new mapObj(200,500,100,100,[1,180],4),
 	 new mapObj(200,600,100,100,[1,180],4),
	  	 new mapObj(500,0,100,100,1,4),
 	 new mapObj(500,100,100,100,1,4),
 	 new mapObj(500,200,100,100,1,4),
 	 new mapObj(600,600,100,100,[1,90],4),
 	 new mapObj(500,400,100,100,1,2),
 	 new mapObj(600,400,100,100,1,2),
 	 new mapObj(500,600,100,100,1,12),
 	 new mapObj(500,300,100,100,1,4),
);//t juncion loop to hallway
tiles[2][6].objs.push(
  	 new mapObj(200,600,100,100,[1,90],4),
 	 new mapObj(100,600,100,100,[1,90],4),
 	 new mapObj(0,600,100,100,[1,90],4),
 	 new mapObj(300,500,100,100,1,4),
 	 new mapObj(300,400,100,100,1,4),
 	 new mapObj(300,300,100,100,1,4),
 	 new mapObj(300,200,100,100,1,4),
 	 new mapObj(300,0,100,100,1,4),
 	 new mapObj(300,100,100,100,1,4),
 	 new mapObj(100,0,100,100,[1,180],4),
 	 new mapObj(100,100,100,100,[1,180],4),
 	 new mapObj(100,200,100,100,[1,180],4),
 	 new mapObj(100,300,100,100,[1,180],4),
 	 new mapObj(0,400,100,100,1,2),
 	 new mapObj(100,400,100,100,1,2),

);//bottom of loop to sleeping
tiles[1][6].objs.push( 
  	 new mapObj(0,600,100,100,[1,90],4), 
 	 new mapObj(100,600,100,100,[1,90],4), 
 	 new mapObj(200,600,100,100,[1,90],4), 
 	 new mapObj(300,600,100,100,[1,90],4), 
 	 new mapObj(400,600,100,100,[1,90],4), 
 	 new mapObj(500,600,100,100,[1,90],4), 
 	 new mapObj(500,0,100,100,1,4), 
 	 new mapObj(500,100,100,100,1,4), 
 	 new mapObj(500,200,100,100,1,4), 
 	 new mapObj(500,300,100,100,1,4), 
 	 new mapObj(100,300,100,100,[1,180],4), 
 	 new mapObj(100,200,100,100,[1,180],4), 
 	 new mapObj(100,100,100,100,[1,180],4), 
 	 new mapObj(100,0,100,100,[1,180],4), 
 	 new mapObj(0,400,100,100,1,2), 
 	 new mapObj(100,400,100,100,1,2), 
 	 new mapObj(600,400,100,100,1,2), 
 	 new mapObj(500,400,100,100,1,2), 
 	 new mapObj(400,400,100,100,1,2), 
 	 new mapObj(200,400,100,100,1,2), 
 	 new mapObj(600,600,100,100,[1,90],4), 
);//bototm of sleeping room
tiles[1][5].objs.push(
  	 new mapObj(200,300,100,100,1,2),
 	 new mapObj(300,300,100,100,1,2),
 	 new mapObj(400,300,100,100,1,2),
 	 new mapObj(500,600,100,100,1,4),
 	 new mapObj(500,500,100,100,1,4),
 	 new mapObj(500,400,100,100,1,4),
 	 new mapObj(500,300,100,100,1,4),
 	 new mapObj(100,300,100,100,[1,180],4),
 	 new mapObj(100,400,100,100,[1,180],4),
 	 new mapObj(100,500,100,100,[1,180],4),
 	 new mapObj(100,600,100,100,[1,180],4),
);//top of sleeping room
tiles[0][7].objs.push(
  	 new mapObj(200,500,100,100,[1,180],4),
 	 new mapObj(200,400,100,100,[1,180],4),
 	 new mapObj(200,200,100,100,[1,180],4),
 	 new mapObj(200,0,100,100,[1,180],4),
 	 new mapObj(200,100,100,100,[1,180],4),
 	 new mapObj(500,200,100,100,1,4),
 	 new mapObj(500,100,100,100,1,4),
 	 new mapObj(500,0,100,100,1,4),
 	 new mapObj(300,600,100,100,[1,90],4),
 	 new mapObj(400,600,100,100,[1,90],4),
 	 new mapObj(600,600,100,100,[1,90],4),
 	 new mapObj(500,600,100,100,[1,90],4),
 	 new mapObj(200,300,100,100,[1,180],4),
 	 new mapObj(500,300,100,100,1,2),
 	 new mapObj(600,300,100,100,1,2),
); //elbow join betewen west hall and storage
tiles[1][7].objs.push(
 	 new mapObj(300,100,100,100,1,2),
 	 new mapObj(200,100,100,100,1,2),
 	 new mapObj(100,100,100,100,1,2),
 	 new mapObj(0,600,100,100,[1,90],4),
 	 new mapObj(100,600,100,100,[1,90],4),
 	 new mapObj(200,600,100,100,[1,90],4),
 	 new mapObj(0,300,100,100,1,2),
 	 new mapObj(0,200,100,100,[1,180],4),
 	 new mapObj(0,100,100,100,[1,180],4),
 	 new mapObj(300,600,100,100,[1,90],12),
	  	 new mapObj(500,100,100,100,1,2), 
 	 new mapObj(400,100,100,100,1,2),
	  	 new mapObj(600,100,100,100,1,4),
 	 new mapObj(600,200,100,100,1,4),
 	 new mapObj(600,300,100,100,1,4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(600,600,100,100,1,4),
);//west storage
tiles[2][1].objs.push(
  	 new mapObj(500,0,100,100,1,4),
 	 new mapObj(500,100,100,100,1,4),
 	 new mapObj(500,200,100,100,1,4),
 	 new mapObj(200,0,100,100,[1,180],4),
 	 new mapObj(200,100,100,100,[1,180],4),
 	 new mapObj(200,200,100,100,[1,180],4),
 	 new mapObj(200,600,100,100,[1,90],4),
 	 new mapObj(300,600,100,100,[1,90],4),
 	 new mapObj(400,600,100,100,[1,90],4),
 	 new mapObj(500,600,100,100,[1,90],4),
 	 new mapObj(600,500,100,100,1,4),
 	 new mapObj(100,500,100,100,[1,180],4),
 	 new mapObj(100,300,100,100,1,4),
 	 new mapObj(100,400,100,100,[1,180],4),
 	 new mapObj(600,400,100,100,1,4),
 	 new mapObj(200,300,100,100,1,2),
 	 new mapObj(500,300,100,100,1,2),
); //final boss portal
tiles[1][3].objs.push(
  	 new mapObj(300,500,100,100,1,2),
 	 new mapObj(200,500,100,100,1,2),
 	 new mapObj(100,500,100,100,1,2),
 	 new mapObj(400,600,100,100,1,4),
 	 new mapObj(400,500,100,100,1,4),
 	 new mapObj(0,500,100,100,[1,180],4),
 	 new mapObj(0,600,100,100,[1,180],4),
);//top of storage room
tiles[0][1].objs.push( 
  	 new mapObj(300,150,50,50,2,1), 
 	 new mapObj(500,200,50,50,2,1), 
);//enemies for storage hallway
}
