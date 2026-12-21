"use strict";
// //Object, Array, Tuple, Enum
// const person: {
//     firstName: string;
//     age: number;
//     skilles: string[];
// }={
//     firstName: "patel",
//     age: 21,
//     skilles:["Reactjs", "Nodejs"]
// }
// let fovoriteLanguage: string[];
// fovoriteLanguage = ["Hindi","English"];
// let fovoriteLanguage2: any[]; //
// fovoriteLanguage2 = ["Hindi","English", true, 21];
//console.log(person);
//! Tuple
// const person : {
//     name: string;
//     age : number;
//      skills: string[],
//      product: [number, string] //fixed array of two types -> 
// }={
//     name:"Patel",
//     age: 21,
//     skills:["React","Node"],
//     product:[10, "Mackbook M2"]
// }
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["AUTHOR"] = 1] = "AUTHOR";
    Role[Role["READ_USER_ONLY"] = 2] = "READ_USER_ONLY";
})(Role || (Role = {}));
;
const person = {
    name: "patel",
    age: 21,
    skilles: ["React", "Node"],
    product: [10, "Mackbook Air M2"],
    role: Role.ADMIN
};
if (person.role === Role.AUTHOR) {
    console.log("Author");
}
if (person.role === Role.AUTHOR) {
    console.log("Admin");
}
