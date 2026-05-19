let inputSahesi = document.getElementById("istifadeciYazisi");
let duyme = document.getElementById("yazdirBtn");
let neticeYeri = document.getElementById("netice");

duyme.onclick = function() {
    
    let yazilanSoz = inputSahesi.value;

    if (yazilanSoz !== "") {
        neticeYeri.innerHTML = yazilanSoz;
        
        inputSahesi.value = ""; 
    } else {
        alert(".");
    }
}

   
let input1 = document.getElementById("eded1");
let input2 = document.getElementById("eded2");
let toplaBtn = document.getElementById("toplaBtn");
let cixBtn = document.getElementById("cixBtn");
let neticeYeriKalkulyator = document.getElementById("kalkulyatorNetice");

toplaBtn.onclick = function() {
    let say1 = Number(input1.value); 
    let say2 = Number(input2.value);
    
    let cem = say1 + say2;
    neticeYeriKalkulyator.innerHTML = "Nəticə: " + cem;
};

cixBtn.onclick = function() {
    let say1 = Number(input1.value);
    let say2 = Number(input2.value);
    
    let ferq = say1 - say2;
    neticeYeriKalkulyator.innerHTML = "Nəticə: " + ferq;
};

let say = 0;

let gosterici = document.getElementById("sayGosterici");
let artirBtn = document.getElementById("artirBtn");
let azaltBtn = document.getElementById("azaltBtn");

artirBtn.onclick = function() {
    say = say + 1; 
    gosterici.innerHTML = say; 
};


azaltBtn.onclick = function() {
    say = say - 1; 
    gosterici.innerHTML = say;
};

let eded = 8;

let faktorial = 1;

for (let i = 1; i <= eded; i++) {
    faktorial = faktorial * i; 
}

console.log(eded + " ədədinin faktorialı: " + faktorial);
document.write(eded + "! = " + faktorial);