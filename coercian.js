//ToNumber
console.log(12-4);
console.log(undefined - 3);
//undefined return NaN in time of minus,ToNumber(undefined)->NaN
console.log(null-7);
//null is zero in minus operator,ToNumber(null)->0
console.log("132" - 10);
//ToNumber(str"132")->132;
console.log("12fd" - 20);
//ToNUmber("string like alphabet ")->NaN
//console.log(Symbol("123") - 10);
//ToNumber(Symbol)->TypeError; Symbols cannot proccessed with ToNumber
console.log(4.9-true);
//ToNumber(Boolean);True=1,false=0
console.log("0xf"-1);
//ToNumber("0xf")->0x->denotes the start of the  hexa decimal number
console.log("0xaf"-1);
let a=[1,2,34];
console.log(1,2,3+12);
console.log(true+0);
//ToString
console.log("ankit"+[null,undefined])
