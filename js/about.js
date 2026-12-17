// About page
function about(){
 return `<section class="two"><div><h2>About TECHORA</h2><p>Finding a component in Egypt often means calling or browsing many shops just to learn who actually has it. TECHORA puts the answer in one place for makers, students and engineers: search a part and see which stores have it in stock.</p></div>
 <div><h3>Suggest a product or store</h3><p class="small">Tell us what is missing.</p><textarea id="msg" aria-label="Your suggestion" placeholder="For example: add Raya Shop"></textarea><p><button class="btn" id="send">Send suggestion</button></p><p id="ok" class="small" role="status"></p></div></section>`}

app.innerHTML = about();
document.getElementById("send").onclick = () => {
  const text = document.getElementById("msg").value.trim();
  document.getElementById("ok").textContent = text ? "Thanks. Your suggestion was noted in this demo, but it is not sent anywhere yet." : "Write a suggestion first.";
};
