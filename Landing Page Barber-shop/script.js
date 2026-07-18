gsap.registerPlugin(ScrollTrigger);

const botao =
document.getElementById("toggle-theme");

const fundo =
document.querySelector(".fundo");
const agendamento =
document.querySelector(".agendamento");

botao.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    fundo.classList.toggle("dark-mode");

    agendamento.classList.toggle("dark-mode");

    botao.classList.toggle("ativo");
});

gsap.from(".skill h1", {
    y: -80,
    opacity: 0,
    duration: 2,
    delay: 1
});

gsap.from(".skill h2", {
    x: -60,
    opacity: 0,
    duration: 1,
    stagger: 0.2
});

gsap.from(".skill p", {
    x: -60,
    opacity: 0,
    duration: 1,
    stagger: 0.2
});

gsap.from(".card-servico", {
    opacity: 0,
    duration: 1,
    stagger:0.25
});

gsap.from(".form-agendamento", {
    x: 120,
    opacity: 0,
    duration: 1.2
});

gsap.from(".botao-tema", {
    scale: 1.15,
    duration: 0.15,
    yoyo: true,
    repeat: 1
});

gsap.from(".agendamento", {
    scrollTrigger: ".agendamento",
    y: 100,
    opacity: 0,
    duration: 1
});

gsap.from(".servicos-precos", {
    y: 50,
    opacity: 0,
    duration: 1
});

gsap.from("h3", {
    y: -90,
    opacity: 0,
    duration: 1
});

const translations = {
    pt: {
        dark:"Alternar Modo",
        title:"Tradição e modernidade a cada corte",
        about:"Sobre",
        description01:"Uma barbearia moderna que combina tradição, estilo e atendimento de qualidade. O espaço foi projetado para oferecer conforto e praticidade, proporcionando uma experiência diferenciada para clientes que buscam cortes de cabelo, barba e cuidados pessoais realizados por profissionais qualificados.",
        description02:"Com um ambiente acolhedor e serviços personalizados, a barbearia atende diferentes estilos e preferências, utilizando técnicas atualizadas e produtos de alta qualidade. O compromisso com a excelência garante resultados que valorizam a aparência e a confiança de cada cliente.",
        titlecard:"Serviços & Preços",
        aboutdescription:"Conheça nossos serviços e escolha a opção ideal para renovar o seu estilo com praticidade",
        titlecards01:"Corte Tradicional",
        descriptioncard01:"Visual Limpo, acabamento preciso e estilo para o dia a dia.",
        price01:"R$35,00",
        titlecards02:"Barba Completa",
        descriptioncard02:"Desenho, alinhamento e finalização para valorizar seu visual.",
        price02:"R$25,00",
        titlecards03:"Corte + Barba",
        descriptioncard03:"Combinação perfeita para um atendimento completo e sofisticado.",
        price03:"R$50,00",
        titlecards04:"Acabamento",
        descriptioncard04:"Ajustes rápidos para manter o corte e a barba sempre em dia.",
        price04:"R$15,00",
        titlecards05:"Sombracelha",
        descriptioncard05:"Correção e definição discreta para valorizar expreessão e harmonizar o visual.",
        price05:"10,00",
        titlecards06:"Hidratação Capilar",
        descriptioncard06:"Tratamento para fortalecer os fios, reduzir o ressecamento e deixar o cabelo mais saudável e com brilho.",
        price06:"R$20,00",
        agendatime:"Agende seu Horário",
        descriptionagenda:"Escolha a data, o horário e preencha seus dados para simular um agendamento.",
        name:"seu nome",
        selectoption:"Selecione um serviço",
        option01:"Corte Tradicional",
        option02:"Barba Completa",
        option03:"Corte + Barba",
        option04:"Acabamento",
        option05:"Sombrancelha",
        option06:"Hidratação Capilar",
        data:"Escolha uma data",
        time:"Escolha um horário",
        confirmagenda:"Confirmar agendamento",
        attention:"*Este é um Projeto fictício para fins de portfólio. Nenhum agendamento é Real."
    },

    en:{
         dark:"Toggle Theme",
         title:"Tradition and Modern Style in Every Cut",
         about:"About",
         description01:"A modern barbershop that combines tradition, style, and high-quality service. The space is designed to provide comfort and convenience, offering a unique experience for clients seeking haircuts, beard grooming, and personal care from skilled professionals.",
         description02:"With a welcoming atmosphere and personalized services, the barbershop caters to different styles and preferences, using modern techniques and high-quality products. Our commitment to excellence ensures results that enhance every client's appearance and confidence.",
         titlecard:"Services & Pricing",
         aboutdescription:"Explore our services and choose the perfect option to refresh your style with ease.",
         titlecards01:"Classic Haircut",
         descriptioncard01:"A clean look with a precise finish, perfect for everyday style.",
         price01:"$ 15.00",
         titlecards02:"Full Beard Trim",
         descriptioncard02:"Shaping, detailing, and finishing touches to enhance your look.",
         price02:"$ 25.00",
         titlecards03:"Haircut + Beard",
         descriptioncard03:"The perfect combination for a complete and premium grooming experience.",
         price03:"$ 30.00",
         titlecards04:"Touch-Up",
         descriptioncard04:"Quick adjustments to keep your haircut and beard looking sharp.",
         price04:"$ 15.00",
         titlecards05:"Eyebrow Grooming",
         descriptioncard05:"Subtle shaping and definition to enhance your facial features and overall appearance.",
         price05:"$ 10.00",
         titlecards06:"Hair Hydration Treatment",
         descriptioncard06:"A nourishing treatment that strengthens the hair, reduces dryness, and leaves it healthier and shinier.",
         price06:"$ 20.00",
         agendatime:"Book Your Appointment",
         descriptionagenda:"Choose a date, select a time, and fill in your details to simulate an appointment.",
         name:"Your Name",
         selectoption:"Select a Service",
         option01:"Classic Haircut",
         option02:"Full Beard Trim",
         option03:"Haircut + Beard",
         option04:"Touch-Up",
         option05:"Eyebrow Grooming",
         option06:"Hair Hydration Treatment",
         data:"Choose a Date",
         time:"Choose a Time",
         confirmagenda:"Confirm Appointment",
         attention:"*This is a fictional project created for portfolio purposes only. No real appointments can be made."
    }

};

function changeLanguage(language) {

    const elements =
    document.querySelectorAll("[data-translate]");

    elements.forEach((element) => {

       const key = element.dataset.translate;

    const translation = translations[language][key];

    if (!translation) return;

    if (element.tagName === "INPUT") {
        element.placeholder = translation;
    } else {
        element.textContent = translation;
    }

    });

}

const ptbutton =
document.getElementById("pt");
const enbutton =
document.getElementById("en");

ptbutton.addEventListener("click", () => 
    {
        changeLanguage("pt");
    });

enbutton.addEventListener("click", () => 
    {
        changeLanguage("en");
    });   