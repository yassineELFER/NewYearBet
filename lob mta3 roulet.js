const ajla=document.getElementById("ajla");
const numbers=document.getElementById("numbers");
const message=document.getElementById("message");
const flousekDisplay=document.getElementById("flousek");
const betInput=document.getElementById("bet");
let flousek=50;
function clearChoice(){
    let bt=document.querySelectorAll("#numbers button");
    for(let j=0;j<bt.length;j++){
        bt[j].classList.remove("mokhtar");
    }
}
for(let i=1;i<=20;i++){
    const btn=document.createElement("button");
    btn.textContent=i;
    btn.addEventListener("click",function(){
        clearChoice();
        btn.classList.add("mokhtar");
    });
    numbers.appendChild(btn);
}
function spin(){
    const selected=document.querySelector("#numbers .mokhtar");
    if(selected==null){
        message.textContent="a5tar numrou";
        return;
    }
    const bet=Number(betInput.value);
    if(bet<10||bet>50||bet>flousek){
        message.textContent="fa9ri tnejemch 3awed";
        return;
    }
    const result=Math.floor(Math.random()*20)+1;
    ajla.textContent=result;
    if(Number(selected.textContent)===result){
        flousek=flousek+bet;
        message.textContent="mabrouk rabi ytochna mili tachek $"+bet;
    }else{
        flousek=flousek-bet;
        message.textContent="khsart ya ghrab $"+bet;
    }
    flousekDisplay.textContent=flousek;
    if(flousek<10){
        message.textContent+=" be3 ou rawah";
    }
}
function reset(){
    flousek=50;
    flousekDisplay.textContent=flousek;
    ajla.textContent="";
    message.textContent="";
    betInput.value=10;
    clearChoice();
}