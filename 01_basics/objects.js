const mySym = Symbol("Key1");

const jS_uSer = 
{
    name : "Smyle",
    "full nAme" : "Smyle GoyAl",
    [mySym]: "Mykey1",
    Age : 19,
    Location: "LDH"
}

console.log(jS_uSer.Age);
console.log(jS_uSer["Age"]);
console.log(jS_uSer[mySym]);