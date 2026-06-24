import { useState } from "react";
import type { ChecklistSection, FormData } from "./types";
import { gerarChecklist } from "./checklistRules";
import { montarRelatorio, baixarRelatorioTxt } from "./relatorio";
import FormularioInicial from "./components/FormularioInicial";
import ModalChecklist from "./components/ModalChecklist";
import "./App.css";

export default function App() {
  const [formAtual, setFormAtual] = useState<FormData | null>(null);
  const [secoes, setSecoes] = useState<ChecklistSection[]>([]);
  const [modalAberto, setModalAberto] = useState(false);

  function lidarComSubmissao(dados: FormData) {
    setFormAtual(dados);
    setSecoes(gerarChecklist(dados));
    setModalAberto(true);
  }

  function alternarItem(secaoId: string, itemId: string) {
    setSecoes((atual) =>
      atual.map((secao) => {
        if (secao.id !== secaoId) return secao;
        return {
          ...secao,
          itens: secao.itens.map((it) =>
            it.id === itemId ? { ...it, concluido: !it.concluido } : it
          ),
        };
      })
    );
  }

  function resetar() {
    setModalAberto(false);
    setFormAtual(null);
    setSecoes([]);
  }

  function gerarRelatorio() {
    if (!formAtual) return;
    const conteudo = montarRelatorio(formAtual, secoes);
    const nomeArquivo = `checklist-${formAtual.tipoOperacao
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")}.txt`;
    baixarRelatorioTxt(conteudo, nomeArquivo);
  }

  return (
    <div className="app-raiz">
      <FormularioInicial onSubmit={lidarComSubmissao} />

      {modalAberto && formAtual && (
        <ModalChecklist
          secoes={secoes}
          form={formAtual}
          onToggleItem={alternarItem}
          onFechar={() => setModalAberto(false)}
          onReset={resetar}
          onGerarRelatorio={gerarRelatorio}
        />
      )}
    </div>
  );
}
