

const graphicElem = document.querySelector(".graphic-element");
 
// zoom position variable
const elements = graphicElem.children;

const sec1 = document.querySelector(".sec1");
const sec2 = document.querySelector(".sec2");
const sec3 = document.querySelector(".sec3");
const sec4 = document.querySelector(".sec4");
const sec5 = document.querySelector(".sec5");
const sec6 = document.querySelector(".sec6");
const sec7 = document.querySelector(".sec7");

const headline = document.getElementById("intro-box-in");
const keyNote = document.getElementById("key-note");
const intro = document.getElementById("g-item-intro");
const text0 = document.getElementById("g-item-zero");
const text1 = document.getElementById("g-item-one");
const text2 = document.getElementById("g-item-two");
const text3 = document.getElementById("g-item-three");
const text4 = document.getElementById("g-item-four");
const text5 = document.getElementById("g-item-five");
const text6 = document.getElementById("g-item-six");
const text7 = document.getElementById("g-item-seven");
const outro = document.getElementById("g-item-outro");
const foot = document.getElementById("foot");
const bkgdImg = document.querySelector(".image");

//dpms ids
const aunRoth = document.getElementById("aun-roth");
const vissoth = document.getElementById("vissoth");
const chanthol = document.getElementById("chanthol");
const sokha = document.getElementById("sokha");
const seiha = document.getElementById("seiha");
const samal = document.getElementById("samal");
const nethSav = document.getElementById("neth-sav");


//section 7 clans/groups ids
const chhayClan = document.getElementById("chhay-clan");
const measClan = document.getElementById("meas-clan");
const cheaClan = document.getElementById("chea-clan");
const kimClan = document.getElementById("kim-clan");
const muntyClan = document.getElementById("munty-clan");
const sayClan = document.getElementById("say-clan");
const hangClan = document.getElementById("hang-clan");
const royalGroup = document.getElementById("royal-group");
const outliers = document.getElementById("outliers");



// Define the scroll positions for each step

const introScrollPos = intro.offsetTop;
const step0ScrollPos = intro.offsetTop + intro.offsetHeight;
const step1ScrollPos = text0.offsetTop + text0.offsetHeight;
const step2ScrollPos = text1.offsetTop + text1.offsetHeight;
const step3ScrollPos = text2.offsetTop + text2.offsetHeight;
const step4ScrollPos = text3.offsetTop + text3.offsetHeight;
const step5ScrollPos = text4.offsetTop + text4.offsetHeight;
const step6ScrollPos = text5.offsetTop + text5.offsetHeight;
const step7ScrollPos = text6.offsetTop + text6.offsetHeight;
const step8ScrollPos = text7.offsetTop + text7.offsetHeight;
const step9ScrollPos = foot.offsetTop + foot.offsetHeight;

  
//Function to update the transform attribute based on window width
function updateTransformAttribute() {
  const windowWidth = window.innerWidth;

  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];

    // Check window width and set the transform attribute accordingly
    if (windowWidth <= 575) {
      element.setAttribute('transform', 'translate(0, 0)');
    } else {
      element.setAttribute('transform', 'translate(200, 0)');
    }
  }
}

function updateTransformAttributeStep0() {
  const windowWidth = window.innerWidth;

  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];

    // Check window width and set the transform attribute accordingly
    if (windowWidth <= 575) {
      element.setAttribute('transform', 'translate(0, 0)');
      graphicElem.style.scale = "1.2";
      
    } else {
      element.setAttribute('transform', 'translate(160, -85)');
      graphicElem.style.scale = "1.45";
    }
  }
}

function updateTransformAttributeSec7() {
  const windowWidth = window.innerWidth;

  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];

    // Check window width and set the transform attribute accordingly
    if (windowWidth <= 575) {
      element.setAttribute('transform', 'translate(-50, 20)');
      graphicElem.setAttribute('scale', 1.25);
      
    } else {
      element.setAttribute('transform', 'translate(200, 0)');
      graphicElem.setAttribute('scale', 1);
    }
  }
}

// Function to handle the scroll event
function handleScroll() {
  const scrollPos = window.scrollY;
  const windowWidth = window.innerWidth;

  //Step 00: Top (DEFAULT)
    if (scrollPos < introScrollPos) {
      // Implement intro animation
      graphicElem.style.transition = "2s all ease";
      graphicElem.style.scale = "1";
      graphicElem.style.opacity ="1";
      keyNote.style.opacity='1';
      sec1.style.opacity = "1";
      sec2.style.transition = "0.5s all ease";
      sec2.style.opacity = "1";
      sec3.style.transition = "0.5s all ease";
      sec3.style.opacity = "1";
      sec4.style.transition = "0.5s all ease";
      sec4.style.opacity = "1";
      sec5.style.transition = "0.5s all ease";
      sec5.style.opacity = "1";
      sec6.style.transition = "0.5s all ease";
      sec6.style.opacity = "1";

      //dpms
      aunRoth.style.transition = "0.5s all ease";
      aunRoth.style.opacity = "1";
      vissoth.style.transition = "0.5s all ease";
      vissoth.style.opacity = "1";
      chanthol.style.transition = "0.5s all ease";
      chanthol.style.opacity = "1";
      sokha.style.transition = "0.5s all ease";
      sokha.style.opacity = "1";
      seiha.style.transition = "0.5s all ease";
      seiha.style.opacity = "1";
      samal.style.transition = "0.5s all ease";
      samal.style.opacity = "1";
      nethSav.style.transition = "0.5s all ease";
      nethSav.style.opacity = "1";

      //section 7 clans, groups
      chhayClan.style.transition = "0.5s all ease";
      chhayClan.style.opacity = "1";
      measClan.style.transition = "0.5s all ease";
      measClan.style.opacity = "1";
      cheaClan.style.transition = "0.5s all ease";
      cheaClan.style.opacity = "1";
      kimClan.style.transition = "0.5s all ease";
      kimClan.style.opacity = "1";
      muntyClan.style.transition = "0.5s all ease";
      muntyClan.style.opacity = "1";
      sayClan.style.transition = "0.5s all ease";
      sayClan.style.opacity = "1";
      hangClan.style.transition = "0.5s all ease";
      hangClan.style.opacity = "1";
      royalGroup.style.transition = "0.5s all ease";
      royalGroup.style.opacity = "1";
      outliers.style.transition = "0.5s all ease";
      outliers.style.opacity = "1";

      //cabinet photo
      bkgdImg.style.opacity = "0";
      bkgdImg.classList.remove('fade-in', 'fade-out');
      
      for (let i = 0; i < elements.length; i++) {
        let element = elements[i];
        element.style.transition = "2s all ease";
        element.setAttribute('transform', 'translate(0, 0)');
      }
      console.log("Step Top worked");
    }
  
 // Step Intro
 if (scrollPos <= step0ScrollPos && scrollPos >= introScrollPos) {
  // Implement intro animation
      graphicElem.style.transition = "2s all ease";
      graphicElem.style.scale = "1";
      graphicElem.style.opacity ="1";
      keyNote.style.opacity='1';
      sec1.style.opacity = "1";
      sec2.style.transition = "0.5s all ease";
      sec2.style.opacity = "1";
      sec3.style.transition = "0.5s all ease";
      sec3.style.opacity = "1";
      sec4.style.transition = "0.5s all ease";
      sec4.style.opacity = "1";
      sec5.style.transition = "0.5s all ease";
      sec5.style.opacity = "1";
      sec6.style.transition = "0.5s all ease";
      sec6.style.opacity = "1";

      //dpms
      aunRoth.style.transition = "0.5s all ease";
      aunRoth.style.opacity = "1";
      aunRoth.style.transformOrigin = "0px 0px 0px";
      aunRoth.style.scale = "1";
      vissoth.style.transition = "0.5s all ease";
      vissoth.style.opacity = "1";
      chanthol.style.transition = "0.5s all ease";
      chanthol.style.opacity = "1";
      sokha.style.transition = "0.5s all ease";
      sokha.style.opacity = "1";
      seiha.style.transition = "0.5s all ease";
      seiha.style.opacity = "1";
      samal.style.transition = "0.5s all ease";
      samal.style.opacity = "1";
      nethSav.style.transition = "0.5s all ease";
      nethSav.style.opacity = "1";

      //section 7 clans, groups
      chhayClan.style.transition = "0.5s all ease";
      chhayClan.style.opacity = "1";
      measClan.style.transition = "0.5s all ease";
      measClan.style.opacity = "1";
      cheaClan.style.transition = "0.5s all ease";
      cheaClan.style.opacity = "1";
      kimClan.style.transition = "0.5s all ease";
      kimClan.style.opacity = "1";
      muntyClan.style.transition = "0.5s all ease";
      muntyClan.style.opacity = "1";
      sayClan.style.transition = "0.5s all ease";
      sayClan.style.opacity = "1";
      hangClan.style.transition = "0.5s all ease";
      hangClan.style.opacity = "1";
      royalGroup.style.transition = "0.5s all ease";
      royalGroup.style.opacity = "1";
      outliers.style.transition = "0.5s all ease";
      outliers.style.opacity = "1";

  bkgdImg.style.opacity = "0";
  bkgdImg.classList.remove('fade-in', 'fade-out');

  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(200, 0)');
  }

  updateTransformAttribute();

  console.log("Step intro worked");
}

//Step 0: g-item-zero
if (scrollPos <= step1ScrollPos && scrollPos >= step0ScrollPos) {
  // Implement highlight dpms in intro animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.opacity ="1";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";
  
  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "1";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "1";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "1";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "1";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "1";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "1";
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "1";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  bkgdImg.style.opacity = "0";
  bkgdImg.classList.remove('fade-in', 'fade-out');

  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(200, 0)');
  }

  updateTransformAttributeStep0();

  console.log("Step 0 worked");
}

// Step 1: g-item-one
else if (scrollPos <= step2ScrollPos && scrollPos >= step1ScrollPos) {
  // Implement step 2 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "2.25";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.opacity = "1";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0.3";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0.3";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0.3";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0.3";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0.3";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0.3"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0.3";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  
  bkgdImg.classList.remove('fade-in', 'fade-out');

  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(50, 0)');
  }
  
  console.log("Step 1 worked");
}

// Step 2: g-item-two
else if (scrollPos <= step3ScrollPos && scrollPos >= step2ScrollPos) {
  // Implement step 3 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "2.25";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "0.5s all ease";
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "1";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0.3";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0.3";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0.3";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0.3";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0.3";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0.3"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0.3";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  
  bkgdImg.classList.remove('fade-in', 'fade-out');

  //zoom position
  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(200, 50)');
  }
  
  //centerOnPoint('sec2');
  console.log("Step 2 worked");
}

// Step 3: g-item-three
else if (scrollPos <= step4ScrollPos && scrollPos >= step3ScrollPos) {
  // Implement step 4 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "2.25";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "0.5s all ease";
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "1";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "1";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "1";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0.3";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0.3";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0.3";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0.3"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0.3";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  bkgdImg.classList.remove('fade-in', 'fade-out');


  //zoom position
  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(230, -140)');
  }
  
  console.log("Step 3 worked");
}

// Step 4: g-item-four
else if (scrollPos <= step5ScrollPos && scrollPos >= step4ScrollPos) {
  // Implement step 4 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "1.85";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "0.5s all ease";
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "1";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0.3";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0.3";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "1";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "1";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0.3";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0.3"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0.3";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  bkgdImg.classList.remove('fade-in', 'fade-out');

  //zoom position
  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(130, -300)');
  }
  
  console.log("Step 4 worked");
}

// Step 5: g-item-five
else if (scrollPos <= step6ScrollPos && scrollPos >= step5ScrollPos) {
  // Implement step 6 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "1.75";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "0.5s all ease";
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "1";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";
  

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0.3";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0.3";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0.3";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0.3";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "1";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "1"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0.3";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  bkgdImg.classList.remove('fade-in', 'fade-out');


  //zoom position
  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(-50, -150)');
  }

  console.log("Step 5 worked");
}

// Step 6: g-item-six
else if (scrollPos <= step7ScrollPos && scrollPos >= step6ScrollPos) {
  // Implement step 7 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "2";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "0.5s all ease";
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "1";
  

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0.3";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0.3";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0.3";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0.3";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0.3";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0.3"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "1";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0.3";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0.3";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0.3";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0.3";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0.3";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0.3";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0.3";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0.3";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0.3";

  bkgdImg.classList.remove('fade-in', 'fade-out');
  bkgdImg.classList.add('invisible');
  
  //zoom position
  for (let i = 0; i < elements.length; i++) {
    let element = elements[i];
    element.style.transition = "2s all ease";
    element.setAttribute('transform', 'translate(-100, 50)');
  }

  console.log("Step 6 worked");
}

// Step 7: g-item-seven
else if (scrollPos <= step8ScrollPos && scrollPos >= step7ScrollPos) {
  // Implement step 8 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "1";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "0.5s all ease";
  sec1.style.opacity = "0.3";
  sec2.style.transition = "0.5s all ease";
  sec2.style.opacity = "0.3";
  sec3.style.transition = "0.5s all ease";
  sec3.style.opacity = "0.3";
  sec4.style.transition = "0.5s all ease";
  sec4.style.opacity = "0.3";
  sec5.style.transition = "0.5s all ease";
  sec5.style.opacity = "0.3";
  sec6.style.transition = "0.5s all ease";
  sec6.style.opacity = "0.3";
  

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0.3";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0.3";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0.3";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0.3";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0.3";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0.3"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0.3";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "1";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "1";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "1";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "1";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "1";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "1";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "1";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "1";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "1";

  //bkgdImg.style.transition = "0.25s all ease";
  bkgdImg.classList.remove('fade-in');
  bkgdImg.classList.add('fade-out');
 
//zoom position
for (let i = 0; i < elements.length; i++) {
  let element = elements[i];
  element.style.transition = "2s all ease";
  element.setAttribute('transform', 'translate(200, 0)');
}

updateTransformAttributeSec7();

  console.log("Step 7 worked");
}

// Step 8: outro
else if (scrollPos <= step9ScrollPos && scrollPos >= step8ScrollPos) {
  // Implement step 8 animation
  graphicElem.style.transition = "2s all ease";
  graphicElem.style.scale = "1";
  keyNote.style.transition = "0.2s all ease";
  keyNote.style.opacity='0';
  sec1.style.transition = "1s all ease";
  sec1.style.opacity = "0";
  sec2.style.transition = "1s all ease";
  sec2.style.opacity = "0";
  sec3.style.transition = "1s all ease";
  sec3.style.opacity = "0";
  sec4.style.transition = "1s all ease";
  sec4.style.opacity = "0";
  sec5.style.transition = "1s all ease";
  sec5.style.opacity = "0";
  sec6.style.transition = "1s all ease";
  sec6.style.opacity = "0";

  //dpms
  aunRoth.style.transition = "0.5s all ease";
  aunRoth.style.opacity = "0";
  vissoth.style.transition = "0.5s all ease";
  vissoth.style.opacity = "0";
  chanthol.style.transition = "0.5s all ease";
  chanthol.style.opacity = "0";
  sokha.style.transition = "0.5s all ease";
  sokha.style.opacity = "0";
  seiha.style.transition = "0.5s all ease";
  seiha.style.opacity = "0";
  samal.style.transition = "0.5s all ease";
  samal.style.opacity = "0"
  nethSav.style.transition = "0.5s all ease";
  nethSav.style.opacity = "0";

  //section 7 clans, groups
  chhayClan.style.transition = "0.5s all ease";
  chhayClan.style.opacity = "0";
  measClan.style.transition = "0.5s all ease";
  measClan.style.opacity = "0";
  cheaClan.style.transition = "0.5s all ease";
  cheaClan.style.opacity = "0";
  kimClan.style.transition = "0.5s all ease";
  kimClan.style.opacity = "0";
  muntyClan.style.transition = "0.5s all ease";
  muntyClan.style.opacity = "0";
  sayClan.style.transition = "0.5s all ease";
  sayClan.style.opacity = "0";
  hangClan.style.transition = "0.5s all ease";
  hangClan.style.opacity = "0";
  royalGroup.style.transition = "0.5s all ease";
  royalGroup.style.opacity = "0";
  outliers.style.transition = "0.5s all ease";
  outliers.style.opacity = "0";
  

  bkgdImg.classList.remove('fade-out', 'invisible');
  bkgdImg.classList.add('fade-in');


  console.log("Step 8 worked");
}

}

// Add a scroll event listener to trigger animations on scroll
window.addEventListener("scroll", handleScroll);

window.addEventListener('resize', updateTransformAttribute);


function removeCol3Class() {
  const footerDiv1 = document.getElementById('footer-div1');
  const footerDiv2 = document.getElementById('footer-div2');
  const windowWidth = window.innerWidth;

  if (windowWidth <= 575) {
      footerDiv1.classList.remove('col-3');
      footerDiv2.classList.remove('col-3');
  } else {
      footerDiv1.classList.add('col-3');
      footerDiv2.classList.add('col-3');
  }
}

// Initial call to set the class based on the window width
removeCol3Class();

// Add event listener for window resize
window.addEventListener('resize', removeCol3Class);

function fixPhotoGlitch() {
  const windowWidth = window.innerWidth;

  if (windowWidth <= 575) {
      outro.style.marginTop = '80%';
  } else {
      outro.style.marginTop = '10%';
  }
}

// Initial call to set the class based on the window width
fixPhotoGlitch();

// Add event listener for window resize
window.addEventListener('resize', fixPhotoGlitch);


// TO GET COORDINATES ON CLICK IN CONSOLE:
// function printMousePos(event) {
//   console.log(    "clientX: " + event.clientX +
//   " - clientY: " + event.clientY)
// }
// document.addEventListener("click", printMousePos);
