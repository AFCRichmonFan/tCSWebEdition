<?php
//$x = intval($_GET['x']);

$con = mysqli_connect('localhost','student','myteklabRules!','theCaravaeSaga');
if (!$con) {
  die('Could not connect: ' . mysqli_error($con));
}

//mysqli_select_db($con,"ajax_demo");
$sql="SELECT * FROM mapObjects";
$result = mysqli_query($con,$sql);

$JSArray = "'[";

$firstLoop = true;

while($row = mysqli_fetch_array($result)) {

	if(!$firstLoop) {
		$JSArray = $JSArray . ",";
	}
	
	$JSArray = $JSArray . "[";

	#positional data
	$JSArray = $JSArray . $row['x'].',';
	 $JSArray = $JSArray . $row['y'].',';
	 $JSArray = $JSArray . $row['h'].',';
	 $JSArray = $JSArray . $row['w'].',';

	 #map cor data
	 $JSArray = $JSArray . $row['mx'].',';
	 $JSArray = $JSArray . $row['my'].',';

	//type
	 $JSArray = $JSArray . $row['type'].',';
	//sprite ID
	 $JSArray = $JSArray . $row['spriteID'];
	 
	 $JSArray = $JSArray . "]";

	 $firstLoop = false;
}

$JSArray = $JSArray . "]'";

echo $JSArray;


