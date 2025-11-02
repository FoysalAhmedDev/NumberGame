// page-1 start
let page1 = document.getElementById("page1");
let inputPage1 = document.getElementById("inputPage1");
let btnPage1 = document.getElementById("btnPage1");
let warnTxtPage1 = document.getElementById("warnTxtPage1");
let page2 = document.getElementById("page2");
let h2Page2 = document.getElementById("h2Page2");

btnPage1.addEventListener("click", () => {
  if (inputPage1.value == "") {
    warnTxtPage1.style.display = "block";
  } else {
    page1.style.display = "none";
    page2.style.display = "block";
    h2Page2.innerHTML = inputPage1.value;
  }
});
// page-1 end

// page-2 start
let inputPage2 = document.getElementById("inputPage2");
let btnPage2 = document.getElementById("btnPage2");
let warnTxtPage2 = document.getElementById("warnTxtPage2");
let page3 = document.getElementById("page3");

btnPage2.addEventListener("click", () => {
  if (inputPage2.value == "") {
    warnTxtPage2.style.display = "block";
  } else {
    page2.style.display = "none";
    page3.style.display = "block";
  }
});
// page-2 end

// page-3 start
let inputPage3 = document.getElementById("inputPage3");
let btnPage3 = document.getElementById("btnPage3");
let warnTxtPage3 = document.getElementById("warnTxtPage3");
let Page4 = document.getElementById("Page4");
let h2Page4 = document.getElementById("h2Page4");

btnPage3.addEventListener("click", () => {
  if (inputPage3.value == "") {
    warnTxtPage3.style.display = "block";
  } else {
    page3.style.display = "none";
    page4.style.display = "block";
    h2Page4.innerHTML = inputPage3.value;
  }
});
// page-3 end

// page-4 start
let inputPage4 = document.getElementById("inputPage4");
let btnPage4 = document.getElementById("btnPage4");
let warnTxtPage4 = document.getElementById("warnTxtPage4");
// let Page5 = document.getElementById("Page5");
// let Page6 = document.getElementById("Page6");
// let h2Page5 = document.getElementById("h2Page5");
// let h2Page6 = document.getElementById("h2Page6");
let Page7 = document.getElementById("inputPage7");

btnPage4.addEventListener("click", () => {
  if (inputPage4.value == "") {
    warnTxtPage4.style.display = "block";
  } else {
    page7.style.display = "block";
    page4.style.display = "none";
  }
});
// page-4 end
