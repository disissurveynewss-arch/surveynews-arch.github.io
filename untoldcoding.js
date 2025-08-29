const text =
  "hello,good evening ginawa ko nga pala ito para sayo, first of all gusto ko mag sorry sa nasabi ko noon na d ka interested and gusto din lang mag sorry every time na nagkakasalubong tayo wala man lang akong lakas ng loob kahit ngumiti or mag hello pero isa lang masisigurado ko hindi mag babago feelings ko para sayo and sana kung ok na,ready kana,pwede na nandito lang ako,cuz bago sana mag end of school year I want to create a memories with you.Alam kong hindi ako marunong gumawa ng liham pero sana ma appreciate mo,ipasa mo sa 10 na katao kung hindi mamalasin ka ng 3 na taon,de joke lang.";

const paragraph = text.split("");

let i = 0;

function dashOut(arr) {
  if (i < arr.length) {
    console.log(arr[i]);
    document.querySelector(".textCont").textContent += arr[i];

    i++;
    console.log("The i count: " + i);
    setTimeout(function () {
      dashOut(arr);
    }, interval(arr[i]));
  }
}

function interval(letter) {
  console.log(letter);
  if (letter == ";" || letter == "." || letter == ",") {
    return Math.floor(Math.random() * 500 + 500);
  } else {
    return Math.floor(Math.random() * 130 + 5);
  }
}

function startFromBegin() {
  i = 0;
  dashOut(paragraph);
}

startFromBegin();
