const questions = [
{q:"Largest continent?", correct:"Asia", options:["Africa","Asia","Europe","Australia"]},
{q:"Red planet?", correct:"Mars", options:["Venus","Mars","Jupiter","Saturn"]},
{q:"Hardest substance?", correct:"Diamond", options:["Gold","Diamond","Iron","Quartz"]},
{q:"Bones in body?", correct:"206", options:["180","196","206","212"]},
{q:"First President of India?", correct:"Rajendra Prasad", options:["Nehru","Ambedkar","Rajendra Prasad","Patel"]},
{q:"Independence day?", correct:"1947", options:["1950","1947","1948","1946"]},
{q:"Father of Nation?", correct:"Gandhi", options:["Bose","Nehru","Gandhi","Patel"]},
{q:"Quit India?", correct:"1942", options:["1930","1935","1942","1947"]},
{q:"PM minimum age?", correct:"25", options:["18","21","25","30"]},
{q:"Smallest country?", correct:"Vatican City", options:["Monaco","San Marino","Vatican City","Liechtenstein"]},
{q:"Light bulb inventor?", correct:"Edison", options:["Tesla","Einstein","Edison","Bell"]},
{q:"Festival of lights?", correct:"Diwali", options:["Holi","Eid","Diwali","Christmas"]},
{q:"Everest location?", correct:"Nepal", options:["India","China","Nepal","Bhutan"]},
{q:"Missile man?", correct:"APJ Abdul Kalam", options:["Sarabhai","Kalam","Raman","Bhabha"]},
{q:"Flag hoisted where?", correct:"Red Fort", options:["India Gate","Rashtrapati","Red Fort","Parliament"]},
{q:"National river?", correct:"Ganga", options:["Yamuna","Ganga","Godavari","Narmada"]},
{q:"Continents?", correct:"7", options:["5","6","7","8"]},
{q:"Capital India?", correct:"New Delhi", options:["Mumbai","Kolkata","New Delhi","Chennai"]},
{q:"Capital Odisha?", correct:"Bhubaneswar", options:["Cuttack","Puri","Rourkela","Bhubaneswar"]},
{q:"Sun rises from?", correct:"East", options:["West","North","East","South"]}
];

let index=0, score=0, timer, time=30, answers=[], answered=false;


questions.sort(() => Math.random() - 0.5);

function startQuiz(){
switchScreen("quizScreen");
loadQuestion();
}

function switchScreen(id){
document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function loadQuestion(){
answered=false;
time=30;
startTimer();

const q=questions[index];

document.getElementById("question").innerText=q.q;
document.getElementById("qCount").innerText=`Q ${index+1} / ${questions.length}`;
document.getElementById("progress").style.width = ((index)/questions.length)*100+"%";

const optDiv=document.getElementById("options");
optDiv.innerHTML="";

q.options.sort(() => Math.random() - 0.5);

q.options.forEach(opt=>{
const btn=document.createElement("button");
btn.innerText=opt;
btn.className="option";
btn.onclick=()=>selectAnswer(btn,opt);
optDiv.appendChild(btn);
});
}

function startTimer(){
clearInterval(timer);
timer=setInterval(()=>{
time--;
document.getElementById("timer").innerText=time+"s";

if(time<=0){
clearInterval(timer);
autoNext();
}
},1000);
}

function selectAnswer(btn,selected){
if(answered) return;
answered=true;

clearInterval(timer);

const correct=questions[index].correct;
answers[index]=selected;

document.querySelectorAll(".option").forEach(b=>{
if(b.innerText===correct) b.classList.add("correct");
b.disabled=true;
});

if(selected===correct) score++;
else btn.classList.add("wrong");
}

function autoNext(){
answers[index]=null;
document.querySelectorAll(".option").forEach(b=>{
if(b.innerText===questions[index].correct)
b.classList.add("correct");
b.disabled=true;
});
}

function nextQuestion(){
index++;
if(index>=questions.length) showResult();
else loadQuestion();
}

function showResult(){
switchScreen("resultScreen");

document.getElementById("score").innerText=`Score: ${score} / ${questions.length}`;

let percent=(score/questions.length)*100;
let msg="";

if(percent>=80) msg="🏆 Excellent!";
else if(percent>=60) msg="👍 Good Job!";
else if(percent>=40) msg="📚 Keep Practicing!";
else msg="💪 Try Again!";

document.getElementById("msg").innerText=msg;

const review=document.getElementById("review");
review.innerHTML="";

questions.forEach((q,i)=>{
const div=document.createElement("div");
div.className="review";

div.innerHTML=`
<b>${i+1}. ${q.q}</b><br>
✔ Correct: ${q.correct}<br>
✘ Your: ${answers[i] || "Not answered"}<br>
`;

review.appendChild(div);
});
}

function restart(){
index=0;
score=0;
answers=[];
questions.sort(() => Math.random() - 0.5);
switchScreen("startScreen");
}