import { ChatMediator } from "./ChatMediator";
import { Usuario } from "./Usuario";

export class ChatMediatorImpl implements ChatMediator {
  private usuarios: Usuario[] = [];

  registrar(usuario: Usuario): void {
    this.usuarios.push(usuario);
    console.log(`[Sistema] ${usuario.nome} entrou no chat.`);
  }

  enviarMensagem(mensagem: string, remetente: Usuario): void {
    for (const u of this.usuarios) {
      if (u !== remetente) {
        u.receber(mensagem, remetente.nome);
      }
    }
  }

  enviarMensagemPrivada(mensagem: string, remetente: Usuario, destinatario: string): void {
    const alvo = this.usuarios.find(
      (u) => u.nome.toLowerCase() === destinatario.toLowerCase()
    );
    if (!alvo) {
      console.log(`[Sistema] Usuário '${destinatario}' não encontrado.`);
      return;
    }
    alvo.receberPrivado(mensagem, remetente.nome);
  }

  usuarioExiste(nome: string): boolean {
    return this.usuarios.some((u) => u.nome.toLowerCase() === nome.toLowerCase());
  }
}
