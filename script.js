const correctName = "Desiree";

function checkName() {
  const name = document.getElementById("nameInput").value.trim();

  if (name.toLowerCase() === correctName.toLowerCase()) {
    document.getElementById("nameScreen").classList.add("hidden");
    document.getElementById("q1").classList.remove("hidden");
  } else {
    document.getElementById("nameScreen").classList.add("hidden");
    document.getElementById("refused").classList.remove("hidden");
  }
}

function checkQ1() {
  const answer = document.getElementById("a1").value.toLowerCase();
  if (answer === "blue") {
    document.getElementById("q1").classList.add("hidden");
    document.getElementById("q2").classList.remove("hidden");
  } else {
    alert("Color na dli pa kabalo, dli jud ni akong baby baaaa.");
  }
}

function checkQ2() {
  const answer = document.getElementById("a2").value.toLowerCase();
  if (answer === "super crunch") {
    alert("Its also you baby 😋😋🍴");
    document.getElementById("q2").classList.add("hidden");
    document.getElementById("q3").classList.remove("hidden");
  } else {
    alert("Di ka kabalo unsa akong ganahan kaononn??? Pag baby tika tanawa nalang imong sarili yk yk (Pagkaon jud ang answer HAAHAHAHAHAHAH)");
  }
}

function checkQ3() {
  let answer = document.getElementById("a3").value;
  alert("Awwww cuteta nimo uyss. Ingana diay ko ka special? Basi special child ra haaa??");

  // Hide question 3
  document.getElementById("q3").classList.add("hidden");

  // Show envelope with fade-in
  const envelope = document.getElementById("envelope");
  envelope.classList.remove("hidden");

  // trigger fade-in by adding 'show'
  setTimeout(() => {
    envelope.classList.add("show");
  }, 50); // small delay so transition works

  // Optional: typewriter effect for the message
  typeWriter("Babyyy Happy 9th Monthsarryy 🎉🎉 I love you so muchhh. To celebrate the first monthsary of the year I wanted to show off my skills even if this was made just yesterday and super annoying yet rewarding to make. Nonetheless I just wanna say that Im so so in love with you and youre basically my best friend and lover at the same time. You make me feel so whole and warm inside and I hope I made you feel the same. You are very precious to me and I dont know what Id do without you. I hope that we can do more together this year despite the busy schedule and we can be happy together. I know you almost broke up with me because of my incompetance but I wanna make it up to you. I hope that together we can do alot and still choose each despite the hard times we've faced. I want you to know how much I care about you and cherish you, thats why i wanna do better so that I can love you better. I love you so much baby and I hope this year is way way kinder to us than last year. I pray that everything will go smoothly this year despite the rough start. Have a pleasant day today babyy. I love you so muchhh 🥰🥰🥰");
}

function typeWriter(text) {
  const target = document.getElementById("letter-text");
  target.innerHTML = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      target.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 30); // adjust typing speed
    }
  }

  type();
}
