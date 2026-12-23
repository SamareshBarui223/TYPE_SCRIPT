//UNION || in Typescript
function combine(num1 : number| string,  num2 : number | string, coversionType : "as-number" | "as-string"){
    let res;
    if(typeof num1 === "number" && typeof num2 === "number"){
        res = num1 + num2;
    }else{
        res = num1.toString() + num2.toString();
    }
    
    return res;
}

const sum = combine(10, 20, "as-number");
const sum2 = combine(10, 50, "as-number")
const combinedName = combine("Patel","MernStack", "as-string");
console.log(sum, combinedName)


//Literal type
