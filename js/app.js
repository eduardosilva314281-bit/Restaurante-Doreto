// Comportamento do site: filtro do cardápio, menu no celular, validação da reserva
// Regras de negócio da spec 003 implementadas aqui

// ---------- Referências aos elementos ----------
const btnMenu = document.querySelector(".btn-menu");
const menu = document.querySelector(".menu");
const pilulas = document.querySelectorAll(".pilula");
const gradePratos = document.getElementById("grade-pratos");
const formReserva = document.getElementById("form-reserva");
const confirma = document.getElementById("confirmacao");

// ---------- Cardápio (spec 002) ----------

// Renderiza os pratos na grade, filtrando por categoria se fornecida
function renderizarCardapio(categoria = "todas") {
  gradePratos.innerHTML = "";

  const pratosFiltrados =
    categoria === "todas"
      ? cardapio
      : cardapio.filter((prato) => prato.categoria === categoria);

  pratosFiltrados.forEach((prato) => {
    const artigo = document.createElement("article");
    artigo.className = "cartao-prato";
    if (!prato.disponivel) {
      artigo.classList.add("indisponivel");
    }

    artigo.innerHTML = `
      <img src="${prato.foto}" alt="Foto do prato ${prato.nome}" class="foto-prato">
      <div class="conteudo-cartao">
        <h3>${prato.nome}</h3>
        <p class="descricao">${prato.descricao}</p>
        <p class="preco">R$ ${prato.preco.toFixed(2).replace(".", ",")}</p>
        ${prato.destaque ? `<span class="destaque">${prato.destaque}</span>` : ""}
        ${prato.disponivel
          ? `<span class="disponibilidade disponivel">Disponível hoje</span>`
          : `<span class="disponibilidade indisponivel">Indisponível hoje</span>`}
      </div>
    `;

    gradePratos.appendChild(artigo);
  });
}

// Filtro por pílulas
pilulas.forEach((pilula) => {
  pilula.addEventListener("click", () => {
    pilulas.forEach((p) => p.classList.remove("ativa"));
    pilula.classList.add("ativa");
    renderizarCardapio(pilula.dataset.categoria);
  });
});

// ---------- Menu do celular ----------
btnMenu.addEventListener("click", () => {
  const aberto = btnMenu.getAttribute("aria-expanded") === "true";
  btnMenu.setAttribute("aria-expanded", !aberto);
  menu.classList.toggle("aberto");
});

// ---------- Reserva de mesa (spec 003) ----------

// Define min e max do campo de data: amanhã e no máximo 30 dias
const inputDia = document.getElementById("dia");
const hoje = new Date();
const amanha = new Date(hoje);
amanha.setDate(hoje.getDate() + 1);
const limite30 = new Date(hoje);
limite30.setDate(hoje.getDate() + 30);

const formatoData = (data) => data.toISOString().split("T")[0];

inputDia.min = formatoData(amanha);
inputDia.max = formatoData(limite30);

// Gera horários de 30 em 30 minutos conforme o dia da semana
function gerarHorarios(diaSelecionado) {
  const select = document.getElementById("horario");
  select.innerHTML = '<option value="">Escolha um horário</option>';

  const data = new Date(diaSelecionado);
  const diaSemana = data.getDay(); // 0=domingo, 1=segunda, ..., 6=sábado

  if (diaSemana === 1) {
    // Segunda-feira: restaurante fechado, sem horários
    return;
  }

  const horarios = [];

  function adicionarHorario(inicio, fim) {
    let h = inicio.split(":").map(Number);
    let minutos = h[0] * 60 + h[1];
    const fimMinutos = fim.split(":").map(Number);
    const fimTotal = fimMinutos[0] * 60 + fimMinutos[1];

    while (minutos <= fimTotal) {
      const hh = String(Math.floor(minutos / 60)).padStart(2, "0");
      const mm = String(minutos % 60).padStart(2, "0");
      horarios.push(`${hh}:${mm}`);
      minutos += 30;
    }
  }

  if (diaSemana === 0) {
    // Domingo: só almoço 11:30–14:30
    adicionarHorario("11:30", "14:30");
  } else {
    // Terça a sábado: almoço 11:30–14:30 e jantar 18:30–22:00
    adicionarHorario("11:30", "14:30");
    adicionarHorario("18:30", "22:00");
  }

  horarios.forEach((h) => {
    const opcao = document.createElement("option");
    opcao.value = h;
    opcao.textContent = h;
    select.appendChild(opcao);
  });
}

// Atualiza horários quando o dia muda
inputDia.addEventListener("change", () => {
  gerarHorarios(inputDia.value);
});

// Limpa mensagens de erro
function limparErros() {
  const erros = document.querySelectorAll(".erro");
  erros.forEach((e) => (e.textContent = ""));
  const campos = document.querySelectorAll(".campo");
  campos.forEach((c) => c.classList.remove("erro-campo"));
}

// Mostra erro abaixo de um campo
function mostrarErro(idCampo, mensagem) {
  const erro = document.getElementById("erro-" + idCampo);
  if (erro) {
    erro.textContent = mensagem;
    const campo = document.getElementById(idCampo).closest(".campo");
    if (campo) campo.classList.add("erro-campo");
  }
}

// Valida todas as regras de negócio antes de enviar
function validarReserva() {
  limparErros();
  let valido = true;

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const dia = inputDia.value;
  const horario = document.getElementById("horario").value;
  const pessoas = parseInt(document.getElementById("pessoas").value, 10);

  // RN09: campos obrigatórios
  if (!nome) {
    mostrarErro("nome", "Informe seu nome.");
    valido = false;
  }
  if (!telefone) {
    mostrarErro("telefone", "Informe seu telefone.");
    valido = false;
  }
  if (!dia) {
    mostrarErro("dia", "Escolha um dia.");
    valido = false;
  } else {
    // RN03: só a partir de amanhã
    const dataSelecionada = new Date(dia);
    if (dataSelecionada <= hoje) {
      mostrarErro("dia", "A reserva só pode ser feita a partir de amanhã.");
      valido = false;
    }
    // RN04: no máximo 30 dias de antecedência
    if (dataSelecionada > limite30) {
      mostrarErro("dia", "A reserva pode ser feita com no máximo 30 dias de antecedência.");
      valido = false;
    }
    // RN05: não abre segunda-feira
    if (dataSelecionada.getDay() === 1) {
      mostrarErro("dia", "Não abrimos às segundas-feiras.");
      valido = false;
    }
  }
  if (!horario) {
    mostrarErro("horario", "Escolha um horário.");
    valido = false;
  }
  if (!pessoas || pessoas < 1) {
    mostrarErro("pessoas", "Informe a quantidade de pessoas.");
    valido = false;
  } else if (pessoas > 8) {
    // RN01 e RN02: máximo 8; acima disso, ligar
    mostrarErro("pessoas", "Para mais de 8 pessoas, ligue para 44 998823049.");
    valido = false;
  }

  return valido;
}

// Envio do formulário (simulação, não guarda dados — RN11)
formReserva.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!validarReserva()) {
    return;
  }

  // RN11: simulação — mostra confirmação na tela, não armazena nada
  formReserva.style.display = "none";
  confirma.innerHTML = `
    <h3>Reserva recebida!</h3>
    <p>Obrigado, ${document.getElementById("nome").value.trim()}. Sua reserva foi simulada com sucesso.</p>
    <p>Entramos em contato pelo telefone ${document.getElementById("telefone").value.trim()} para confirmar.</p>
    <button type="button" class="botao" id="nova-reserva">Fazer outra reserva</button>
  `;

  document.getElementById("nova-reserva").addEventListener("click", () => {
    confirma.innerHTML = "";
    formReserva.style.display = "block";
    formReserva.reset();
    document.getElementById("horario").innerHTML = '<option value="">Escolha um horário</option>';
  });
});

// ---------- Inicialização ----------
renderizarCardapio();