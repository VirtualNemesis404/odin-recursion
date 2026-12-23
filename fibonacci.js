
function fibs(number){
    let array = [];

    for (let i=0; i<number; i++){
        
        if (i==0){
            array.push(i);
        }
        else if (i==1){
            array.push(i);
        }
        else{
            let sum = array[i-1] + array[i-2];
            array.push(sum);
        }
    }

    return array
}

// 0 1 1 2 3 5 8

function fibsRec(number){
    console.log("This was printed recursively");

    let array = [];

    if (number == 2){
        array.push(0,1);
    }
    else if (number == 1){
        array.push(0);
    }

    if (number > 2){
        array.push(...fibsRec(number-1));
        let sum = array[array.length-1] + array[array.length-2];
        array.push(sum);
    }

    return array
 
}

console.log(fibs(10))
console.log(fibsRec(8))