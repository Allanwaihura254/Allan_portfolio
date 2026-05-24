function scrollToProjects(){

document
.getElementById(
"projects"
)

.scrollIntoView({

behavior:"smooth"

});

}

const words = [

"Future AI Engineer",

"Web Developer",

"Python Learner"

];

let i = 0;

function typeText(){

document
.getElementById(
"typing"
)

.innerHTML =

words[i];

i++;

if(
i >= words.length
){

i = 0;

}

}

setInterval(
typeText,
2000
);

typeText();

document

.getElementById(
"contactBtn"
)

.addEventListener(

"click",

function(){

document

.getElementById(
"message"
)

.innerHTML =

"Thanks for visiting my portfolio 🚀";

}

);