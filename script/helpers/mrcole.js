//I made this thing 
//Just a bunch of helper functions I didnt want to create over and over again.

//centers the canvas
var centerCanvas = function(){
  var e = document.getElementById("defaultCanvas0");
  e.style["padding-left"] = '0';
  e.style[" padding-right"] = '0';
  e.style["margin-left"] = 'auto';
  e.style["margin-right"] = 'auto';
}

//remove right click popup
var disableWinMenu = function(){
  document.addEventListener('contextmenu', event => event.preventDefault());
}

//add p5 libs
var addp5 = function(){
  ["https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/p5.js","https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/addons/p5.sound.min.js"].forEach(e => {
    var temp = document.createElement('script');
    temp.setAttribute('src',e);
    document.head.appendChild(temp);
  });
}

//Keys for the keyboard function
var keys = [];

//clicked for the clicked function
var clicked = false;

//simple number sorter
var ss=(a)=>{for(let i=0;i<a.length;){if(a[i+1]<a[i]){let t=a[i];a[i]=a[i+1];a[i+1]=t;i--;i=i==-1?0:i;}else{i++;}}return a;}

//simple collision check
var OVER = function(x,y,w,h,xy){
	xy=xy==undefined?[mouseX,mouseY]:xy;
	if(xy[0]>x&&xy[0]<x+w&&xy[1]>y&&xy[1]<y+h){
		return true;
	}
};

//change alpha value of a color in hex
function colorAlpha(aColor, alpha) {
  var c = color(aColor);
  return color('rgba(' +  [red(c), green(c), blue(c), alpha].join(',') + ')');
}

//returns seconds in H:M:S format
var clock_string = function(seconds){
  return Math.floor(seconds/3600)+":"+Math.floor((seconds%3600)/60)+":"+(sec%60);
}

//returns the length of an array or a dict
var len = function(a){
  return Array.isArray(a)?a.length:Object.keys(a).length;
}

//helper function that calls p5js functions that I would usually put at the top...
var normalize = function(){
  textFont("monospace");
  noSmooth();
  noStroke();
  textAlign(CENTER, CENTER);
};

//color codes for the ctext function
var color_code = {
  "&0": ()=>{fill(0);},
  "&2": ()=>{fill(23, 110, 32);},
  "&4": ()=>{fill(255, 0, 0);},
  "&6": ()=>{fill(255, 213, 46);},
  "&8": ()=>{fill(200);},
  "&a": ()=>{fill(0, 255, 0);},
  "&c": ()=>{fill(255, 117, 117);},
  "&e": ()=>{fill(255, 232, 79);},
  "&1": ()=>{fill(0, 7, 209);},
  "&3": ()=>{fill(0, 204, 143);},
  "&5": ()=>{fill(147, 0, 196);},
  "&7": ()=>{fill(90);},
  "&9": ()=>{fill(54, 74, 255);},
  "&b": ()=>{fill(84, 255, 244);},
  "&d": ()=>{fill(255, 46, 234);},
  "&f": ()=>{fill(255);},
  "&l": ()=>{stroke(0);strokeWeight(2);fill(0);},
  "&r": ()=>{noStroke();},
  "&*": (d)=>{d.w=0;d.h+=textAscent()*1.2;},
}

//colored text using minecraft color codes from the color code array.
var ctext = function(t, x, y){
  var d = {w:0, h:0}
  for(var i = 0; i < t.length; i++){
    try {
      if(color_code[t[i]+t[i+1]]!=undefined){
        color_code[t[i]+t[i+1]](d);
        t=t.replace(t[i]+t[i+1], '');
      }
    }finally{
      text(t[i], x+d.w*1.05, y+d.h);
      d.w+=textWidth(t[i]); 
    }
  }
  
}

/*
var bigNumber = function(){
  this.value = {
    d: 0,
    K: 0,
    M: 0,
    B: 0,
    T: 0,
    Qa: 0,
    Qi: 0,
    Se: 0,
    Sp: 0,
    Oc: 0,
    No: 0,
    Dc: 0,
  };
}
bigNumber.prototype.get = () => {
  
};
*/

//thresholds for suffixNumber function
var nsuffix = {
  "K": 1000,
  "M": 1000000,
  "B": 1000000000,
  "T": 1000000000000,
  "Qa": 1000000000000000,
  "Qi": 1000000000000000000,
}

//Returns a large number as a string with a letter representing it's value at the end.
//e.g. 1234 will be 1.2K
var suffixNumber = function(number){
  let rn = "";
  for(var i = 0; i < Object.keys(nsuffix).length; i++){
    if(number>=nsuffix[Object.keys(nsuffix)[i]]){
      rn = round(number/(nsuffix[Object.keys(nsuffix)[i]]/10))/10+Object.keys(nsuffix)[i];
    }
  }
  if(rn == ""){
    return ~~number;
  }else{
    return rn;
  }
};

//Sound stuff mainly for games
var soundSys = function(){
  this.tracks = {};
  this.use = "html";
  this.fft = new p5.FFT();
  this.spectrum = this.fft.analyze();
  this.wave = this.fft.waveform();
  this.fft_warning = false;
}

//for adding a track, make sure to put the add call in preload!
soundSys.prototype.add = function(n,link){
  if(this.use=="html"){
    this.tracks[n] = new Audio(link);
  }
  if(this.use=="p5sound"){
    this.track[n] = loadSound(u);
  }
}

soundSys.prototype.use_fft = function(f){
  if(this.use == "p5sound"){
    this.spectrum = this.fft.analyze();
    this.wave = this.fft.waveform();
    f(this);
  }else{
    if(!this.fft_warning){
      console.log("p5.FFT can only be used with p5sound\nTo change this set the .use value to 'p5sound' ");
      this.fft_warning = true; 
    }
  }
}

soundSys.prototype.PLAY = function(n){
  this.tracks[n].play();
}

soundSys.prototype.PAUSE = function(n){
  this.tracks[n].pause();
}

soundSys.prototype.VOL = function(n, v, s){
  if(this.use=="html"){
    this.tracks[n].volume = v;
  }
  if(this.use=="p5sound"){
    this.track[n].setVolume(v, s);
  }
}

soundSys.prototype.RESTART = function(n){
  if(this.use=="html"){
    this.tracks[n].currentTime = 0;
  }
  if(this.use=="p5sound"){
    this.track[n].jump(0);
  }
}

soundSys.prototype.ONLY_VOL = function(n, v){
  this.tracks[n].volume = v;
  for(var i in this.track){
    if(i != n){
      this.tracks[i].volume = 0;
    }
  }
}

soundSys.prototype.DELETE = function(n){
  delete this.tracks[n];
}

//Advanced collison detection that returns the previous point of collision. should be used with player collisions in platformer/other games with controllable characters.
var exclude = function(c, x, y, w, h){
  
  var cx = c[0];
  var cy = c[1];
  var ct = "none";
  
  var a = 4;

  if((cx>x+a&&cx<x+a+w-(a*2)&&cy>y&&cy<y+h)||(cx>x&&cx<x+w&&cy>y+a&&cy<y+a+h-(a*2))){
    //is the point above the region?
      if(cy > y && cy-a < y){
        ct = "north";
        cy = y;
      }else if(cy < y + h && cy+a > y + h){
        ct = "south";
        cy = y + h;
      }
  
    
    //is the point next to the region?
      if(cx > x && cx-a < x){
        ct = "west";
        cx = x;
      }else if(cx < x + w && cx+a > x + w){
        ct = "east";
        cx = x + w;
      }
    
  }
  
  return {x:cx, y:cy, touch:ct};
  
}

//Detect key press
//e.g. if(keyboard('w')) ...
var keyboard = function(l){
  if (keys[l.toLowerCase().charCodeAt(0)-32]) return true;
}

//Get an angle between two points
var getAngle = function(fx,fy,sx,sy){
  return atan2(sy - fy, sx - fx);
}

//slowly match two values
var ease = (v, t, s) => {
    var z = t - v;
    return v += z * s;
}

//Returns a random element from an array
var rfrom = function(array){
  return array[~~(Math.random()*array.length)];
};

//Returns a dict containing the random element and the index number of the element
var rfromWithIndex = function(array){
  var e = ~~(Math.random()*array.length);
  return {element: array[e], index: e};
};

//A very specific function used within objects. will simply move the object towards a point
var moveTowards = function(fx, fy, sx, sy, speed){
  var a = getAngle(fx, fy, sx, sy);
  fx+=cos(a)*speed;
  fy+=sin(a)*speed;
  return {x:fx, y:fy, a:a};
}

//mouse and keyboard detection
mousePressed = function(){
  clicked = true;
}

mouseReleased = function(){
  clicked = false;
}

keyPressed = function(){
  keys[keyCode] = true;
}
keyReleased = function(){
  keys[keyCode] = false;
}

/* Simple Camera */
var simpleCam = function(){
  this.x = 0;
  this.y = 0;
}

simpleCam.prototype.cam = function(){
  translate(this.x, this.y);
}

simpleCam.prototype.focusAngle = function(x, y){
  return getAngle(width/2, height/2, x, y);
}

simpleCam.prototype.focus = function(x, y, speed){
  
  if(x==undefined){
    this.x= 0;
    this.y= 0;
    return 0;
  }
  
  var ease_speed = (speed==undefined)?1:speed;
  
  if(y!=undefined){
    this.x = ease(this.x, -(x-width)-width/2, ease_speed);
    this.y = ease(this.y, -(y-height)-height/2, ease_speed);
  }else{
    this.x = ease(this.x, 0, x);
    this.y = ease(this.y, 0, x);
  }
}

var Camera = new simpleCam();

//Call to focus the camera on a point
var focus = function(x, y, speed){
  Camera.focus(x, y, speed);
}

//Returns the angle between a point and the cameras current focus
var focusAngle = function(x, y){
  return Camera.focusAngle(x, y);
}

/* image stuff */

//one line image loading without two variables
//make a variable and set it to a string of the url, then set it equal to this load function
var load = function(i){
  var t = i;
  return loadImage(t);
}

//HORIZONTAL sheet splitting, i = image, w = size of each sprite
var sheetify = function(i, w){
  var t = [];
  for(var x = 0; x < ~~(i.width/w); x++){
    t.push(i.get(x*w, 0, w, i.height));
  }
  return t;
}

var a_ = {};
var _a = function(a, s){
  this.a = a;
  this.s = s;
  this.n = 0;
}

_a.prototype.update = function(){
  if(~~this.n < this.a.length){
    this.n += this.s;
  }else{
    this.n = 0;
  }
}
_a.prototype.get = function() {
  return this.a[~~constrain(this.n, 0, this.a.length-1)];
}
_a.prototype.frame = function() {
  return ~~constrain(this.n, 0, this.a.length-1);
}

var anFrame = function(name){
  return a_[name].frame();
}

//animate a sprite sheet with this, very simple
var animate = function(name, array, speed){
  try{
    if(a_[name] == undefined){
      a_[name] = new _a(array, speed);
      return array[0];
    }else{
      a_[name].update();
      return a_[name].get();
    }
  }catch (e){
    return 0;
  }
}

/* ui elements */
var ui_eli = {};
var ui = function(name, data){
  ui_eli[name] = data;
}
var displayUi = function(name, x, y, w, h){
  
  var snap = 'columns';
  
  stroke(0);
  fill(230);
  rect(x, y, w, h);
  noStroke();
  
  var unit = function(info){
    
    info.alignment = info.alignment==undefined? LEFT: info.alignment;
    info.color = info.color==undefined? 0: info.color;
    info.padding = info.padding==undefined? [10, 10]: info.padding;
    info.text_value = info.text_var!=undefined? info.text_var():     info.text_value==undefined? "NONE": info.text_value;
    
    if(info.type == 'label'){
      fill(info.color);
      textAlign(info.alignment);
      text(info.text_value, x+info.padding[0], y+info.padding[1], w-info.padding[0], h-info.padding[1]);
      
    }
    
    if(info.type == 'switch'){
      snap = info.alignment;
    }
    
    if(info.type == 'button'){
      info.a = info.a==undefined? 0: info.a;
      info.c = info.c==undefined? 0: info.c;
      if(OVER(x+info.padding[0]/1.5, y+info.padding[1]/1.1, x+w-info.padding[0], textSize()+info.padding[1]/1.5)){
        info.a = ease(info.a, 255, 0.1);
        if(clicked){
          info.run();
          info.c = 255;
          clicked = false;
        }
      }else{
        info.a = ease(info.a, 0, 0.1);
      }
      
      info.c = ease(info.c, 0, 0.08);
      
      fill(215);
      rect(x+info.padding[0]/1.5, y+info.padding[1]/1.1, w-info.padding[0]*1.5, textSize()+info.padding[1]/1.5, 2);
      
      fill(180, 180, 180, info.a);
      rect(x+info.padding[0]/1.5, y+info.padding[1]/1.1, w-info.padding[0]*1.5, textSize()+info.padding[1]/1.5, 2);
      
      fill(120, 120, 120, info.c);
      rect(x+info.padding[0]/1.5, y+info.padding[1]/1.1, w-info.padding[0]*1.5, textSize()+info.padding[1]/1.5, 2);
      
      fill(info.color);
      textAlign(info.alignment);
      if(info.alignment==LEFT){
        text(info.text_value, x+info.padding[0], y+info.padding[1]*1.3, w-info.padding[0], h-info.padding[1]);
      }else{
        text(info.text_value, x, y+info.padding[1]*1.3, w, h-info.padding[1]);
      }
    }
  }
  
  var xs = x;
  
  for(var i in ui_eli[name]){
    
    unit(ui_eli[name][i]);
    if(snap == 'columns'){
      x+=h/2;
    }
    if(snap == 'columns'){
      y+=textSize()*2;
      x=xs;
    }
    
  }
  
}


/* Particle effects */
var p_ = [];
var pRT = function(t, c){
    p_.push(new part_(t));
}

var particle = function(t, c){
  for(var i = 0; i < c; i++){
    pRT(t);
  }
}


var part_ = function(template){
  this.kill = false;
  this.data = {
    x: 0,
    y: 0,
    w: 10,
    h: 10,
    effects: [],
    s: "fixed",
    rotation:{
      value: 0, 
      speed: 0,
      decay: 0,
      type: "ease"
    },
    alpha: {
      value: 255,
      decay: 2,
      type:"linear"
    },
    color: [255, 0, 0],
    velocity : {
      x: [-1, 1], 
      y: [-1, 1],
      decay: 0.05,
      type:"ease"
    },
    shape: (data)=>{
      rect(data.w/-2, data.h/-2, data.w, data.h);
    },
    kill_when: "no alpha"
  };
  for([k, v] of Object.entries(this.data)) {
    if(template[k] == undefined){
      template[k] = v;
    }
  }
  
  this.data = {...template};
  
  if(Array.isArray(this.data.velocity.x)){
    this.data.velocity.x = random(this.data.velocity.x[0], this.data.velocity.x[1]);
  }
  if(Array.isArray(this.data.velocity.y)){
    this.data.velocity.y = random(this.data.velocity.y[0], this.data.velocity.y[1]);
  }
}
part_.prototype.s = function(){
  
  var conditions = {
    "no alpha": (this.data.alpha.value <= 0),
    "no size": (this.data.s <= 0.1),
  }
  
  var effect = {
    "shrink": (d)=>{
      d.w/=1.2;
      d.h/=1.2;
    },
    "fade out": (d)=>{
      d.alpha.value = ease(d.alpha.value, 0, 0.1);
    },
    "fade in": (d)=>{
      d.alpha.value = ease(d.alpha.value, 255, 0.1);
    },
    "grow": (d)=>{
      d.w+=1;
      d.h+=1;
    }
  }
  
  this.data.effects.forEach(e => {
    try{
      effect[e](this.data);
    }catch(err){
      console.log(err+" \nno effect of this type.")
    }
  });
  
  this.data.x += this.data.velocity.x;
  this.data.y += this.data.velocity.y;
  
  if(this.data.velocity.type == "ease"){
    this.data.velocity.x = ease(this.data.velocity.x, 0, this.data.velocity.decay);
    this.data.velocity.y = ease(this.data.velocity.y, 0, this.data.velocity.decay);
  }else if(this.data.velocity.type == "linear"){
    this.data.velocity.x = this.data.velocity.x>0?this.data.velocity.x-this.data.velocity.decay:this.data.velocity.x<0?this.data.velocity.x+this.data.velocity.decay:0;
    this.data.velocity.y = this.data.velocity.y>0?this.data.velocity.y-this.data.velocity.decay:this.data.velocity.y<0?this.data.velocity.y+this.data.velocity.decay:0;
  }
  
  if(this.data.s != "fixed"){
    this.data.w = this.data.s;
    this.data.h = this.data.s;
  }
  
  this.data.rotation.value += this.data.rotation.speed;
  if(this.data.rotation.type == "ease"){
    this.data.rotation.speed = ease(this.data.rotation.speed, 0, this.data.rotation.decay);
  }else if(this.data.rotation.type == "linear"){
    this.data.rotation.speed = this.data.rotation.speed>0?this.data.rotation.speed-this.data.rotation.decay:this.data.rotation.speed<0?this.data.rotation.speed+this.data.rotation.decay:0;
  }
  
  this.data.alpha.value -= this.data.alpha.decay;
  
  fill(this.data.color[0], this.data.color[1], this.data.color[2], this.data.alpha.value)
  
  push();
  Camera.cam();
  
  translate(this.data.x, this.data.y);
  rotate(radians(this.data.rotation.value));
  this.data.shape(this.data);
  pop();
  
  if(conditions[this.data.kill_when]){
    this.kill = true;
  }
  
}
var displayParticles = function(limit){
  for(var i in p_){
    p_[i].s();
    if(p_[i].kill || p_.length > (limit==undefined?9999:limit)){
      p_.splice(i, 1);
    }
  }
}

/* Object Junk */

//Used when spawing a child object. Child objects can have their own values that the parent doesn't have.
//e.g.
/*
  createProcess("example", (data)=>{
    data.new_value = init(data.new_value, 1);
  });
*/
var init = function(part, value){
  return part==undefined?value:part;
}

//Variable that holds all of the objects
let obj = {};

//Removes an object.
var removeObject = function(name){
  delete obj[name];
}

//Creates a new object, the data variable can be set now or later(usually when spawning that object)
var createObject = function(name, data){
  data=data==undefined?{}:data;
  obj[name] = new thing(data);
};
var co = createObject;

//The base object, thing
var thing = function(stuff){
  this.data = stuff;
  this.parholder = [];
};

//Creates a function that is used by the base object, thing, this can be made to effect one object, or all of the objects
var createProcess = function(name, f){
  thing.prototype[name] = function(data) {f(data);}
}
var cp = createProcess;

//returns JUST the data from an object. To use the data in a function use withTag()
var object = function(name){
  return obj[name].data;
}

//Returns information about a object
var withTag = function(tag, f){
  for(var i in obj){
    if(obj[i].data.tag==tag  && f!=undefined){
      f({data:obj[i].data,index:i});
    }else{
      return {data:obj[i].data,index:i};
    }
  }
}

var getSub = function(name){
  try{
    return obj[name].parHolder.length;
  }catch (e){
    return 0;
  }
}

//Specifically targerts the children spawned from a specific object
var withChildrenOf = function(o, f){
  
  for(var i in obj[o].parHolder){
    f(obj[o].parHolder[i].data);
  }
  
}

//returns information about a subobject
var childWithTag = function(tag, f){
  for(var i in obj){
    
    if(obj[i].parHolder!=undefined){
      
      for(var j in obj[i].parHolder){
        
        if(obj[i].parHolder[j].data.tag == tag){
          
          if(f!=undefined){
            f(obj[i].parHolder[j].data);
          }else{
            return {data:obj[i].parHolder[j].data,index:j};
          }
          
        }
        
      }
      
    }

  }
}

var spawn = function(name, data){
  //need to check if the host object has a holder var
  if(obj[name].parHolder == undefined) obj[name].parHolder = [];
  
  //make a new object
  var temp = new thing({});
  temp.parHolder = undefined;
  Object.assign(temp.data, obj[name].data);
  
  //check if we need changes
  if(data!=undefined){
    for([k, v] of Object.entries(data)) {
      temp.data[k] = v;
    }
  }
  
  //then push a new sub-object to the main object
  obj[name].parHolder.push(temp);
}

//this is for making a grid of object
var grid = function(l, w, f){
  var i = 0;
  for(var x = 0; x < l; x++){
    for(var y = 0; y < w; y++){
      f(x, y, i);
      i ++;
    }
  }
}

//Runs the 'thing' process. Processes can be bound to one object by passing in the object name first, then the process. More than one process can be passed when selecting one object. If one process is given, that process will be applied to all objects.
var runProcess = function(object, process){
  
  push();
  
  Camera.cam();
  
  if(process==undefined){
    
    for(var i in obj){
      obj[i][object]();
    }
    
    try {
      if(obj[i].kill){
        delete obj[i];
      }
    } catch (err) {
      console.log("Warning:\n"+err);
    }
    
  }else{
    obj[object][process](obj[object].data);
    
    if(obj[object].data.kill){
      delete obj[object];
    }
    
  }
  
  
  pop();
}
var rp = runProcess;

//Runs the 'copies' of the main function, should be in run
var runChildProcess = function(object, process){
  
  push();
  
  Camera.cam();
  
  for(var i in obj[object].parHolder){
    if(process==undefined){
        break;
    }else{
      obj[object].parHolder[i][process](obj[object].parHolder[i].data);
    }
    
    try {
      if(obj[object].parHolder[i].data.kill){
        obj[object].parHolder.splice(i, 1);
      }
    } catch (err) {
      console.log("Warning:\n"+err);
    }
    
  }
  
  pop();
}
var rcp = runChildProcess;
