const decrease = document.getElementById("decrease");
const restart = document.getElementById("restart");
const increase = document.getElementById("increase");
const countLabel = document.getElementById("countLabel");
let count=0;
increase.onclick=function(){
    count++;
    countLabel.textContent=count;
}
decrease.onclick = function(){
    count--;
    countLabel.textContent=count;

}
restart.onclick = function(){
    count=0;
    countLabel.textContent = count;
}