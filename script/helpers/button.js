function processButtons(){
	for (var i in Buttons){
		btn = Buttons[i];
		
		if(btn.t == 41 || btn.t == 52){
			image(items[btn.s],btn.x,btn.y,btn.w,btn.h);
		}
		
		//special code for the encahnting menu
		else if(btn.s != 0 && menu == 7){
			if((itemModal.filters[0] == 4 && showCat)|| btn.t == -1) {
				image(items[btn.s],btn.x,btn.y,btn.w,btn.h);
			
			}
			if((itemModal.filters[0] == 2  && showCat)|| btn.t == -4) {
				image(weapons[btn.s],btn.x,btn.y,btn.w,btn.h);
			}
		}

		else if(menu == 21 && phase == 5){
			image(mapImages[btn.s - 1].img[0],btn.x,btn.y,btn.w,btn.h);

		}

		//some code for the battle
		else if (phase == 2){
			if(btn.t == 2) {
				image(buttonImages[btn.s],btn.x,btn.y,btn.w,btn.h);
			}else if (btn.t == 76){
				image(statusImgs[btn.s],btn.x,btn.y,btn.w,btn.h);
			} else {
				image(buttonImages[btn.s],btn.x,btn.y,btn.w,btn.h);
			}
		}

		else if(btn.t == 42 || btn.t == 45 || btn.t == 51){
			var m = 0;
			if (menuTab == 101) m ++;
			image(weapons[btn.s+m],btn.x,btn.y,btn.w,btn.h);
			m=0;
		} else if(btn.t == 43 || btn.t==53 ){
			var m = 0;
			if (menuTab == 101) m ++;
			image(armorI[btn.s+m],btn.x,btn.y,btn.w,btn.h);
			m=0;
		} else if (btn.show == 2) { //no image jut txt
			push()
			fill("green")
			translate(btn.x,btn.y)
			rect(0,0,btn.w,btn.h,10)
			fill("black")
			text(btn.title,btn.w/4,(btn.h/2))

			pop()
		
		} else {
			//DEFAULT BUTTON DISPLAY
			try{
			image(buttonImages[btn.s],btn.x,btn.y,btn.w,btn.h);
			}
			catch{
			image(buttonImages[6],btn.x,btn.y,btn.w,btn.h);

			}
		}
	}
	showToolTips()
}

function showToolTips(){
	for(var i in Buttons){
		if (buttonHover(Buttons[i]) && Buttons[i].show== true) toolTip(Buttons[i]);
	}
}

function btnClicks(){
	for(var i in Buttons){
		btn = Buttons[i];
	if(buttonHover(btn) && mouseIsPressed && !mousePressedDown) {
		mousePressedDown = true;
		if(btn.t == 42 || btn.t == 43){
			if(menu == 5) return btn.text3;
			if(menuTab != 101) return 0;

		}
	
		if(btn.title == 'Delete'){
			actionForEditor = 0;
		} else if(btn.title == 'Left <--'){
			actionForEditor = 1;

		}  else if(btn.title == 'Right -->'){
			actionForEditor = 2;
		
		}

		if(menu == 7 && !showCat){
			if(btn.t == 51) return btn.text3;
			if(btn.t == 52) return btn.text3;
			if(btn.t == 53) return btn.text3;

			if(btn.t < -1) return btn.t;
			
			catSlot = btn.title-1;
			return btn.title;
		}
		if(menu == 7 && showCat){//in item modal

			return btn.text3;

		}
	
		if(menu == 21 && phase == 5){
			return btn.s;
		}

		else if(btn.t == 15) return btn.text3;
		else if (btn.t == 51) {wpnSwap = btn.text3; return btn.t;}
		else if (btn.t == 52) {wpnSwap = btn.text3; return btn.t;}
		else if (btn.t == 53) {wpnSwap = btn.text3; return btn.t;}
		else {return btn.t;console.log("normal return");}

	}
	}
		if(!mouseIsPressed) {
			mousePressedDown = false;
		}
	return 0;
}
//checks if a button is being hovered over
function buttonHover(over){
	if(mouseX > over.x && mouseX < over.x+over.w
	   && mouseY > over.y && mouseY < over.y + over.h
	){
	//check if y is between
		canDrag = false;
		return true;
	} else {return false;}
}

//P5 key press detetion functions
function clearButtons(){while(Buttons.length>0){Buttons.pop();}}

function over(obj){
	if(mouseX > obj.x && mouseX < obj.x+obj.w
		&& mouseY > obj.y && mouseY < obj.y + obj.h
	){
		return true;
	}
	return false;
}

class Button{
	constructor(x,y,h,w,t,s,tl,sh=false,d1="",d2="",d3=""){
		this.x =x;
		this.y =y;
		this.h =w;
		this.w =h;
		this.t =t;
		this.s =s;
		this.show = sh;
		this.title = tl;
		this.text1 = d1;
		this.text2 = d2;
		this.text3 = d3;
	}
}
	
