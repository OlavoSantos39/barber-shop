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
} from "react-icons/fa";

import "./App.css";

function App() {
  const [tipoLogin, setTipoLogin] = useState("cliente");
  const [usuario, setUsuario] = useState(null);

  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");

  const [servico, setServico] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  const [agendamentos, setAgendamentos] = useState(() => {
    const dados = localStorage.getItem("agendamentosBarbearia");
    return dados ? JSON.parse(dados) : [];
  });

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

  // Login

  function fazerLogin(e) {
    e.preventDefault();

    if (!nome || !senha) {
      alert("Preencha nome e senha.");
      return;
    }

    // Login simples apenas para demonstração.
    // Depois isso será substituído pelo backend.

    if (tipoLogin === "barbeiro") {
      if (nome === "barbeiro" && senha === "1234") {
        setUsuario({
          nome: "Barbeiro",
          tipo: "barbeiro",
        });
      } else {
        alert("Login do barbeiro incorreto.");
      }

      return;
    }

    setUsuario({
      nome: nome,
      tipo: "cliente",
    });
  }

  function logout() {
    setUsuario(null);
    setNome("");
    setSenha("");
  }

  // Agendamento

  function criarAgendamento(e) {
    e.preventDefault();

    if (!servico || !data || !hora) {
      alert("Preencha todos os campos.");
      return;
    }

    const horarioOcupado = agendamentos.some(
      (item) =>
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
