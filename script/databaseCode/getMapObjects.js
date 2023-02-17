function getMapObjects() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function() {
      if (this.readyState == 4 && this.status == 200) {
       // document.getElementById("txtHint").innerHTML = this.responseText;
	     mapObjectsDatabase = this.responseText;

	      console.log(mapObjectsDatabase);
	      JSON.parse(mapObjectsDatabase);


      }
    };
    xmlhttp.open("GET","script/databaseCode/getMapObjs.php",true);
    xmlhttp.send();
}
