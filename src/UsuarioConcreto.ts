import { ChatMediator } from "./ChatMediator";
import { Usuario } from "./Usuario";

export class UsuarioConcreto extends Usuario {
  constructor(mediador: ChatMediator, nome: string) {
    super(mediador, nome);
    mediador.registrar(this);
  }

  enviar(mensagem: string): void {
    console.log(`[${this.nome} -> todos]: ${mensagem}`);
    this.mediador.enviarMensagem(mensagem, this);
  }

  enviarPrivado(mensagem: string, destinatario: string): void {
    console.log(`[${this.nome} -> ${destinatario} (privado)]: ${mensagem}`);
    this.mediador.enviarMensagemPrivada(mensagem, this, destinatario);
  }

  receber(mensagem: string, remetente: string): void {
    console.log(`[${this.nome} recebeu de ${remetente}]: ${mensagem}`);
  }

  receberPrivado(mensagem: string, remetente: string): void {
    console.log(`[${this.nome} recebeu PRIVADO de ${remetente}]: ${mensagem}`);
  }
}
