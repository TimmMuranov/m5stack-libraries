// generate a random music gamma
var keyboard = require ("keyboard");
var storage = require ("storage");
var display = require ("display");

var g_name = ["A", "B", "C", "D", "E", "F", "G"];
var g_acc = ["b", "#"];
var g_tp = ["major", "minor"];

(1, eval) (storage.read("/lib/colors.js"));

var flag = 0;
while(!keyboard.getEscPress() && ! keyboard. getNextPress()){
  if(!flag){
    
    var rand = random(1, colors.list.length);
    display.fill(colors.black);
    display.drawRect(
      20, 20,
      display.width() - 40,
      display.height() - 40,
      colors.list[rand]
    );
    display.setTextColor(colors.list[rand]);
    display.setTextAlign("center");
    display.drawString(
      g_name[random(0,6)] + 
      g_acc[random(0,2)] + " " +
      g_tp[random(0,2)],
      display.width()/2,
      display.height()/2
    );
    flag = 1;
  }
  if(keyboard.getSelPress()){
    flag = 0;
  }
}
