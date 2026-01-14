(function(){
  emailjs.init("u3wDhROx-lok58B3m"); // 🔴 replace
})();

document.getElementById("contactForm").addEventListener("submit",function(e){
  e.preventDefault();

  const status = document.getElementById("statusMsg");
  status.style.color="black";
  status.innerText="Sending message...";

  emailjs.sendForm(
    "service_34k207c",   // 🔴 replace
    "template_4hjbedo",  // 🔴 replace
    this
  )
  .then(()=>{
    status.style.color="green";
    status.innerText="✅ Message sent successfully!";
    this.reset();
  })
  .catch(()=>{
    status.style.color="red";
    status.innerText="❌ Failed to send message. Try again.";
  });
});