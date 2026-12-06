/**
 * Única fonte dos dados da festa. Edite somente este arquivo.
 * Enquanto um campo estiver `null`, o convite mostra "a definir"
 * e não cria links nem mapas.
 */
export interface Party {
  childName: string;
  /** AAAA-MM-DD */
  date: string;
  /** "HH:MM" (24 h), por exemplo "15:00" */
  time: string | null;
  venue: string | null;
  address: string | null;
  /** Opcional: link exato do Google Maps. Sem ele, o link é montado pelo endereço. */
  mapsUrl: string | null;
  /** DDD + número, com ou sem +55 */
  whatsapp: string | null;
  /** Assinatura do encerramento */
  signature: string;
  /**
   * Opcional: imagem própria na página do convite (foto do aniversariante ou arte
   * que a família tenha autorização para usar). Coloque o arquivo em
   * public/personalizado/ e informe só o nome, por exemplo "davi.jpg".
   */
  photo: { file: string; alt: string } | null;
}

export const party: Party = {
  childName: 'Davi',
  date: '2027-04-10',
  time: null,
  venue: null,
  address: null,
  mapsUrl: null,
  whatsapp: null,
  signature: 'Com carinho, família do Davi.',
  photo: null,
};

export const placeholders = {
  time: '[HORÁRIO A DEFINIR]',
  venue: '[LOCAL A DEFINIR]',
  address: '[ENDEREÇO A DEFINIR]',
  whatsapp: '[WHATSAPP A DEFINIR]',
} as const;
