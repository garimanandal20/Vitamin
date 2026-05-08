document.querySelectorAll('.myth-q').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const item=btn.parentElement;
    const wasOpen=item.classList.contains('open');
    document.querySelectorAll('.myth-item').forEach(i=>i.classList.remove('open'));
    if(!wasOpen)item.classList.add('open');
  });
});

let chatOpen=false;
const history=[];

function toggleChat(){
  chatOpen=!chatOpen;
  document.getElementById('chatWindow').classList.toggle('open',chatOpen);
  if(chatOpen&&document.getElementById('chatMsgs').children.length===0){
    setTimeout(()=>addBot("Hi! 🌿 I'm VitaBot — here to help you understand vitamins and nutrition. What would you like to learn about?"),300);
  }
}
function addBot(text){
  const c=document.getElementById('chatMsgs');
  const d=document.createElement('div');d.className='msg bot';
  d.innerHTML=`<div class="msg-av">🌿</div><div class="bubble">${text}</div>`;
  c.appendChild(d);c.scrollTop=c.scrollHeight;
}
function addUser(text){
  const c=document.getElementById('chatMsgs');
  const d=document.createElement('div');d.className='msg user';
  d.innerHTML=`<div class="bubble">${text}</div>`;
  c.appendChild(d);c.scrollTop=c.scrollHeight;
}
function showTyping(){
  const c=document.getElementById('chatMsgs');
  const d=document.createElement('div');d.className='msg bot';d.id='typing';
  d.innerHTML=`<div class="msg-av">🌿</div><div class="bubble"><div class="typing-wrap"><div class="tdot"></div><div class="tdot"></div><div class="tdot"></div></div></div>`;
  c.appendChild(d);c.scrollTop=c.scrollHeight;
}
function removeTyping(){const t=document.getElementById('typing');if(t)t.remove();}
function sendQ(text){document.getElementById('quickBtns').style.display='none';go(text);}
function sendMsg(){go(document.getElementById('chatIn').value.trim());}

function getBotResponse(text) {
  text = text.toLowerCase();
  if (text.includes('vitamin d')) {
    return "Vitamin D regulates calcium absorption for strong bones and teeth, supports immune defense, and plays a critical role in mood regulation and muscle function. Most people get it from sun exposure but many remain deficient. Get it from fatty fish, egg yolks, fortified milk, or sun! ☀️";
  } else if (text.includes('deficient') || text.includes('deficiency')) {
    return "Common deficiency signs include fatigue, bone pain, hair loss, poor night vision, brain fog, bleeding gums, mood changes, or muscle cramps. If you suspect deficiency, get blood tests for D, B12, iron, and folate. Always consult a doctor! 🩺";
  } else if (text.includes('energy')) {
    return "For energy, focus on B-complex vitamins (B1-B12) from whole grains, legumes, meat, eggs, and leafy greens. Also ensure adequate iron, folate, and Vitamin D. Stay hydrated and eat balanced meals! ⚡";
  } else if (text.includes('skin')) {
    return "Vitamin C, E, A, biotin (B7), and zinc support skin health. Eat citrus, nuts, sweet potatoes, and leafy greens. Protect from sun and stay hydrated for glowing skin! ✨";
  } else if (text.includes('supplement')) {
    return "Supplements can fill gaps but whole foods are best. Use them for deficiencies (like D in winter) or specific needs (pregnancy). Prioritize food first — consult a doctor before starting supplements. 🌿";
  } else if (text.includes('vitamin c')) {
    return "Vitamin C is a powerful antioxidant that boosts immunity, collagen for skin/wound healing, and iron absorption. Find it in citrus fruits, bell peppers, strawberries, broccoli, and guava. 🍊";
  } else if (text.includes('vitamin a')) {
    return "Vitamin A supports vision (especially night vision), immune function, skin renewal, and reproductive health. Sources: liver, dairy, eggs, carrots, spinach, mangoes. 🥕";
  } else if (text.includes('b-complex') || text.includes('b vitamins')) {
    return "B vitamins drive energy metabolism, nervous system function, red blood cell formation, and DNA synthesis. B12 and folate are crucial for pregnancy and brain health. Eat whole grains, legumes, meat, eggs, dairy. 🥬";
  } else if (text.includes('vitamin k')) {
    return "Vitamin K is vital for blood clotting and bone health (works with D3). K1 from leafy greens, K2 from fermented foods like natto and cheese. Prevents excessive bleeding. 🥬";
  } else if (text.includes('vitamin e')) {
    return "Vitamin E protects cell membranes from damage, supports immunity, and may reduce chronic disease risk. Sources: almonds, sunflower seeds, avocado, olive oil, spinach. 🌰";
  } else {
    return "I'm VitaBot, your vitamin education assistant! Ask me about specific vitamins, deficiency symptoms, food sources, absorption tips, or nutrition myths. What vitamin question can I help with? 🌿";
  }
}

async function go(text){
  if(!text)return;
  document.getElementById('chatIn').value='';
  addUser(text);history.push({role:'user',content:text});showTyping();
  setTimeout(() => {
    removeTyping();
    const reply = getBotResponse(text);
    history.push({role:'assistant',content:reply});
    addBot(reply);
  }, 1000 + Math.random() * 1000); // simulate delay
}