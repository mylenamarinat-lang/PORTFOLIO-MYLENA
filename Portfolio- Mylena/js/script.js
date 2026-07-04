// ===============================
// VALIDAÇÃO DO FORMULÁRIO
// ===============================

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos.");
        return;
    }

    if(!emailValido.test(email)){
        alert("Digite um e-mail válido.");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});


// ===============================
// TEMA CLARO / ESCURO
// ===============================

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function(){

    document.body.classList.toggle("claro");

    if(document.body.classList.contains("claro")){
        botaoTema.textContent = "🌞";
    }else{
        botaoTema.textContent = "🌙";
    }

});


// ===============================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ===============================

const secoes = document.querySelectorAll("section");

const aparecer = new IntersectionObserver(function(entradas){

    entradas.forEach(function(entrada){

        if(entrada.isIntersecting){

            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";

        }

    });

});

secoes.forEach(function(secao){

    secao.style.opacity = "0";
    secao.style.transform = "translateY(40px)";
    secao.style.transition = "1s";

    aparecer.observe(secao);

});