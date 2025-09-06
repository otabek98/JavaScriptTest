// let son = 56

// son >= 10 <20 && console.log("A")
//  son >= 20 && console.log("B")
//  son >= 30 && console.log("C");

// let son = 25;

// son % 2 ==0 && console.log("juft son");
// son % 2 !=0 && console.log("toq son");

// let ball = 45;

// ball <= 100 || ball >= 86 && console.log("A");
// ball <= 85 || ball >= 61 && console.log("B");
// ball <= 60 || ball >= 50 && console.log("C");
// ball <= 49 && console.log("Failed");

// let meva = 'nok'

// meva == 'olma' && console.log('10000');
// meva == 'nok' && console.log('12000');
// meva == 'tarvuz' && console.log('20000');
// meva != 'olma' && meva != 'tarvuz' && meva != 'nok'&& console.log( meva + ' nomli meva yoq');

//  let name = "Otabek"

//  console.log(`Mening ismim: ${name}` );

// let name = 'Otabek \r webbrain student'

// console.log(name);

let str = "Webbrain";
let str2 = "academy";

// console.log(str.toUpperCase()); //katta harflaga ozgartirish
// console.log(str.toLowerCase()); // kichkina harflarga ozgartirib beradi
// console.log(str.trim()); // stringni oldi orqasida bosh joy bolsa yoqotib beradi
// console.log(str.startsWith('w')); //true false qaytaradi
// console.log(str.endsWith('n'));
// console.log(str.padStart(13, "D")); //oldidan str qoshish
// console.log(str.padEnd(10, 'a')); //orqasidan str qoshib beradi
// console.log(str.replace('a','e')); // ozgartirish nmani va nmaga
// console.log(str.repeat(3)); // str ni takror takror chiqarish
// console.log(str.concat(" " +str2)); //str larni qoshib beradi
// console.log(str.toUpperCase().includes("B"));
// console.log(str.indexOf("r"));
// console.log(str.lastIndexOf('e'));
// console.log(str.slice(0,3));
// console.log(str.substring(0,5));

// let str = 'Fozil      '
// console.log(str.trim().endsWith('l'));
// console.log(str.trim().toLowerCase()[str.trim().length-1] == 'l');

// let str1 = 'Web'
// let str2 = 'Brain'

// console.log(str1.replace('Web', 'Brain'));
// console.log(str2.replace('Brain', 'Web'));

//  let year = 2034

// year % 4 == 0 && console.log("Kabisa yili");
// year % 4 != 0 && console.log("Kabisa yili emas");

// function calculate(num1, num2,condition ){
//     let result;
//     switch(condition){
//         case "+":
//             result = num1+num2;
//             break;
//             case "-":
//                 result = num1-num2;
//                 break;
//                 case "*":
//                     result = num1 *num2;
//                     break;
//                     case "/":
//                         result = num1/num2;
//                         break;
//                         default:
//                             console.log("Invalid operator");
//     }
//     console.log(result);
// }
// calculate(10,5, "*")

// function Calculate(num1,num2,amal) {
//     let natija;
//     if (amal == "+") {
//         natija = num1+num2;
//     }else if(amal == "-"){
//         natija = num1-num2
//     }else if (amal == "*") {
//         natija = num1*num2
//     }else if (amal == "/") {
//         natija = num1/num2
//     }else{
//         natija = "failed"
//     }
//     console.log(natija);

// }
// Calculate(10,5, "*")

// let name = "OtaBeK"

// console.log(name[name.length/2]);

// const grade=(a,b,c)=> {
//     const d = a + b + c;

//     if (a + b + c >=90) {
//         console.log("A'lo");

//     }else if (a + b + c >= 40) {
//         console.log("Yaxshi");

//     }else if (a + b + c < 40) {
//         console.log("Yaxshilanishi kerak");
//     }
//     return d;
// }
// const result = grade(1,20,10)
// console.log("result: ", result);

// regex and match Shaxboz aka

// let str = 'We3bBr34Ai3N'
// console.log(str.match(/[0-9]/g).join());

// join() => bu array methodi bolib regex dan kelgan malumot arrayda keladi join shuni string xolatiga ogirib beradi

// Function turlari decoration, expression, arrow

// function decloration hoisting boladi qolgan 2tasi bolmaydi
// arrow function da return siz xam malumotni olsak boladi uning uchun {}qavsni olib tashlash kk boladi

// const Assignment1=(number)=>{

//  if(number%3==0 && number%5==0) {
//     console.log("3ga va 5ga bolinadi");

// }else if (number%3==0) {
//         console.log("3ga bolinadi");

//     }else if (number%5==0) {
//         console.log("5ga bolinadi");
//     }

// }
// console.log(Assignment1(5));

// const grade=(m,f,e) => {
//     const d = m + f + e;
//     if (m + f + e >= 90 ){
//       console.log("Alo")
//     }
//   else if (m + f + e >= 40){
//     console.log("Yaxshi")
//   }
//   else if (m + f + e >= 20){
//     console.log("Yaxshilanish kerak")
//   };
//    return d;
// }

// console.log(grade(0,0,20));

// function step(person,stepCount){
//     if (person == "Alice") {
//         if (stepCount % 2 == 0) {
//             return "Alice lose"
//         }else{
//             return "Bob Lose"
//         }
//     }if (person == "Bob") {
//         if (stepCount %2 == 0) {
//             return "Bob lose"
//         }else{
//             return "Alice Lose"
//         }
//     }
// }
//     console.log(step("Bob", 6));

// let num = 15

// if (num %3 == 0 && num % 5 ==0) {
//     console.log("3ga va 5ga bolinadi");
// }else if (num % 3 == 0) {
//     console.log("3ga bolinadi");
// }else if (num % 5 ==0) {
//     console.log("5ga bolinadi");
// }else{
//     console.log("3ga xam 5ga xam bolinmaydi");
// }

// for loop

// for (initial expression; Condition, update expression) {
//     const element = array[i];
// }
// for loop 3ta xolatni oz ichiga oladi
// initial expression => ozgaruvchi yaratilib, boshlangich qiymat beriladi
// condition => shart
// update expression => initial expressionni qiymatini uzgartiradi,qachonki chondition true ga teng bolsa

// let num = 5
// for (let i = 1; i <= num; i++) {
//     console.log("hello");
// }
// Iteration   variable    condition  action
// Aylanish    ozgaruvchi  shart       bajarilish
// 1               i=1        i<= num     "hello"
// 2               i=2        i<=num      "hello"
// 3               i=3        i<=num      "hello"
// 4               i=4        i<=num      "hello"
// 5               i=5        i<=num      "hello"
// 6               i=6        i<=num false Loop terminated

// for(i=1; i>0; i++){
//     console.log(i);

// }
// false xolatga kelganda => infinite loop ga aylanib ketadi

// let str = "hello"
// for (let i = 0; i < str.length; i++) {
//     console.log(str[i]);
// }

// console.log(); => da i ni tekshirilsa index raqamlarni aylantiradi, str[i] ni yozilsa strni aylantiradi
// var global hisoblanadi va loop dan tashqaridan ishlayveradi
// let va const block scop hisoblanadi va loopdan tashqarida ishlamaydi

// for (let i = 1; i <= 10; i++) {
//   if (i%2==0) {
//      console.log(i, "Juft son");
//   }else if(i % 2 != 0){
//     console.log( i);
//   }
// }

// for (let i = 10; i >= 0; i--) {
//     console.log(i);
// }

// teskari loopda albatta i-- qilish kk

// function reverse(str) {
//     let newStr = '';
//     for (let i = str.length-1; i >= 0; i--) {
//         newStr += str[i]
//     }
//     return newStr
// }
// console.log(reverse("Diyora"));

// for da aylangan malumotni yonma yon qilib chiqarish uchun uni boshqa ozgaruvchiga tenglab olish kk

// while and do while loops

// let i = 3;
// while(i){
//     console.log(i);
//     i--
// }
// while loopda initial expression loopdan tashqarida yaratiladi
// while loopda birinchi tekshiradi kn yuradi

// do while loopda kod birinchi yuradi keyin tekshiradi

// let i = 0;
// do{
//     console.log(i);
//     i++
// }while(i >1)

// let i = 0
// while(i>0){
//     console.log(i);
//     i++

// }

//NESTED LOOP

// for (let i = 0; i <=2; i++) {
//     console.log("++tashqi loop");
//     for (let j = 0; j <=3; j++) {
//         console.log("--ichki loop");
//     }
// }

// uyga vazifa

// let num = 5
// for (let i = 1; i <= num; i++) {
//    if (i %2 ==0) {
//         console.log("Juft son");
//    }else if(i %2 != 0){
//     console.log("toq son");
//    }
// }

// let str = "WeBbraIN"
// let newStr = ''
// for (let i = 0; i < str.length; i++) {
//    if (str[i] == str[i].toUpperCase()){
//         newStr += str[i]
//    }

// }
// console.log(newStr);

// let str = 'DiYoRa'
// let newStr = '';
// for (let i = 0; i < str.length; i++) {
//     if (str[i]!= str[i].toUpperCase()) {
//         newStr+= str[i]
//     }
// }
// console.log(newStr);

// katta kichik xarflarni chiqarmoqchi bolsak uppercaselardan foydalanamiz

// let str = "WebBrainAacadAmya"
// let count = 0
// for (let i = 0; i < str.length; i++) {
//     if (str[i] == "a") {
//         count++
//     }else if(str[i] == "A"){
//         count++
//     }
// }
// console.log(`a soni ${count} marta qatnashgan`);

// 1. Sonlar yigindisi
// 1 dan 100 gacha bo'lgan barcha sonlarning yig'indisini hisoblash uchun for tsiklidan foydalaning.

// let result = 0
// for (let i = 1; i <= 50; i++) {
// result += i
// }
// console.log(`1dan 50 gacha bolgan sonlarning umumiy yigindisi ${result}`);

// 1 dan 50 gacha bo'lgan faqat juft sonlarni ekranga chiqaring.

// for (let i = 1; i <=50; i++) {
//     if (i % 2 ==0) {
//         console.log(i);
//     }
// }
// console.log();

// 3. Massiv elementlarini chiqarish
// Quyidagi massiv berilgan:

// let arr = [10, 20, 30, 40, 50];
// let newArr = ''
// for (let i = 0; i < arr.length; i++) {
//     newArr += arr[i]
// }
// console.log(newArr);

// 4. Harflarni sanash
// Berilgan matnda "e" harfi necha marta uchraganini hisoblang. Masalan:

// let str = "Experience makes perfect";
// let newStr = 0
// for (let i = 0; i < str.length; i++) {
//     if (str[i] == "e") {
//         newStr ++
//     }
// }
// console.log(`e harfi ${newStr} marta qatnashgan`);

// 6. Teskari so'z

// let str = "JavaScript";
// let newStr = ''
// for (let i = str.length; i > 0; i--) {
//   console.log(str[i]);
// }

// 7. Toq sonlar kvadrati
// 1 dan 20 gacha bo'lgan faqat toq sonlarning kvadratlarini konsolga chiqaring.

// for (let i = 1; i <=20; i++) {
//     if (i % 2 != 0) {
//         console.log(i ** 2);
//     }
// }

// 8. Barcha sonlarni yig'indisi
// Berilgan massivdagi barcha sonlarning yig'indisini hisoblang:

// let numbers = [5, 10, 15, 20, 25];
// let count = 0
// for (let i = 0; i < numbers.length; i++) {
//   count+= numbers[i]
// }
// console.log(`Array dagi barcha sonlarning yigindisi: ${count}`);

// 9. Eng katta sonni topish
// Berilgan massivda eng katta sonni aniqlang:

// let numbers = [12, 45, 2, 89, 33];
// let max = numbers[0]
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i]>max) {
//         max = numbers[i]
//     }
// }
// console.log(`Array dagi eng katta son ${max}`);

// 10. Har bir elementni 2 ga ko'paytirish
// Berilgan massivdagi har bir elementni 2 ga ko'paytiring va natijani yangi massivga saqlang:

// let arr = [3, 6, 9, 12];
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i] *2);
// }

// 1. Teskari tartibda chiqarish
// Massivdagi elementlarni teskari tartibda konsolga chiqaruvchi kod yozing:

// let arr = [1, 2, 3, 4, 5];
// // Natija: 5, 4, 3, 2, 1
// for (let i = arr.length -1; i >= 0; i--) {
// console.log(arr[i]);
// }

// 2. Faqat musbat sonlarni chiqarish
// Berilgan massivdagi faqat musbat sonlarni konsolga chiqaruvchi kod yozing:

// let arr = [-3, 5, -7, 10, 8, -1];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i]>0) {
//         console.log(arr[i]);
//     }
// }

// 3. Toq sonlar yig'indisi
// 1 dan 50 gacha bo'lgan faqat toq sonlarning yig'indisini hisoblang.

// let result = 0
// for (let i = 1; i <= 50; i++) {
//     if (i % 2 !=0) {
//        result += i
//     }
// }
// console.log(`1dan 50gacha bolgan toq sonlarning yigindisi ${result}`);

// let str = 'WebBrAinAcademya'
// let result = 0
// for (let i = 0; i < str.length; i++) {
//     if (str[i].toLowerCase() == "a") {
//         result ++
//     }
// }
// console.log(`a = ${result}`);

// let str = " webBrain"
// let str2 = ""
// for (let i = 0; i <= 10; i++) {
//     str2 += str.replace("web","IT")

// }
// console.log(str2);

// let str = "fozil"
// let reverse = ""
// for (let i = str.length - 1; i >= 0; i--) {
//     reverse += str[i]
// }
// console.log(reverse);

// let str = "fozilF"
// let str2 = ""
// for (let i = 0; i < str.length; i++) {
//     if (str[i].toLowerCase() == "f") {
//         str2 += 'k'
//     }else{
//         str2 += str[i]
//     }
// }
// console.log(str2);

// for (let i = 1; i <= 10; i++) {
//     console.log(`${i} x ${i} =  ${i * i}`);
// }

// for (let i = 1; i <= 10; i++) {
//    for (let j = 1; j <= 10; j++) {
//             console.log(`${i} x ${j} = ${i*j}`);
//    }
//    console.log("============");
// }

// ========== SCOPE    =============

//  var ni function ichida chaqirib owa yerni ozida log qilmasa boshqa xolatda console ga chiqmaydi
// negaki u function scope xisoblanadi
// var tashqarida ishlatilsa global variable
// agar funcsiyani ichida ishlatilsa u local variable hisoblanadi

//  BLOCK SCOPE => let and const => {}

//     let str = "#fozil#web#brain#";
// let newStr = "";
// let isOpen = true; // Qavs navbatini boshqarish uchun flag

// for (let i = 0; i < str.length; i++) {
//     if (str[i] === "#") {
//         if (isOpen) {
//             newStr += "("; // Ochuvchi qavs qo'shamiz
//         } else {
//             newStr += ")"; // Yopuvchi qavs qo'shamiz
//         }
//         isOpen = !isOpen; // Ochuvchi va yopuvchi qavsni navbatma-navbat almashtiramiz
//     } else {
//         newStr += str[i]; // Qolgan belgilarni o'zgartirmasdan qo'shamiz
//     }
// }

// console.log(newStr); // Natija: '(fozil)(web)(brain)'

// let user1 = { name: "John", role: "admin", isActive: true};
// let user2 = { name: "Jane", role: "mentor", isActive: true };
// let user3 = { name: "Doe", role: "user", isActive: false};

// function checkAccess(user) {
//     if (user.role == "admin" && user.isActive == true) {
//         return "Full Access"
//     }else if (user.role != "admin" && user.isActive == true) {
//         return "Limited Access"
//     }else{
//         return "No Access"
//     }
// }

// console.log(checkAccess(user1));
// console.log(checkAccess(user2));
// console.log(checkAccess(user3));

// Sizga bir do'konning chegirma tizimini yozish vazifasi berilgan. Ushbu do'konning chegirma qoidalari quyidagicha:
// Agar mijozning yoshi 18 dan kichik bo'lsa, ularga 10% chegirma taqdim etiladi.
// Agar mijozning yoshi 60 dan katta bo'lsa, ularga 15% chegirma taqdim etiladi.
// Agar mijozning yoshi 18 va 60 orasida bo'lsa, ularga chegirma yo'q.
//  Bu funksiya mijozning yoshini (age) va sotib olgan narsalar narxini (price) qabul qiladi.
// Funksiya quyidagilarni qaytarishi kerak:
// Chegirma qilingan narx (agar chegirma mavjud bo‘lsa).
// Agar chegirma bo'lmasa, faqat asosiy narx qaytariladi.
// Input: calculateDiscount(15, 100) // 90 (10% chegirma)
// Input: calculateDiscount(65, 200) // 170 (15% chegirma)
// Input: calculateDiscount(30, 150)// 150 (chegirma yo‘q)
// chegirmani xisoblash uchun formula
// chegirma miqdori = narx × ( chegirma foiz i) / 100

// function calculateDiscount(xaridor, narx) {
//     if (xaridor <= 18) {
//        console.log(narx * (10) / 100);
//     }else if (xaridor >= 60) {
//         console.log(narx * (15) / 100);
//     }else{
//         console.log("0");
//     }
//     console.log(`Ushbu xaridor , ${xaridor}, yoshligi uchun, yuqoridagi chegirma taqdim etiladi   `);
// }

// calculateDiscount(15, 200)
// function calculateDiscount(xaridor, narx) {
//     if (xaridor <= 18) {
//        return narx * (10) / 100;
//     }else if (xaridor >= 60) {
//         return narx * (15) / 100;
//     }else{
//         return 0;
//     }
//     console.log(`Ushbu xaridor , ${xaridor}, yoshligi uchun, yuqoridagi chegirma taqdim etiladi   `);
// }
// let discount = calculateDiscount(15, 200);
// console.log(`Chegirma miqdori, ${discount}`);

// =====================================

// Array

// const person = ["Otabek", 'Diyora', "Malika"]
// console.log(person);

// const arr = ["Otabek", 'Diyora', "Malika"]
// console.log(arr.length);

// const arr = ["Otabek", 'Diyora', "Malika"]
// let lasLetter = arr[arr.length - 1]  // oxirgi childni alohida ozgaruvchiga tenglab olamiz
// console.log(lasLetter[lasLetter.length - 1]);

// sort, slice, splice, join, concat, push, pop, shift, unshift

// var arr = [7,4,3,7,9,2,100]
// console.log(arr.sort((a,b)=>{a-b}));  // sort qilganda 2 3 xonalik sonalar qatnashsa xam ketma ketlik buzilmaydi

// var arr = [7,4,3,7,9,2,100]
// console.log(arr.sort((a,b)=>{b-a})); // teskarisiga chiqaradi

// let str = ['a', 'A', 'P', 'f', '3','5','2', 'c', 'd']
// console.log(str.sort((a,b)=> a.localeCompare(b)).join('')); // a ni b ga taqqoslab ketma ketlikni moslab beradi, join ishlatganda stringga ogirib beradi
// va localCompare number data type bn ishlamaydi

// let arr = ['a', 'b']
// let arr2 = ['c', 'f']
// console.log(arr.concat(arr2,'A'));

// let arr = ["shaxboz",'anvar', 'otabek']

// arr.splice(0,2);

// console.log(arr);

//slice bn splice ni farqi =>
// slice => copy qiladi va asosiy arraydan ochirib yubormaydi
// splice => da cut qilib asosiy arraydan xam ochiirb tashlaydi
// lekin ishlash prinspi bir xil

// let str = 'Otabek'
// console.log(str.split('')); // stringni arrayga ogiirb beradi

// let arr = ["shaxboz",'anvar', 'otabek']

// let str = 'WBA'

// console.log(str.split('').reverse().join(''));  //type conversion

// let arr = ["shaxboz",'anvar', 'otabek']
// console.log(arr.reverse());

// let num = 27562346;
// console.log(+num.toString().split('').sort().join(''));

//number ni sort qilish uchun avval stringga kn arrayga otkazib qilsihimiz mumkun

// let arr = ["shaxboz",'anvar', 'otabek']
// arr.push("farrux") // arrayni oxiridan malumot qoshadi
// arr.pop() // arrayni opxiridan biita child ni ochiirb beradi
// arr.unshift('bek') // arrayni boshidan malumot qoshadi
// console.log(arr);

// ARRAY'S

// let  = "hello"
// console.log(s.split());

// const arr = ['Otabek', 'Elyor', 'Muzaffar','Sohibjon']
// newArr = arr[arr.length-1]
// console.log(newArr[newArr.length-1]);

// map() => arrayni loop qilib malumotlarni chiqaradi, forEach dan farqi yangi malumot qaytaradi va return ishlaydi
// forEach => arrayni loop qilib aylanib malumotlarni chiqaradi, yangi array qaytarmaydi raturnga qaytarmaydi
// filter => filterlaydi, shart OfflineAudioCompletionEvent, true yoki false ga teng bolgan qiymatlarni arrayga solib qaytaradi
// find => malumotni tpopib string qilib qaytaradi
// findIndex => arratdagi malumotlarni indexini aniqlaydi

// const arr = ['olma', 'nok', 'taruz', 'behi', 'olma']

// function DeleteMeva(name) {
//     arr.map((value,index)=>{
//         if (value == name) {
//             arr.splice(index, 1)
//         }
//     })
//     console.log(arr);

// }
// DeleteMeva('nok')

// const arr = ['olma', 'nok', 'tarvuz', 'behi', 'olma']

// function onDelete(input) {
//     return arr.filter(value => value !== input)
// }
// console.log(onDelete("tarvuz"));

// let arr = [4,10,888,99, 100]
// let newArr = arr.sort((a,b)=> a-b)

// console.log(`max = ${newArr[newArr.length -1]}, min = ${newArr[0]}`);

// function encoding(array) {
//     array = array.split('')
//     let result = ''
//     let counter = 1;
//     array.map((e, i)=>{
//         if (array[i] == array[i+1]) {
//             counter ++
//         }
//         else{
//             result +array[i]+ counter
//             counter =1
//         }
//     })
//     return result
// }
// console.log(encoding("SSSWWOOOQ"));
// ozini oqlamadi

// function encode(array){
//         array = array.split('');
//         let result = ""
//         let counter = 1
//         array.map((e,i)=>{
//             if (array[i]=== array[i+1]) {
//                 counter++
//             }
//             else{
//                 result += array[i]+ counter
//                 counter = 1
//             }
//         })
//         return result
//     }
//     console.log(encode("FFFAAATTBBF"));

// Masala 1: Sonlarni kvadratga oshirish

// let numbers = [2, 3, 4, 5];
// let daraja = numbers.map(value=> value ** 2)
// console.log(daraja);

// Masala 2: Ismlar uzunligini topish

// let names = ['Ali', 'Madina', 'John']
// let result = names.map(value => value.length)
// console.log(result);

// Masala 3: Narxlarni chegirma bilan hisoblash

// let cost = [100,200, 300,400]
// let discount = cost.map(value => value*20/100)
// console.log(discount);

// 4-masala ismlarga salom berish

// let names = ['Ali', 'Madina', 'John']
// names.forEach(value => console.log('Salom ' + value))

// Masala 6: Sonlar yig‘indisini topish (forEach bilan)
// let numbers =[10, 20, 30, 40]
// let result = 0
// numbers.forEach(value => result += value);
// console.log(result);

// faqat juft sonlarni qoldirish
// let numbers = [1, 2, 3, 4, 5, 6];
// let juftSon = numbers.filter(value=> value%2==0)
// console.log(juftSon);

// F.I.SH xolatga keltirish

// let fullNames = ["Aliyev Anvar Abdullaevich", "Karimov Said Nasriddinovich"];
// let shortName = fullNames.map(name =>{
//     let parts = name.split(" ")
//     return `${parts[0]} ${parts[1][0]}.${parts[2][0]}. `
// })
// console.log(shortName);

//////////////////////////////////// OBJECT ///////////////////

// object methods

// Object.values() =>  object dagi xamma qiymatlarni qaytaradi
// Object.keys() = key larni qaytaradi
// Object.entries() => key + value ni alohida arrayga solib chiqaradi
// Object.fromEntries => entries dan qaytgan arrayni obj ga ugiradi
// Object.freeze() => add create delete ishlamaydi
//  Object.seal() =>   faqat update qilsa boladi xolos
// this => global object ga teng
// this => object ichida kelganda shu obj ni oziga teng boladi lekin arrow function ni ichida kelsa ishlamaydi NAN
// chunki arrow function ni ichida this yana global windowga teng bolib qoladi

// let arr = [
//     {id: 1, name: "Fozil"},
//     {id: 2, name: "Elyor"},
//     {id: 3, name: "Jamshid"},
//     {id: 4, name: "Javohir"},
//     {id: 5, name: "Akmal"},
//     {id: 6, name: "Uktam"},
//     {id: 7, name: "Sarvar"},
// ]

// function onSearch(text) {
//     let result = arr.filter(value => value.name.toLowerCase().includes(text.toLowerCase()))
//     return result
// }
// console.log(onSearch('o'));

// const obj = [
//     {id: 1, name:"Otabek" },
//     {id: 2, name:"Avazbek" },
//     {id: 3, name:"Tohir" },
//     {id: 4, name:"Bek" },
// ]

// function onSearch(input) {
//     let result = obj.filter(value =>value.name.toLowerCase().includes(input.toLowerCase()))
//     return result
// }

// console.log(onSearch("a"));

// let arr = 'ABBACCD'
// let arr2 = []
// for (let i = 0; i < arr.length; i++) {
//     if (arr2.includes(arr[i])) {
//         console.log(arr[i]);
//     }
//     arr2.push(arr[i])
// }

// let result = 0
// let num = '3h5bsk8g6s6'
// for (let i = 0; i < num.length; i++) {
//     if (+num[i]== num[i]) {
//         result += parseInt(num[i])
//     }

// }
// console.log(result);

//////////////////// OOP   ////////////

// OOP => Object oriented programing => Encapsulation, Inheritance, PolyMorphism, Abstraction => object larga tayangan programing

// constructor=> Class => ES6=> Syntactic sugar

// CLASS lar bizga reusable objectlarni yaratib beradi

// class G17{
//     constructor(name, age){
//         this.name = name; // name ni global qilib olamiz bu yerda name ixtiyoriy nom\
//         this.age = age;
//     }
//     sayHello(){
//         console.log(this.name, this.age);

//     }
// }
// let userG17 = new G17("Anvarbek", 26)
// let user1 = new G17("Otabek", 22)
// let user2 = new G17("Azizbek", 21)
// let user3 = new G17("Diyora", 20)
// let user4 = new G17("MAlika", 23)
// user1.sayHello()

// class Mashina {
//     constructor(color, name, price){
//         this.color = color;
//         this.name = name;
//         this.price = price;
//     }
//     showInfo(){
//         console.log(`${this.color}, ${this.name} ning narxi ${this.price}`);

//     }
// }
// const mashina1 = new Mashina("Qora", "Gentra", '15000$')
// const mashina2 = new  Mashina("Sariq", 'Mustang', '30000$')
// const mashina3 = new Mashina("qizil", 'ferari', '100000$' )
// mashina2.showInfo()
// mashina3.showInfo()

// EXTENDS GA MISOL
// class Mashina {
//     constructor(name){
//         this.name = name
//     }
//     showName(){
//         return `CarName: ${this.name}`
//     }
// }

// class Color extends Mashina{
//     constructor(name, color, price){ //yuqoridagi Mashina clasidagi parametrlarni olish uchun ishlatiladi
//         super(name) // super yuqoridagi paramatrlarga access qilish uchun ishlatiladi
//         this.color = color
//         this.price = price
//     }
//         showColorName(){
//              console.log(this.showName(), 'Color:', this.color, 'Price:', this.price);
//     }
// }
// const mashina = new Color("Gentra", 'Qora', '13000$')
// mashina.showColorName()

// Class => reusable object yaratish uchun shablon, yani bitta logic yaratib uwa asosida xoxlagancha object yarata olamiz
// constructor => parametrlarni qabul qiladi
// this.name => parametrni global qilib berishda ishlatiladi
// new => class dan instanceof(namuna) yaratib beradi, toki class ni chaqirishdayam ishlatiladi
// extends => meros olinyotganda ishlatiladi, bitta class ni yaratib boshqa class da uni paramatrlarini ishlatishda yangi class ni extends bn ishlatamiz

// setTimeout / setInterval / fetch / clearInterval /

// const data =  [
//     {name: 'Otabek', password: "bek123"},
//     {name: 'vsdv', password: "fgh"},
//     {name: 'vcxv', password: "dfg"},
//     {name: 'htn', password: "dg"},
// ]

// function login(name, password, result) {
//     setTimeout(()=>{
//         let user = data.filter((value)=> value.name == name && value.password == password)
//         result(user)
//     },2000)
// }
// let res = login("Otabek", "bek123", (res)=>{
//     console.log(res);

// })

// recursive function

// let user = {
//   name: "Anvar",
//   age: 25,
//   child: {
//   name: "Otabek",
//   age: 10,
//   child:{
//     name: "Bobur",
//     age: 15,
//     child:{
//         age: 30
//     }
//   }
//   },
// };
// let sum = 0
// function getAge(obj) {
//     sum += obj.age
//     if (obj.child) {
//         getAge(obj.child)
//     }

// }
// getAge(user)
// console.log(sum);

const user = {
  name: "Otabek",
  age: 27,
  carName: "mers",
  color: 'black',
  getName(speed) {
    console.log(this.carName, speed);
    console.log(this.color); 
  },
};
const BMW = {
  carName: 'x7',
  color: 'white'
};

const chevrolet = {
  carName: 'traverse',
  color: 'blue'
}

const hyundai = {
  carName: 'avante',
  color: 'red'
}
user.getName.call(BMW, 200)
user.getName.apply(chevrolet, [150])
user.getName.bind(hyundai, 300)()