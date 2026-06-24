// Tipos centrais utilizados pelo formulário e pela geração do checklist.

export type TipoCarreteiro = "Frota" | "Terceiro" | "Agregado";

export type UF =
  | "AC" | "AL" | "AP" | "AM" | "BA" | "CE" | "DF" | "ES" | "GO"
  | "MA" | "MT" | "MS" | "MG" | "PA" | "PB" | "PR" | "PE" | "PI"
  | "RJ" | "RN" | "RS" | "RO" | "RR" | "SC" | "SP" | "SE" | "TO";

export type TipoOperacao =
  | "Garrafa de Insumos"
  | "Unidocs"
  | "Heineken"
  | "Nestlé"
  | "Café Três Corações"
  | "Café LDC"
  | "Café Varginha"
  | "Café Uberlândia"
  | "Arcelormittal"
  | "Gerdau"
  | "Sygenta"
  | "Jolaz";

/** Dados coletados no formulário inicial. */
export interface FormData {
  tipoCarreteiro: TipoCarreteiro | "";
  estadoFilial: UF | "";
  estadoRemetente: UF | "";
  estadoDestinatario: UF | "";
  estadoTomadorFrete: UF | "";
  substituicaoTributaria: boolean;
  temPedagioCliente: boolean;
  tipoOperacao: TipoOperacao | "";
}

/** Um item individual do checklist gerado. */
export interface ChecklistItem {
  id: string;
  texto: string;
  concluido: boolean;
}

/** Uma seção do checklist (ex.: "CTe", "MDFe", "Tributação de ICMS"...). */
export interface ChecklistSection {
  id: string;
  titulo: string;
  itens: ChecklistItem[];
}
