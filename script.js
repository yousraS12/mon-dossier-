let boite =["C1","C3","C5","C1","C1","C3","C2"];
let element ={}; 
for(i=0;i<boite.length;i++){
    let A =boite[i];
    if(element[A]){
        element[A]++;
    }else{
        element[A]=1;
    }  
}
console.log(boite.length);
console.log(element);


