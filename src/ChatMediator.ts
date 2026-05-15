import { Usuario } from "./Usuario";

export interface ChatMediator {
  registrar(usuario: Usuario): void;
  enviarMensagem(mensagem: string, remetente: Usuario): void;
  enviarMensagemPrivada(mensagem: string, remetente: Usuario, destinatario: string): void;
  usuarioExiste(nome: string): boolean;
}
