


function friCal(name1,name2){

let ns1= Math.random();
let ns2=ns1*100;
 let number=Math.floor(ns2);
 let coloredNumber = `<span style="color:red;">${number}</span>`;
 

if(number >80){
    return`Your score is ${coloredNumber} and you have a very strong friendsship.keep it up forever...`

}
else if(number <= 80 && number >50 ){
    return`Your score is ${coloredNumber} and you may have some misunderstanding but you share the great friendship...`
}
else if(number <=50 && number >=25){
    return`Your score is ${coloredNumber} and you have lot of misunderstanding and fight often. you both want to speak well.`

}
else{
    return`Your score is ${coloredNumber} and your friendship bond is so week.Build better conversation`
}
}

function callfrical(callBack){
   
    const name1 = document.getElementById("ynameId").value;
    const name2 = document.getElementById("fnameId").value;
    console.log(name1, "name1")

     if(!name1 || !name2){
    document.getElementById("scoreId").innerHTML = " plz buddy....Enter both names first !";
    return; }
    
        
        const scoreId = callBack(name1,name2);

        document.getElementById("scoreId").innerHTML = scoreId;
 
        
    }
            





































// document.getElementById("btn").addEventListener("click", function () {  
//       function final() {        
//         let result = Math.floor(Math.random() * 100); 

//            if (result <= 100 && result >= 90) {        
//                 return `Your score is ${result}%
//              Best Friends Forever! You two share an unbreakable bond filled with trust, laughter, and countless memories. You're inseparable — true soul-friends! `;     
//                }
//         else if (result < 90 && result >= 70) {
//             return `Your score is ${result}%
//             Strong Friendship! You both really get along well, always having fun and supporting each other. Keep cherishing this beautiful connection!`;
//         }        else if (result < 70 && result >= 50) {
//             return `Your score is ${result}%
//             Good Friends — your bond is growing steadily. You enjoy each other’s company, and there's lots of potential to become even closer!`;
//         }
//         else if (result < 50 && result >= 30) {
//             return ` Your score is ${result}%
//             Getting to Know Each Other — there’s a friendly vibe, but still more room to build trust and spend time together. Friendship is a journey!`;
//         }
//         else {
//             return `Your score is ${result}%
//             New or Distant Friendship — maybe you're just starting out or haven’t connected deeply yet. Don’t worry, even the strongest bonds start small!`;
//         }    }  
//           function cal() {
//         document.getElementById("finalresult").innerHTML = final()
//     }
//     cal()
// })