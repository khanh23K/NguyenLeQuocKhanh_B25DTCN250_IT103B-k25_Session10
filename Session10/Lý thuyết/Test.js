let array =[];
console.log(typeof array);

//Object:
//Thuộc tính(key - tên của thuộc tính : value - giá trị của thuộc tính)

//khởi tạo Object
let person = {};

let person_v2 ={
    id: 0,
    fullName: "Đặt bé bỏng",
    age: 19,
    sex: "Male",
};
console.log(person_v2);

//CRUD : Create - Read - Update - Delete

//Read
console.log(person_v2.fullName);
//Dot notation vs Bracket notation
//cách 1 :Dot notation
console.log(`Tên của bạn là: ${person_v2.fullName}`);

//cách 2: Bracket notation
console.log(`Tên của bạn là: ${person_v2["fullName"]}`);

//Create
person_v2.email = "datdz@gmail.com";
person_v2.hanlesay = () => {
    console.log("xin chào các bạn mình là đạt bé bỏng");
};

console.log(person_v2.hanlesay());

//Update

person_v2.age = 20;

//Delete
delete person_v2["fullName"];
console.log(person_v2);
//in ra màn hình các thủ ghi bàn phản lưới nhà (goal < 0)
//Hiển thị ra theo format Tên - số bàn phản lưới 
const players = [
    {id: 0,name: " Đạt bé bỏng", age: 19, goals: -1},
    {id: 1,name: "Bệu", age:19,goals: 0},
];
let listPlayer = players.filter((player)=>{
    return player.goals < 0;
});
console.log(listPlayer);

listPlayer.forEach((player) =>{
    console.log(`${player.name} - ${player.goals}`);
});

// //Object lồng 
// let peson_max = {
//     id: 1,
//     fullname{
//         firstName: "Đạt",
//         lastName: "Bé Bỏng",
//     }
// };
//     console.log(person_max.fullName.firstName);



//     Object.keys(person_v2);

    

