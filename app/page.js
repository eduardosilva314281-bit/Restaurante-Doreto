"use client";

import { useState, useEffect } from "react";

const cardapio = [
  { id: 1, categoria: "entradas", nome: "Bolinho de bacalhau", descricao: "6 unidades, com limão", preco: 34.00, destaque: "Mais pedido", disponivel: true, foto: "/imagens/cardapio/bolinho-bacalhau.jpg" },
  { id: 2, categoria: "entradas", nome: "Bruschetta de tomate", descricao: "Pão italiano, tomate e manjericão", preco: 26.00, destaque: "Vegetariano", disponivel: true, foto: "/imagens/cardapio/bruschetta.jpg" },
  { id: 3, categoria: "pratos", nome: "Parmegiana de frango", descricao: "Com arroz, fritas e molho da casa", preco: 46.00, destaque: "Mais pedido", disponivel: true, foto: "/imagens/cardapio/parmegiana.jpg" },
  { id: 4, categoria: "pratos", nome: "Risoto de cogumelos", descricao: "Cogumelos frescos e parmesão", preco: 52.00, destaque: "Vegetariano", disponivel: true, foto: "/imagens/cardapio/risoto-cogumelos.jpg" },
  { id: 5, categoria: "pratos", nome: "Peixe grelhado", descricao: "Legumes salteados e arroz de ervas", preco: 58.00, destaque: "", disponivel: false, foto: "/imagens/cardapio/peixe-grelhado.jpg" },
  { id: 6, categoria: "sobremesas", nome: "Pudim de leite", descricao: "Receita da família", preco: 16.00, destaque: "Mais pedido", disponivel: true, foto: "/imagens/cardapio/pudim.jpg" },
  { id: 7, categoria: "sobremesas", nome: "Petit gâteau", descricao: "Com sorvete de creme", preco: 22.00, destaque: "", disponivel: true, foto: "/imagens/cardapio/petit-gateau.jpg" },
  { id: 8, categoria: "bebidas", nome: "Limonada suíça", descricao: "500 ml", preco: 14.00, destaque: "", disponivel: true, foto: "/imagens/cardapio/limonada-suica.jpg" },
];

export default function Home() {
  const [categoriaAtiva, setCategoriaAtiva] = useState("todas");
  const [menuAberto, setMenuAberto] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [erros, setErros] = useState({});
  const [camposComErro, setCamposComErro] = useState({});
  const [formData, setFormData] = useState({
    nome: "", telefone: "", dia: "", horario: "", pessoas: "", observacao: "",
  });
  });

  useEffect(() => {
    const inputDia = document.getElementById("dia");
    if (!inputDia) return;
    const hoje = new Date();
    const amanha = new Date(hoje);
    amanha.setDate(hoje.getDate() + 1);
    const limite30 = new Date(hoje);
    limite30.setDate(hoje.getDate() + 30);
    const formatoData = (data) => data.toISOString().split("T")[0];
    inputDia.min = formatoData(amanha);
    inputDia.max = formatoData(limite30);
  }, []);

  function gerarHorarios(diaSelecionado) {
    const select = document.getElementById("horario");
    if (!select) return;
    select.innerHTML = '<option value="">Escolha um horário</option>';
    const data = new Date(diaSelecionado);
    const diaSemana = data.getDay();
    if (diaSemana === 1) return;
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
      adicionarHorario("11:30", "14:30");
    } else {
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

  useEffect(() => {
    const inputDia = document.getElementById("dia");
    if (inputDia) {
      inputDia.addEventListener("change", () => {
        gerarHorarios(inputDia.value);
      });
    }
  }, []);

  function limparErros() {
    setErros({});
    setCamposComErro({});
  }

  function validarReserva() {
    limparErros();
    let valido = true;
    const novoErros = {};
    const novosCamposComErro = {};
    const hoje = new Date();
    if (!formData.nome.trim()) {
      novoErros.nome = "Informe seu nome.";
      novosCamposComErro.nome = true;
      valido = false;
    }
    if (!formData.telefone.trim()) {
      novoErros.telefone = "Informe seu telefone.";
      novosCamposComErro.telefone = true;
      valido = false;
    }
    if (!formData.dia) {
      novoErros.dia = "Escolha um dia.";
      novosCamposComErro.dia = true;
      valido = false;
    } else {
      const dataSelecionada = new Date(formData.dia);
      if (dataSelecionada <= hoje) {
        novoErros.dia = "A reserva só pode ser feita a partir de amanhã.";
        novosCamposComErro.dia = true;
        valido = false;
      }
      const limite30 = new Date(hoje);
      limite30.setDate(hoje.getDate() + 30);
      if (dataSelecionada > limite30) {
        novoErros.dia = "A reserva pode ser feita com no máximo 30 dias de antecedência.";
        novosCamposComErro.dia = true;
        valido = false;
      }
      if (dataSelecionada.getDay() === 1) {
        novoErros.dia = "Não abrimos às segundas-feiras.";
        novosCamposComErro.dia = true;
        valido = false;
      }
    }
    if (!formData.horario) {
      novoErros.horario = "Escolha um horário.";
      novosCamposComErro.horario = true;
      valido = false;
    }
    const pessoas = parseInt(formData.pessoas, 10);
    if (!pessoas || pessoas < 1) {
      novoErros.pessoas = "Informe a quantidade de pessoas.";
      novosCamposComErro.pessoas = true;
      valido = false;
    } else if (pessoas > 8) {
      novoErros.pessoas = "Para mais de 8 pessoas, ligue para 44 998823049.";
      novosCamposComErro.pessoas = true;
      valido = false;
    }
    setErros(novoErros);
    setCamposComErro(novosCamposComErro);
    return valido;
  }

  function lidarComSubmit(evento) {
    evento.preventDefault();
    if (!validarReserva()) return;
    setMostrarConfirmacao(true);
  }

  function novaReserva() {
    setMostrarConfirmacao(false);
    setFormData({ nome: "", telefone: "", dia: "", horario: "", pessoas: "", observacao: "" });
    const select = document.getElementById("horario");
    if (select) select.innerHTML = '<option value="">Escolha um horário</option>';
  }

  const pratosFiltrados =
    categoriaAtiva === "todas"
      ? cardapio
      : cardapio.filter((prato) => prato.categoria === categoriaAtiva);

  return (
    <div>
      <header className="cabecalho">
        <div className="container">
          <div className="logo">Restaurante Doretos</div>
          <nav className={`menu ${menuAberto ? "aberto" : ""}`} aria-label="Menu principal">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#cardapio">Cardápio</a>
            <a href="#reservas">Reservas</a>
            <a href="#contato">Contato</a>
          </nav>
          <button
            className="btn-menu"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto(!menuAberto)}
          >
            &#9776;
          </button>
        </div>
      </header>

      <section id="inicio" className="hero">
        <div className="container">
          <h1>Restaurante Doretos</h1>
          <p className="frase">Comida caseira, tipicas da Italia</p>
          <a href="#reservas" className="botao">Reservar mesa</a>
        </div>
      </section>

      <section id="sobre" className="sobre">
        <div className="container">
          <h2>Sobre a casa</h2>
          <p>Restaurante pequeno de bairro no Bairro Panorama, com comida caseira e clientes fiéis da vizinhança.</p>
          <p>Venha almoçar ou jantar com a gente. Segunda-feira estamos fechados.</p>
        </div>
      </section>

      <section id="cardapio" className="cardapio">
        <div className="container">
          <h2>Nosso cardápio</h2>
          <p>Veja o que temos disponível hoje.</p>
          <div className="filtro-pilulas">
            <button className={`pilula ${categoriaAtiva === "todas" ? "ativa" : ""}`} onClick={() => setCategoriaAtiva("todas")}>Todas</button>
            <button className={`pilula ${categoriaAtiva === "entradas" ? "ativa" : ""}`} onClick={() => setCategoriaAtiva("entradas")}>Entradas</button>
            <button className={`pilula ${categoriaAtiva === "pratos" ? "ativa" : ""}`} onClick={() => setCategoriaAtiva("pratos")}>Pratos</button>
            <button className={`pilula ${categoriaAtiva === "sobremesas" ? "ativa" : ""}`} onClick={() => setCategoriaAtiva("sobremesas")}>Sobremesas</button>
            <button className={`pilula ${categoriaAtiva === "bebidas" ? "ativa" : ""}`} onClick={() => setCategoriaAtiva("bebidas")}>Bebidas</button>
          </div>
          <div className="grade-pratos" id="grade-pratos">
            {pratosFiltrados.map((prato) => (
              <article key={prato.id} className={`cartao-prato ${!prato.disponivel ? "indisponivel" : ""}`}>
                <img src={prato.foto} alt={`Foto do prato ${prato.nome}`} className="foto-prato" />
                <div className="conteudo-cartao">
                  <h3>{prato.nome}</h3>
                  <p className="descricao">{prato.descricao}</p>
                  <p className="preco">R$ {prato.preco.toFixed(2).replace(".", ",")}</p>
                  {prato.destaque && <span className="destaque">{prato.destaque}</span>}
                  {prato.disponivel ? (
                    <span className="disponibilidade disponivel">Disponível hoje</span>
                  ) : (
                    <span className="disponibilidade indisponivel">Indisponível hoje</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reservas" className="reservas">
        <div className="container">
          <h2>Reserva de mesa</h2>
          <p>Preencha os dados abaixo. Sua reserva será gravada.</p>
          {mostrarConfirmacao ? (
            <div className="confirmacao" role="alert" aria-live="polite">
              <h3>Reserva recebida!</h3>
              <p>Obrigado, {formData.nome}. Sua reserva foi gravada com sucesso.</p>
              <p>Entramos em contato pelo telefone {formData.telefone} para confirmar.</p>
              <button type="button" className="botao" onClick={novaReserva}>Fazer outra reserva</button>
            </div>
          ) : (
            <form id="form-reserva" noValidate onSubmit={lidarComSubmit}>
              <div className={`campo ${camposComErro.nome ? "erro-campo" : ""}`}>
                <label htmlFor="nome">Nome completo <span className="obrigatorio">*</span></label>
                <input type="text" id="nome" name="nome" required value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} />
                <span className="erro" id="erro-nome">{erros.nome}</span>
              </div>
              <div className={`campo ${camposComErro.telefone ? "erro-campo" : ""}`}>
                <label htmlFor="telefone">Telefone <span className="obrigatorio">*</span></label>
                <input type="tel" id="telefone" name="telefone" required value={formData.telefone} onChange={(e) => setFormData({ ...formData, telefone: e.target.value })} />
                <span className="erro" id="erro-telefone">{erros.telefone}</span>
              </div>
              <div className={`campo ${camposComErro.dia ? "erro-campo" : ""}`}>
                <label htmlFor="dia">Dia da reserva <span className="obrigatorio">*</span></label>
                <input type="date" id="dia" name="dia" required min="" max="" value={formData.dia} onChange={(e) => setFormData({ ...formData, dia: e.target.value })} />
                <span className="erro" id="erro-dia">{erros.dia}</span>
              </div>
              <div className={`campo ${camposComErro.horario ? "erro-campo" : ""}`}>
                <label htmlFor="horario">Horário <span className="obrigatorio">*</span></label>
                <select id="horario" name="horario" required value={formData.horario} onChange={(e) => setFormData({ ...formData, horario: e.target.value })}>
                  <option value="">Escolha um horário</option>
                </select>
                <span className="erro" id="erro-horario">{erros.horario}</span>
              </div>
              <div className={`campo ${camposComErro.pessoas ? "erro-campo" : ""}`}>
                <label htmlFor="pessoas">Quantas pessoas <span className="obrigatorio">*</span></label>
                <input type="number" id="pessoas" name="pessoas" required min="1" max="8" value={formData.pessoas} onChange={(e) => setFormData({ ...formData, pessoas: e.target.value })} />
                <span className="erro" id="erro-pessoas">{erros.pessoas}</span>
              </div>
              <div className={`campo ${camposComErro.observacao ? "erro-campo" : ""}`}>
                <label htmlFor="observacao">Observação (opcional)</label>
                <textarea id="observacao" name="observacao" maxLength="200" value={formData.observacao} onChange={(e) => setFormData({ ...formData, observacao: e.target.value })} />
                <span className="erro" id="erro-observacao">{erros.observacao}</span>
              </div>
              <button type="submit" className="botao">Enviar reserva</button>
            </form>
          )}
        </div>
      </section>

      <section id="contato" className="contato">
        <div className="container">
          <h2>Contato e horários</h2>
          <div className="contato-grid">
            <div className="contato-item">
              <strong>Endereço:</strong>
              <p>Rua das Laranjeiras, 120 — Bairro Panorama</p>
            </div>
            <div className="contato-item">
              <strong>Telefone:</strong>
              <p><a href="tel:44998823049">44 998823049</a></p>
            </div>
            <div className="contato-item">
              <strong>Horário de funcionamento:</strong>
              <ul>
                <li>Segunda: fechado</li>
                <li>Terça a sexta: 11h30–15h e 18h30–23h</li>
                <li>Sábado: 11h30–23h</li>
                <li>Domingo: 11h30–16h</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="rodape">
        <div className="container">
          <p>&copy; Restaurante Doretos — Bairro Panorama</p>
        </div>
      </footer>

    </div>
  );
}