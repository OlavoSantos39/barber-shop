import { useEffect, useState } from "react";
import {
  FaCut,
  FaUser,
  FaUserTie,
  FaCalendarAlt,
  FaClock,
  FaCheck,
  FaTimes,
  FaSignOutAlt,
  FaTrash,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import "./App.css";

function App() {
  const [tipoLogin, setTipoLogin] = useState("cliente");
  const [usuario, setUsuario] = useState(null);

  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroLogin, setErroLogin] = useState("");

  const [barbeiro, setBarbeiro] = useState("");
  const [servico, setServico] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  const [agendamentos, setAgendamentos] = useState(() => {
    const dados = localStorage.getItem("agendamentosBarbearia");
    return dados ? JSON.parse(dados) : [];
  });

// Lista de barbeiros
const barbeiros = [
  {
    id: 1,
    nome: "João",
    ativo: true,
  },
  {
    id: 2,
    nome: "Pedro",
    ativo: true,
  },
  {
    id: 3,
    nome: "Carlos",
    ativo: true,
  },
];

  const servicos = [
    {
      id: 1,
      nome: "Corte Masculino",
      preco: 30,
    },
    {
      id: 2,
      nome: "Barba",
      preco: 20,
    },
    {
      id: 3,
      nome: "Corte + Barba",
      preco: 45,
    },
    {
      id: 4,
      nome: "Sobrancelha",
      preco: 10,
    },
    {
      id: 5,
      nome: "Pezinho",
      preco: 10,
    },
  ];

  useEffect(() => {
    localStorage.setItem(
      "agendamentosBarbearia",
      JSON.stringify(agendamentos)
    );
  }, [agendamentos]);

  // ==============================
  // LOGIN
  // ==============================

function fazerLogin(e) {
  e.preventDefault();

  setErroLogin("");

  if (!nome.trim() || !senha.trim()) {
    setErroLogin("Preencha todos os campos.");
    return;
  }

  // Autenticação demonstrativa do barbeiro

  if (tipoLogin === "barbeiro") {
    if (nome === "barbeiro" && senha === "1234") {
      setUsuario({
        nome: "Barbeiro",
        tipo: "barbeiro",
      });
    } else {
      setErroLogin("Usuário ou senha incorretos.");
    }

    return;
  }

  // Autenticação demonstrativa do cliente

  setUsuario({
    nome: nome.trim(),
    tipo: "cliente",
  });
}

function logout() {
  setUsuario(null);
  setNome("");
  setSenha("");
  setMostrarSenha(false);
  setErroLogin("");
}

  // ==============================
  // AGENDAMENTO
  // ==============================

  function criarAgendamento(e) {
    e.preventDefault();

    if (!barbeiro || !servico || !data || !hora) {
      alert("Preencha todos os campos.");
      return;
    }

const horarioOcupado = agendamentos.some(
  (item) =>
    item.barbeiroId === Number(barbeiro) &&
    item.data === data &&
    item.hora === hora &&
    item.status !== "Cancelado"
);

    if (horarioOcupado) {
      alert("Esse horário já está ocupado.");
      return;
    }

    const servicoSelecionado = servicos.find(
      (item) => item.id === Number(servico)
    );

    const barbeiroSelecionado = barbeiros.find(
  (item) => item.id === Number(barbeiro) && item.ativo
);

if (!barbeiroSelecionado) {
  alert("Selecione um barbeiro válido.");
  return;
}

    const novoAgendamento = {
      id: Date.now(),

      cliente: usuario.nome,

      barbeiroId: barbeiroSelecionado.id,

      barbeiroNome: barbeiroSelecionado.nome,

      servico: servicoSelecionado.nome,

      preco: servicoSelecionado.preco,

      data,

      hora,

      status: "Pendente",
    };

    setAgendamentos([...agendamentos, novoAgendamento]);

    setBarbeiro("");
    setServico("");
    setData("");
    setHora("");

    alert("Agendamento realizado!");
  }

  // ==============================
  // BARBEIRO
  // ==============================

  function confirmarAgendamento(id) {
    const atualizados = agendamentos.map((item) =>
      item.id === id
        ? {
            ...item,
            status: "Confirmado",
          }
        : item
    );

    setAgendamentos(atualizados);
  }

  function cancelarAgendamento(id) {
    const atualizados = agendamentos.map((item) =>
      item.id === id
        ? {
            ...item,
            status: "Cancelado",
          }
        : item
    );

    setAgendamentos(atualizados);
  }

  function excluirAgendamento(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este agendamento?"
    );

    if (!confirmar) {
      return;
    }

    setAgendamentos(
      agendamentos.filter((item) => item.id !== id)
    );
  }

  // ==============================
  // TELA DE LOGIN
  // ==============================

if (!usuario) {
  return (
    <div className="login-page">

      <div className="login-banner">
        <div className="banner-content">

          <span className="banner-tag">
            ESTILO E PERSONALIDADE
          </span>

          <h1>
            Seu estilo.<br />
            Sua identidade.
          </h1>

          <p>
            Agende seu próximo corte com praticidade,
            conforto e qualidade.
          </p>

        </div>
      </div>

      <div className="login-area">
        <div className="login-box">

          <div className="logo" translate="no">
            <FaCut />
            <div>
              <h1>Connect</h1>
              <span>BARBER SHOP</span>
            </div>
          </div>

          <div className="login-intro">
            <h2>Bem-vindo!</h2>
            <p>Acesse sua conta para continuar.</p>
          </div>

          <div className="tipo-login">

            <button
              type="button"
              className={tipoLogin === "cliente" ? "ativo" : ""}
              onClick={() => setTipoLogin("cliente")}
            >
              <FaUser />
              Cliente
            </button>

            <button
              type="button"
              className={tipoLogin === "barbeiro" ? "ativo" : ""}
              onClick={() => setTipoLogin("barbeiro")}
            >
              <FaUserTie />
              Barbeiro
            </button>

          </div>

          <form onSubmit={fazerLogin}>

            <label htmlFor="usuario">Usuário</label>

            <input
              id="usuario"
              type="text"
              placeholder="Digite seu usuário"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="senha">Senha</label>

          <div className="campo-senha">

  <input
    id="senha"
    type={mostrarSenha ? "text" : "password"}
    placeholder="Digite sua senha"
    value={senha}
    onChange={(e) => setSenha(e.target.value)}
    autoComplete="current-password"
    required
  />

  <button
    type="button"
    className="btn-mostrar-senha"
    onClick={() => setMostrarSenha(!mostrarSenha)}
    aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
  >
    {mostrarSenha ? <FaEyeSlash /> : <FaEye />}
  </button>

</div>

            {erroLogin && (
  <div className="mensagem-erro" role="alert">
    {erroLogin}
  </div>
)}
            <button
              type="submit"
              className="btn-principal"
            >
              Acessar minha conta
            </button>

          </form>

          <footer className="login-footer">
            Connect Barber Shop
            <br />
            Projeto Integrador II - UESPI
          </footer>

        </div>
      </div>

    </div>
  );
}

  // ==============================
  // PAINEL CLIENTE
  // ==============================

  if (usuario.tipo === "cliente") {

    const meusAgendamentos =
      agendamentos.filter(
        (item) =>
          item.cliente === usuario.nome
      );

    return (
      <div className="app">

        <header>

          <div>
            <FaCut />

            <strong>
              Barbearia
            </strong>
          </div>

          <div>

            <span>
              Olá, {usuario.nome}
            </span>

            <button onClick={logout}>
              <FaSignOutAlt />
              Sair
            </button>

          </div>

        </header>

        <main>

          <h1>
            Agendar horário
          </h1>

          <form
            className="form-agendamento"
            onSubmit={criarAgendamento}
          >
            <label htmlFor="barbeiro">Escolha o barbeiro</label>

<select
  id="barbeiro"
  value={barbeiro}
  onChange={(e) => setBarbeiro(e.target.value)}
  required
>
  <option value="">Selecione um barbeiro</option>

  {barbeiros
    .filter((item) => item.ativo)
    .map((item) => (
      <option key={item.id} value={item.id}>
        {item.nome}
      </option>
    ))}
</select>

            <label>
              Serviço
            </label>

            <select
              value={servico}
              onChange={(e) =>
                setServico(e.target.value)
              }
            >

              <option value="">
                Selecione um serviço
              </option>

              {servicos.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.nome} - R$ {item.preco}
                </option>
              ))}

            </select>

            <label>
              <FaCalendarAlt />
              Data
            </label>

            <input
              type="date"
              value={data}
              onChange={(e) =>
                setData(e.target.value)
              }
            />

            <label>
              <FaClock />
              Horário
            </label>

            <input
              type="time"
              value={hora}
              onChange={(e) =>
                setHora(e.target.value)
              }
            />

            <button
              className="btn-principal"
              type="submit"
            >
              <FaCalendarAlt />

              Agendar
            </button>

          </form>

          <section>

            <h2>
              Meus agendamentos
            </h2>

            {meusAgendamentos.length === 0 ? (

              <p>
                Você ainda não possui agendamentos.
              </p>

            ) : (

              <div className="lista-agendamentos">

                {meusAgendamentos.map(
                  (item) => (

                    <div
                      className="card-agendamento"
                      key={item.id}
                    >

                      <h3>
                        {item.servico}
                      </h3>

                      <p>
                   <FaUserTie /> Barbeiro: {item.barbeiroNome || "Não informado"}
                      </p>

                      <p>
                        <FaCalendarAlt />
                        {" "}
                        {item.data.split("-").reverse().join("/")}
                      </p>

                      <p>
                        <FaClock />
                        {" "}
                        {item.hora}
                      </p>

<p className="valor-agendamento">
  {Number(item.preco).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })}
</p>

                      <span
                        className={`status ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>

                    </div>

                  )
                )}

              </div>
            )}

          </section>

        </main>

      </div>
    );
  }

  // ==============================
  // PAINEL BARBEIRO
  // ==============================

  return (
    <div className="app">

      <header>

        <div>
          <FaCut />

          <strong>
            Painel do Barbeiro
          </strong>
        </div>

        <button onClick={logout}>
          <FaSignOutAlt />
          Sair
        </button>

      </header>

      <main>

        <h1>
          Agendamentos
        </h1>

        <p>
          Consulte, confirme ou cancele os horários
          solicitados pelos clientes.
        </p>

        {agendamentos.length === 0 ? (

          <p>
            Nenhum agendamento encontrado.
          </p>

        ) : (

          <div className="lista-agendamentos">

            {agendamentos.map((item) => (

              <div
                className="card-agendamento"
                key={item.id}
              >

                <h3>
                  {item.cliente}
                </h3>

                <p>
                  <strong>Serviço:</strong>{" "}
                  {item.servico}
                </p>

                <p>
                <FaUserTie /> Barbeiro: {item.barbeiroNome || "Não informado"}
                </p>

                <p>
                  <FaCalendarAlt />
                  {" "}
                  {item.data.split("-").reverse().join("/")}
                </p>

                <p>
                  <FaClock />
                  {" "}
                  {item.hora}
                </p>


<p className="valor-agendamento">
  {Number(item.preco).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })}
</p>

                <p>
                  Status:
                  {" "}
                  <span
                    className={`status ${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </p>

                <div className="acoes">

                  {item.status === "Pendente" && (
                    <>
                      <button
                        className="btn-confirmar"
                        onClick={() =>
                          confirmarAgendamento(
                            item.id
                          )
                        }
                      >
                        <FaCheck />
                        Confirmar
                      </button>

                      <button
                        className="btn-cancelar"
                        onClick={() =>
                          cancelarAgendamento(
                            item.id
                          )
                        }
                      >
                        <FaTimes />
                        Cancelar
                      </button>
                    </>
                  )}

                  <button
                    className="btn-excluir"
                    onClick={() =>
                      excluirAgendamento(
                        item.id
                      )
                    }
                  >
                    <FaTrash />
                    Excluir
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </main>

    </div>
  );
}

export default App;
