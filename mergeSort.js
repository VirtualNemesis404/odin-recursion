function mergeSort(array){

    let sortedArray = [];

    if (array.length === 0){

    }
    else if (array.length === 1){
        sortedArray.push(array[0]);
    }

    else if (array.length > 1){
        let endIndex;
        if (array.length % 2 === 0){
            endIndex = array.length / 2;
        }
        else{
            endIndex = (array.length - 1) / 2;
        }
        let leftArray = array.slice(0,endIndex);
        let rightArray = array.slice(endIndex);
        let arr1 = mergeSort(leftArray);
        let arr2 = mergeSort(rightArray);
        
        let pointer1 = 0;
        let pointer2 = 0;
        let arr3 =[];
        while((pointer1 < arr1.length) && (pointer2 < arr2.length)){
            let element1 = arr1[pointer1];
            let element2 = arr2[pointer2];
            if (element1 < element2){
                arr3.push(element1);
                pointer1 += 1;
            }
            else{
                arr3.push(element2);
                pointer2 += 1;
            }
        }
        if (pointer1 < arr1.length){
            arr3.push(...arr1.slice(pointer1))
        }
        else if (pointer2 < arr2.length){
            arr3.push(...arr2.slice(pointer2))
        }

        sortedArray.push(...arr3)

    }

    return sortedArray;

}

console.log(mergeSort([]))
console.log(mergeSort([73]))
console.log(mergeSort([1, 2, 3, 4, 5]))
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]))
console.log(mergeSort([105, 79, 100, 110]))