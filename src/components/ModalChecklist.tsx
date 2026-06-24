import type { ChecklistSection, FormData } from "../types";
import "./ModalChecklist.css";

interface Props {
  secoes: ChecklistSection[];
  form: FormData;
  onToggleItem: (secaoId: string, itemId: string) => void;
  onFechar: () => void;
  onReset: () => void;
  onGerarRelatorio: () => void;
}

export default function ModalChecklist({
  secoes,
  form,
  onToggleItem,
  onFechar,
  onReset,
  onGerarRelatorio,
}: Props) {
  const totalItens = secoes.reduce((soma, s) => soma + s.itens.length, 0);
  const totalConcluidos = secoes.reduce(
    (soma, s) => soma + s.itens.filter((i) => i.concluido).length,
    0
  );
  const progresso = totalItens === 0 ? 0 : Math.round((totalConcluidos / totalItens) * 100);

  return (
    <div className="sobreposicao-modal" onClick={onFechar}>
      <div className="modal-checklist" onClick={(e) => e.stopPropagation()}>
        <div className="cabecalho-modal">
          <div className="cabecalho-modal-textos">
            <h2>Checklist da Operação</h2>
            <p className="resumo-operacao">
              <strong>{form.tipoCarreteiro}</strong> · {form.tipoOperacao} ·{" "}
              {form.estadoRemetente} → {form.estadoDestinatario}
            </p>
          </div>
          <button className="btn-fechar-modal" onClick={onFechar} aria-label="Fechar">
            ✕
          </button>
        </div>

        <div className="barra-progresso-wrap">
          <div className="barra-progresso-info">
            <span>Progresso</span>
            <span>
              {totalConcluidos} de {totalItens} ({progresso}%)
            </span>
          </div>
          <div className="barra-progresso-trilha">
            <div
              className="barra-progresso-preenchimento"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>

        <div className="corpo-modal">
          {secoes.map((secao) => (
            <div className="secao-checklist" key={secao.id}>
              <p className="titulo-secao-checklist">{secao.titulo}</p>
              <div className="lista-itens">
                {secao.itens.map((it) => (
                  <div
                    key={it.id}
                    className={"item-checklist" + (it.concluido ? " concluido" : "")}
                    onClick={() => onToggleItem(secao.id, it.id)}
                  >
                    <span className="marcador-item">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="#ffffff"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="texto-item">{it.texto}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rodape-modal">
          <button className="btn-terciario" onClick={onReset}>
            Nova Operação
          </button>
          <button className="btn-secundario" onClick={onGerarRelatorio}>
            Gerar Relatório (.txt)
          </button>
        </div>
      </div>
    </div>
  );
}
