const modalidades = [
    {
        tipo: "Força",
        nome: "Musculação",
        texto: "Área de peso livre ampla e máquinas guiadas com biomecânica avançada para ganho de massa muscular, definição e",
        foto: "musculacao.jpg",
    },
    {
        tipo: "Condicionamento",
        nome: "Funcional",
        texto: "Treinamento dinâmico baseado em padrões de movimento naturais do corpo humano, focado em agilidade, core,",
        foto: "funcional.jpg",
    },
    {
        tipo: "Alta Performance",
        nome: "Cross Training",
        texto: "Metodologia de condicionamento extremo que integra ginástica, levantamento de peso olímpico (LPO) e atividades",
        foto: "../imagens/cross.jpg",
    },
    {
        tipo: "Cardiovascular",
        nome: "Cardio",
        texto: "Área equipada com esteiras autopropulsionadas, elípticos de passo variável e escadas ergométricas",
        foto: "cardio.jpg",
    },
    {
        tipo: "Flexibilidade",
        nome: "Pilates",
        texto: "Aulas com foco na estabilização do core, controle postural, flexibilidade e respiração, utilizando os clássicos",
        foto: "pilates.jpg",
    },
    {
        tipo: "Cardiovascular",
        nome: "Spinning",
        texto: "Sessões indoor de alta intensidade em bicicletas de última geração com simulação de percursos reais, guiadas p",
        foto: "spinning.jpg",
    },
    {
        tipo: "Cardiovascular",
        nome: "Fit Dance",
        texto: "Combinação contagiante de coreografias dinâmicas com os maiores hits musicais, ideal para queima calórica e",
        foto: "fitdance.jpg",
    },
    {
        tipo: "Alta Performance",
        nome: "Treinamento Personal",
        texto: "Sessões individuais focadas 100% no seu perfil, limitações e metas, com planejamento estratégico desenhado por",
        foto: "personal.jpg",
    }
];

// MOSTRAR MODALIDADES

const container = document.querySelector(".containerModalidades");

console.log(container);

function mostrarModalidades(lista) {
  container.innerHTML = "";

  lista.forEach((modalidades) => {
    container.innerHTML += `
            <div class="col-lg-3 col-md-6">
                <div class="modalidades-item">
                    <div class="modalidades-foto" style="background-image: url(../imagens/${modalidades.foto});">
                        <div class="modalidades-tipo">
                            ${modalidades.tipo}
                        </div>
                    </div>
                    <div class="modalidades-desc">
                        <h5>${modalidades.nome}</h5>
                        <p>${modalidades.texto}...</p>
                        <button class="modalidades-agendar-btn">Agendar Aula <i class="bi bi-arrow-right"></i></button>
                    </div>
                </div>
            </div>
        `;
  });
}

mostrarModalidades(modalidades);

const modalidadesBtn = document.querySelectorAll(".modalidades-btn");

// TODOS

const todosBtn = document.querySelector(".todos");

todosBtn.addEventListener("click", function (e) {
  e.preventDefault();
  mostrarModalidades(modalidades);
  modalidadesBtn.forEach(modalidadesBtn => {
      modalidadesBtn.classList.remove("ativado");
  });
  todosBtn.classList.toggle("ativado");
});

// FORÇA

function ordemForca() {
  const forca = modalidades.filter((modalidade) => modalidade.tipo === "Força");
  mostrarModalidades(forca);
}

const forcaBtn = document.querySelector(".forca");

forcaBtn.addEventListener("click", function (e) {
  e.preventDefault();
  ordemForca();
  modalidadesBtn.forEach(modalidadesBtn => {
      modalidadesBtn.classList.remove("ativado");
  });
  forcaBtn.classList.toggle("ativado");
});

// CONDICIONAMENTO

function ordemCond() {
  const cond = modalidades.filter((modalidade) => modalidade.tipo === "Condicionamento");
  mostrarModalidades(cond);
}

const condBtn = document.querySelector(".cond");

condBtn.addEventListener("click", function (e) {
  e.preventDefault();
  ordemCond();
    modalidadesBtn.forEach(modalidadesBtn => {
      modalidadesBtn.classList.remove("ativado");
  });
  condBtn.classList.toggle("ativado");
});

// ALTA PERFORMANCE

function ordemAlta() {
  const alta = modalidades.filter((modalidade) => modalidade.tipo === "Alta Performance");
  mostrarModalidades(alta);
}

const altaBtn = document.querySelector(".alta");

altaBtn.addEventListener("click", function (e) {
  e.preventDefault();
  ordemAlta();
    modalidadesBtn.forEach(modalidadesBtn => {
      modalidadesBtn.classList.remove("ativado");
  });
  altaBtn.classList.toggle("ativado");
});

// CARDIOVASCULAR

function ordemCardio() {
  const cardio = modalidades.filter((modalidade) => modalidade.tipo === "Cardiovascular");
  mostrarModalidades(cardio);
}

const cardioBtn = document.querySelector(".cardio");

cardioBtn.addEventListener("click", function (e) {
  e.preventDefault();
  ordemCardio();
    modalidadesBtn.forEach(modalidadesBtn => {
      modalidadesBtn.classList.remove("ativado");
  });
  cardioBtn.classList.toggle("ativado");
});

// FLEXIBILIDADE

function ordemFlex() {
  const flex = modalidades.filter((modalidade) => modalidade.tipo === "Flexibilidade");
  mostrarModalidades(flex);
}

const flexBtn = document.querySelector(".flex");

flexBtn.addEventListener("click", function (e) {
  e.preventDefault();
  ordemFlex();
    modalidadesBtn.forEach(modalidadesBtn => {
      modalidadesBtn.classList.remove("ativado");
  });
  flexBtn.classList.toggle("ativado");
});

// SIMULADOR DE MATRICULA - PLANOS

const planos = [
  {
    id: 1,
    nome: "Basic",
    valor: 139.90,
  },
  {
    nome: "Premium",
    valor: 219.90,
  },
  {
    nome: "Elite",
    valor: 389.90
  }
];

const selectPlanos = document.querySelectorAll(".simulador-planos");

const planoSelecionado = document.querySelector(".plano-selecionado-nome");

const valorPlanoSelecionado = document.querySelector(".plano-selecionado-valor");

let valorTotalPlano = planos[1].valor;
let valorTotal = valorTotalPlano;

const total = document.querySelector(".total");
  total.textContent = "R$ "+ valorTotal.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

const basic = document.querySelector(".basic"); //basic

basic.addEventListener("click", function (e) {
  e.preventDefault();
  selectPlanos.forEach(selectPlanos => {
      selectPlanos.classList.remove("escolhido");
  });
  basic.classList.toggle("escolhido");
  planoSelecionado.textContent = planos[0].nome;
  valorPlanoSelecionado.textContent = "R$ 139,90";
  valorTotalPlano = planos[0].valor;
  valorTotal = valorTotalPlano;
    total.textContent = "R$ "+ valorTotal.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
  });
});

const premium = document.querySelector(".premium"); //premium

premium.addEventListener("click", function (e) {
  e.preventDefault();
  selectPlanos.forEach(selectPlanos => {
      selectPlanos.classList.remove("escolhido");
  });
  premium.classList.toggle("escolhido");
    planoSelecionado.textContent = planos[1].nome;
    valorPlanoSelecionado.textContent = "R$ 219,90";
    valorTotalPlano = planos[1].valor;
    valorTotal = valorTotalPlano;
    total.textContent = "R$ "+ valorTotal.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
  });
});

const elite = document.querySelector(".elite"); //elite

elite.addEventListener("click", function (e) {
  e.preventDefault();
  selectPlanos.forEach(selectPlanos => {
      selectPlanos.classList.remove("escolhido");
  });
  elite.classList.toggle("escolhido");
    planoSelecionado.textContent = planos[2].nome;
    valorPlanoSelecionado.textContent = "R$ 389,90";
    valorTotalPlano = planos[2].valor;
    valorTotal = valorTotalPlano;
    total.textContent = "R$ "+ valorTotal.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
  });
});

// SIMULADOR DE MATRICULA - ADICIONAIS

const opcionais = [
  {
    nome: "Acompanhamento Nutricional Premium",
    valor: 79.90,
  },
  {
    nome: "Armário de Aço Privativo",
    valor: 29.90,
  },
  {
    nome: "Serviço de Lavanderia Premium",
    valor: 49.90,
  },
  {
    nome: "Pacote Suplementação Bistrô",
    valor: 99.90,
  }
];

const adicionaisItens = document.querySelectorAll(".adicionais-item");

const planosOpcionaisLista = document.querySelector(".planos-opcionais-lista");

adicionaisItens.forEach(adicional => {

    adicional.addEventListener("click", () => {

        adicional.classList.toggle("adicionais-escolhido");
        const planosOpcionais = document.querySelector(".planos-opcionais");
        planosOpcionais.classList.remove("hide");
        atualizarLista();
    });
});



function atualizarLista() {
    planosOpcionaisLista.innerHTML = "";

    valorTotal = valorTotalPlano;
    let valorTotalAdicional = 0;

    document.querySelectorAll(".adicionais-item.adicionais-escolhido").forEach(adicional => {

      // Soma o preço
      valorTotalAdicional += Number(adicional.dataset.preco);

      const planosLinha = document.createElement("div");
      planosLinha.classList.toggle("planos-opcionais-linha");

      const nome = document.createElement("p");
      nome.textContent = adicional.dataset.texto;

      const preco = document.createElement("h5");
      preco.textContent = "R$ " + adicional.dataset.preco.replace(".",",");

       planosOpcionaisLista.appendChild(planosLinha);
       planosLinha.appendChild(nome);
       planosLinha.appendChild(preco);

    });

    valorTotal += valorTotalAdicional;

    total.textContent = "R$ "+ valorTotal.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    console.log(total);

};

// FAQ
const faqPergunta = document.querySelectorAll(".faq-pergunta");

faqPergunta.forEach(pergunta => {
  pergunta.addEventListener(("click"), () => {

    const estavaAberta = pergunta.classList.contains("aberto");

    // Fecha todas
    faqPergunta.forEach(item => {
      item.classList.remove("aberto");

      // Encontra a resposta correspondente
      const faqResposta = item.nextElementSibling;
      faqResposta.classList.add("hide");

      const faqIcone = item.querySelector(".faq-pergunta-icon");
      faqIcone.innerHTML= `<i class="bi bi-chevron-down"></i>`
    });

    // Se a clicada estava fechada, abre ela
    if (!estavaAberta) {
      pergunta.classList.add("aberto");

      const faqResposta = pergunta.nextElementSibling;
      faqResposta.classList.remove("hide");

      const faqIcone = pergunta.querySelector(".faq-pergunta-icon");
      faqIcone.innerHTML= `<i class="bi bi-chevron-up"></i>`
    }

  });
});


// MENU MOBILE
const navMobile = document.querySelector(".nav-mobile")
const navMobileBtn = document.querySelector(".menu-button");

navMobileBtn.addEventListener("click", function (e) {
  e.preventDefault();
  navMobile.classList.toggle("hide");
});




