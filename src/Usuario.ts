import { ChatMediator } from "./ChatMediator";

export abstract class Usuario {
  constructor(
    protected readonly mediador: ChatMediator,
    readonly nome: string
  ) {}

  abstract enviar(mensagem: string): void;
  abstract enviarPrivado(mensagem: string, destinatario: string): void;
  abstract receber(mensagem: string, remetente: string): void;
  abstract receberPrivado(mensagem: string, remetente: string): void;
}
