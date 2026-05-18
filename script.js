function motivate(){

const messages=[

"You're smarter than exam stress.",

"One paper at a time. You got this.",

"Future you is already proud.",

"Lock in. Cook those exams.",

"Someone believes in you more than you know 👀"

];

const box=document.getElementById("messageBox");

document.getElementById("msg").innerText=

messages[Math.floor(Math.random()*messages.length)];

box.classList.remove("hidden");

}

/* SECRET MESSAGE */

function secretMessage(){

const secret=document.getElementById("secretBox");

document.getElementById("secretText").innerText=

"Okay,since you pressed it..... I genuinely believe in you. Don't doubt yourself. Go cook those exams baby!";

secret.classList.remove("hidden");

}

/* COUNTDOWN TIMER */

const examDate=new Date("May 19, 2026 08:00:00").getTime();

const timer=setInterval(function(){

const now=new Date().getTime();

const distance=examDate-now;

const days=Math.floor(distance/(1000*60*60*24));

const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

const minutes=Math.floor((distance%(1000*60*60))/(1000*60));

const seconds=Math.floor((distance%(1000*60))/1000);

document.getElementById("timer").innerHTML=

`${days}d ${hours}h ${minutes}m ${seconds}s`;

},1000);