function reSult () {
   var cHeck = +document.getElementById("roll").value
   var showResult = document.getElementById("showresult")
   if(cHeck === 10) {
    showResult.value = "You passed the test"
}
else if (cHeck === 11) {
    showResult.value = "You failed the test"
}
else if (cHeck === 12) {
    showResult.value = "You passed the test"
}
else if (cHeck === 13) {
    showResult.value = "You failed the test"
}
else if (cHeck === 14) {
    showResult.value = "You passed the test"
}
else{
    showResult.value = "Not found ! check your roll number"
}

}
