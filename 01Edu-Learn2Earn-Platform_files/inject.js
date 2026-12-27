document.title = "01Edu Learn2Earn Platform";
const logoDiv = document.querySelector('.logo')
if (logoDiv) {
  logoDiv.style.width = '150px'
  logoDiv.style.height = '62px'
  logoDiv.style.background = 'url(/assets/img/logo-1.png)'
  logoDiv.style.backgroundPosition = 'center'
  logoDiv.style.backgroundSize = 'contain'
  logoDiv.style.backgroundRepeat = 'no-repeat'
}
// ----------------------------------------------

// ---------------------------------------------- Page container
// add extra margin top for logo space on mobile

const pageConatiner = document.querySelector('.page-container')
if (pageConatiner) {
  pageConatiner.style.marginTop = '50px'
}
// ----------------------------------------------

// ---------------------------------------------- Page title
const titleContent = document.querySelector('#welcome')

const titleString = `
    Welcome to <span style="color: #0062F9">Learn2earn!</span>
`
if (document.querySelector('.title')) {
  titleContent.innerHTML = titleString
}
// ----------------------------------------------


// ---------------------------------------------- Left Side Text and steps
const leftSideContent = `
<h2>Unlock your talent, kickstart your tech career & Recode your life</h2>
Take your chance now with our online 90-minute games to test your cognitive skills and be invited to the "Pool" (Piscine) Selections!
<br>
<br>

<h3>STEP 1</h3>
<strong>REGISTER ONLINE: <span style="color: #0062F9">ARE YOU READY TO RECODE YOUR LIFE? </span></strong>
<p>Register and create your account by clicking the "Register" button.</p>
<br>

<h3>STEP 2</h3>
<strong>PLAY THE GAMES : <span style="color: #0062F9">REVEAL YOUR POTENTIAL TALENT!</span></strong>
<p>
  Complete the 90-minute οnline cognitive games that challenge your memory and logical thinking.<br>
  In case of successful results, the platform will notify you of the next steps.<br>
  In case of unsuccessful results, you have 2 more tries to do your best!
</p>
<br>

<h3>STEP 3</h3>
<strong>ATTEND A CHECK-IN EVENT : <span style="color: #0062F9">DISCOVER YOUR CAMPUS </span></strong>
<p>Get a good score at the games to be invited by email to attend the check-in: a meeting to present learn2earn and its facilities.</p>
<br>

<h3>STEP 4</h3>
<strong>MAKE IT THROUGH THE “POOL”: <span style="color: #0062F9">TAKE THE BIG PLUNGE!</span></strong>
<p>Successfully complete the 4-week immersive “Pool” challenge on-site, at learn2earn</p>
<br>

<h3>STEP 5</h3>
<strong><span style="color: #0062F9">KICKSTART YOUR TECH CAREER & BUILD YOUR FUTURE! </span></strong>
<p>Start your fascinating coding journey at learn2earn!</p>

<br>
`
const leftDiv = document.querySelector('.left .text')

if (leftDiv) {
  leftDiv.innerHTML = leftSideContent
}


// ----------------------------------------------
//
//  const contactContent = `
//   <div id="about-us">Want to know more about us?</div>
//
//  <div>
//    <a id="zone-contact-link" href="mailto:info@learn2earn.ng" style="color: #0062F9; border-bottom: 1px solid #0062F9">
//      <span class="arrow">→</span>
//      <span id="contact-span">Email</span>
//    </a>
//  </div> <!-- Wrapping the link in a div ensures it's on its own line -->
//    &nbsp;OR <!-- Adding non-breaking spaces before and after OR -->
//  <div>
//    <a id="wtsp-contact-link" href="https://api.whatsapp.com/send?phone=2347071110064" style="color: #0062F9; border-bottom: 1px solid #0062F9">
//      <span class="arrow">→</span>
//      <span id="contact-s">WhatsApp</span>
//    </a>
//  </div>
//</div>
//
//    `
//
//  const contactDiv = document.querySelector('.contact')
//  contactDiv.innerHTML = contactContent



// ----------------------------------------------
//Contact
  if (document.querySelector('.contact')) {
    const contactContent = `
        <div id="about-us">Want to know more about us ?</div>
        <a id="zone-contact-link" href="mailto:support@learn2earn.ng" style="color: #0062F9, border-bottom: 1px solid #0062F9">
            <span class="arrow">→</span>
            <span id="contact-span">Contact us</span>
        </a>
        .
      `

    const contactDiv = document.querySelector('.contact')
    contactDiv.innerHTML = contactContent

  }
