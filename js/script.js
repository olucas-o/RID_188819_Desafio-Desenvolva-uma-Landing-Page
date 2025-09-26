const form = document.getElementById('contact-form');


form.addEventListener('submit', async (e) => {
e.preventDefault();


const data = new FormData(form);


const endpoint = "https://api.sheetmonkey.io/form/https://api.sheetmonkey.io/form/meqJUtvPCkYTor7Pd3zPNX";


await fetch(endpoint, {
method: "POST",
body: data
});


alert("Obrigado pelo contato! Em breve retornaremos.");
form.reset();
});