function typeIs(item){
	return Object.getPrototypeOf(item).constructor.name;
}


var toolTip = (btn) => {
	push();
		if(mouseY > 600) translate(0,-100);
		if(mouseX > 500) translate(-200,0);
		translate(mouseX,mouseY);
	fill(200);	
	rect(0,0,200,100,5);
	fill(0);
	textSize(20)
	text(btn.title,10,20);
	textSize(15);
	if(typeIs(btn.text1) != 'Number') text(btn.text1,10,40);
	if(typeIs(btn.text2) != 'Number') text(btn.text2,10,60);
	if(typeIs(btn.text3) != 'Number') text(btn.text3,10,80);
	pop();
}
