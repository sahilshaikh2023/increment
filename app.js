const h1 = document.getElementById("num");
const inc = document.getElementById("inc");
const dnc = document.getElementById("dec");

let count =0;
inc.addEventListener("click",()=>  {
    
count++;
    h1.innerText= count ;

    

});

dnc.addEventListener("click",()=>  {
    count--

    h1.innerText= count ;
    // count--;

});