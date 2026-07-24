// ======================================
// CV MAKER + DEATH MEMORIAL
// FINAL SCRIPT
// ======================================


let uploadedImage = "";

let cvSubmitted = false;



// ==========================
// PHOTO UPLOAD
// ==========================


document.getElementById("photo")
.addEventListener("change",function(e){


let file=e.target.files[0];


if(file){


let reader=new FileReader();


reader.onload=function(event){


uploadedImage=event.target.result;


document.getElementById("previewPhoto").src =
uploadedImage;


}


reader.readAsDataURL(file);


}


});






// ==========================
// SUBMIT CV
// ==========================


function generateCV(){



let name=document.getElementById("name").value.trim();

let age=document.getElementById("age").value.trim();

let email=document.getElementById("email").value.trim();

let phone=document.getElementById("phone").value.trim();

let skills=document.getElementById("skills").value.trim();

let experience=document.getElementById("experience").value.trim();

let about=document.getElementById("about").value.trim();





if(
name=="" ||
age=="" ||
email=="" ||
phone=="" ||
skills=="" ||
experience=="" ||
about=="" ||
uploadedImage==""

){


alert("Please fill all information and upload photo");


return;


}




document.getElementById("pname").innerHTML=name;


document.getElementById("page").innerHTML=
"Age : "+age;


document.getElementById("pemail").innerHTML=email;


document.getElementById("pphone").innerHTML=phone;


document.getElementById("pskills").innerHTML=
skills.replace(/\n/g,"<br>");


document.getElementById("pexperience").innerHTML=
experience.replace(/\n/g,"<br>");


document.getElementById("pabout").innerHTML=
about.replace(/\n/g,"<br>");




cvSubmitted=true;



alert(
"CV Information Submitted Successfully"
);



}








// ==========================
// DOWNLOAD BUTTON
// ==========================


document.getElementById("downloadPoster")
.onclick=function(){


startDownload();


};








// ==========================
// 30 SECOND LOADING
// ==========================


function startDownload(){



if(cvSubmitted==false){


alert(
"Please submit CV information first"
);


return;


}




let loading=document.getElementById("loading");


loading.style.display="flex";



let seconds=30;



let timer=setInterval(function(){



seconds--;



document.querySelector("#loading p")
.innerHTML=
"Please wait "+seconds+" seconds";




if(seconds<=0){



clearInterval(timer);



createDeathPoster();



}



},1000);



}









// ==========================
// MEMORY NOTES
// ==========================


const memoryNotes=[


`
In Loving Memory

Your smile, love, and memories will stay with us forever.
You will always be remembered.
Rest in Peace. 🕊️
`,



`
Forever Remembered

Your journey may have ended, but your memories live on in our hearts.
You are deeply missed.
Rest peacefully. 🕊️
`,



`
Gone But Never Forgotten

Your love and kindness touched many lives.
Your memories will remain forever.
Rest in Peace. 🤍
`,



`
Always In Our Hearts

We miss you every day, but we cherish every beautiful memory.
You will never be forgotten. 🕊️
`,



`
A Beautiful Soul Remembered

Your memories are our treasures.
May your soul rest in eternal peace.
You will always be loved. 🤍
`

];








// ==========================
// CREATE POSTER
// ==========================


function createDeathPoster(){



let poster=document.getElementById("deathPoster");




// RANDOM TEMPLATE 1-5


let templateNumber =
Math.floor(Math.random()*5)+1;



poster.className =
"death-frame template"+templateNumber;





// PERSONAL DATA


let name =
document.getElementById("name").value;


let age =
document.getElementById("age").value;



let now=new Date();





document.getElementById("posterPhoto").src =
uploadedImage;



document.getElementById("posterName").innerHTML =
name;



document.getElementById("posterAge").innerHTML =
"Age : "+age;



document.getElementById("posterDate").innerHTML =
"Date : "+
now.toLocaleDateString();



document.getElementById("posterTime").innerHTML =
"Time : "+
now.toLocaleTimeString();






// MATCH MEMORY NOTE


document.getElementById("memoryText").innerHTML =
memoryNotes[templateNumber-1]
.replace(/\n/g,"<br>");





document.getElementById("poster")
.style.display="block";





setTimeout(function(){


downloadDeathPDF();


},2000);



}









// ==========================
// PDF CREATE
// ==========================


function downloadDeathPDF(){



const {jsPDF}=window.jspdf;



let poster=document.getElementById("deathPoster");



html2canvas(
poster,
{
scale:3
}

)

.then(canvas=>{


let img=
canvas.toDataURL("image/png");



let pdf=new jsPDF(
"p",
"mm",
"a4"
);



pdf.addImage(
img,
"PNG",
10,
10,
190,
0
);




let name=
document.getElementById("name").value;



pdf.save(
name+"_download cv.pdf"
);





document.getElementById("loading")
.style.display="none";



});



}