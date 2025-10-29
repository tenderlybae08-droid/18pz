let name = "Творец слёз";
let price = 842;
let money = 1000;
let buy = money >= price;
console.log("сможет купить:", buy);


if (buy) {
 console.log("Покупка успешна!");
 document.getElementById("vivod").innerHTML = "покупка успешна!";
} else {
 console.log("Недостаточно средств");
 document.getElementById("vivod").innerHTML = "недостаточно средств";
}


let skidka = 10; 
let uchetskidki = price - (price * skidka / 100);
document.getElementById("skidka").innerHTML = "цена с учетом скидки: " + uchetskidki;


if (uchetskidki > 500) {
 document.getElementById("dostavka").innerHTML = "бесплатная доставка";
}
else if (uchetskidki >= 200 && uchetskidki <= 500) {
 document.getElementById("dostavka").innerHTML = "доставка стоит 100";
}
else {
 document.getElementById("dostavka").innerHTML = "доставка не предусмотрена";
}


let age = 47;
if (age < 18) {
 document.getElementById("vozrast").innerHTML = "доступно только для взрослых";
}



let zanr = "романтика";
switch (zanr) {
 case "романтика":
  document.getElementById("zanr").innerHTML = "жанр-романтика";
  break;
 case "хоррор":
  document.getElementById("zanr").innerHTML = "жанр-хоррор";
  break;
 default:
document.getElementById("zanr").innerHTML = "жанр не найден";
}


if (money >= uchetskidki && age >= 18) {
 console.log("покупка возможна");
}



if (skidka  > 20 || uchetskidki < 300) {
 document.getElementById("vigoda").innerHTML = "выгодная покупка!";
}


let sklad = true;

if (!sklad) {
    document.getElementById("nalichie").innerHTML = "книги нет в наличии";
}



