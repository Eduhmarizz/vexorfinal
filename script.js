// ANIMAÇÃO AO ROLAR A PÁGINA

const elements = document.querySelectorAll(
    ".card, .steps div, .faq div, .form-box"
);


const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });


},{threshold:0.15});



elements.forEach(element=>{

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "0.6s ease";

    observer.observe(element);

});





// FORMULÁRIO


const form = document.querySelector("form");


form.addEventListener("submit",(event)=>{


    event.preventDefault();


    const inputs = form.querySelectorAll(
        "input"
    );


    let preenchido = true;


    inputs.forEach(input=>{

        if(input.value.trim() === ""){

            preenchido = false;

        }

    });



    if(!preenchido){

        alert(
            "Preencha todos os campos para continuar."
        );

        return;

    }



    alert(
        "Obrigado! A VEXOR entrará em contato em breve."
    );


    form.reset();


});