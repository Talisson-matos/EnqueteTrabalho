import { useState } from "react";
import type { FormData, TipoCarreteiro, UF } from "../types";
import { ESTADOS, TIPOS_OPERACAO } from "../constants";
import "./FormularioInicial.css";

interface Props {
  onSubmit: (dados: FormData) => void;
}

const FORM_VAZIO: FormData = {
  tipoCarreteiro: "",
  estadoFilial: "",
  estadoRemetente: "",
  estadoDestinatario: "",
  estadoTomadorFrete: "",
  substituicaoTributaria: false,
  temPedagioCliente: false,
  tipoOperacao: "",
};

const OPCOES_CARRETEIRO: TipoCarreteiro[] = ["Frota", "Terceiro", "Agregado"];

function SeletorEstado({
  id,
  label,
  valor,
  onChange,
}: {
  id: string;
  label: string;
  valor: UF | "";
  onChange: (uf: UF) => void;
}) {
  return (
    <div className="campo">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={valor}
        onChange={(e) => onChange(e.target.value as UF)}
      >
        <option value="" disabled>
          Selecione o estado
        </option>
        {ESTADOS.map((estado) => (
          <option key={estado.sigla} value={estado.sigla}>
            {estado.nome} ({estado.sigla})
          </option>
        ))}
      </select>
    </div>
  );
}

export default function FormularioInicial({ onSubmit }: Props) {
  const [form, setForm] = useState<FormData>(FORM_VAZIO);
  const [erro, setErro] = useState<string>("");

  function validarEEnviar() {
    if (!form.tipoCarreteiro) {
      setErro("Selecione o tipo de carreteiro.");
      return;
    }
    if (
      !form.estadoFilial ||
      !form.estadoRemetente ||
      !form.estadoDestinatario ||
      !form.estadoTomadorFrete
    ) {
      setErro("Preencha todos os estados solicitados.");
      return;
    }
    if (!form.tipoOperacao) {
      setErro("Selecione o tipo de operação.");
      return;
    }
    setErro("");
    onSubmit(form);
  }

  return (
    <div className="pagina-formulario">
      <div className="cartao-formulario">
        <div className="cabecalho-app">
          <h1>Checklist de Operação de Frete</h1>
          <p>Preencha os dados abaixo para gerar o checklist da operação.</p>
        </div>

        {/* Tipo de carreteiro */}
        <div className="secao-form">
          <p className="titulo-secao-form">Tipo de Carreteiro</p>
          <div className="campo">
            <label>Tipo de carreteiro</label>
            <div className="grade-tipo-carreteiro">
              {OPCOES_CARRETEIRO.map((opcao) => (
                <div
                  key={opcao}
                  className={
                    "opcao-carreteiro" +
                    (form.tipoCarreteiro === opcao ? " selecionada" : "")
                  }
                  onClick={() => setForm((f) => ({ ...f, tipoCarreteiro: opcao }))}
                >
                  {opcao}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tributação de ICMS */}
        <div className="secao-form">
          <p className="titulo-secao-form">Tipo de Tributação ICMS</p>

          <div className="grade-estados">
            <SeletorEstado
              id="estadoFilial"
              label="Estado da filial"
              valor={form.estadoFilial}
              onChange={(uf) => setForm((f) => ({ ...f, estadoFilial: uf }))}
            />
            <SeletorEstado
              id="estadoRemetente"
              label="Estado do remetente"
              valor={form.estadoRemetente}
              onChange={(uf) => setForm((f) => ({ ...f, estadoRemetente: uf }))}
            />
            <SeletorEstado
              id="estadoDestinatario"
              label="Estado do destinatário"
              valor={form.estadoDestinatario}
              onChange={(uf) => setForm((f) => ({ ...f, estadoDestinatario: uf }))}
            />
            <SeletorEstado
              id="estadoTomadorFrete"
              label="Estado do tomador do frete"
              valor={form.estadoTomadorFrete}
              onChange={(uf) => setForm((f) => ({ ...f, estadoTomadorFrete: uf }))}
            />
          </div>

          <div className="campo" style={{ marginTop: 16 }}>
            <label
              className="campo-check"
              htmlFor="substituicaoTributaria"
            >
              <input
                id="substituicaoTributaria"
                type="checkbox"
                checked={form.substituicaoTributaria}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    substituicaoTributaria: e.target.checked,
                  }))
                }
              />
              <span>É Substituição Tributária</span>
            </label>
          </div>

          <div className="campo" style={{ marginTop: 10 }}>
            <label className="campo-check" htmlFor="temPedagioCliente">
              <input
                id="temPedagioCliente"
                type="checkbox"
                checked={form.temPedagioCliente}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    temPedagioCliente: e.target.checked,
                  }))
                }
              />
              <span>Tem pedágio de cliente</span>
            </label>
          </div>
        </div>

        {/* Tipo de operação */}
        <div className="secao-form">
          <p className="titulo-secao-form">Tipo de Operação</p>
          <div className="campo">
            <label htmlFor="tipoOperacao">Tipo de operação</label>
            <select
              id="tipoOperacao"
              value={form.tipoOperacao}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  tipoOperacao: e.target.value as FormData["tipoOperacao"],
                }))
              }
            >
              <option value="" disabled>
                Selecione a operação
              </option>
              {TIPOS_OPERACAO.map((op) => (
                <option key={op} value={op}>
                  {op}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="acoes-form">
          <button className="btn-primario" onClick={validarEEnviar}>
            Gerar Checklist
          </button>
          {erro && <div className="mensagem-erro">{erro}</div>}
        </div>
      </div>
    </div>
  );
}
