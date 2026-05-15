import * as readline from "readline";
import { ChatMediatorImpl } from "./ChatMediatorImpl";
import { UsuarioConcreto } from "./UsuarioConcreto";
import { Usuario } from "./Usuario";

const mediador = new ChatMediatorImpl();
const usuarios = new Map<string, Usuario>();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("=== Chat Mediator ===");
console.log("Comandos:");
console.log("  /entrar <nome>                  - entrar no chat");
console.log("  /msg <nome> <mensagem>           - enviar mensagem para todos");
console.log("  /privado <de> <para> <mensagem> - enviar mensagem privada");
console.log("  /sair                           - encerrar");
console.log("====================\n");

rl.on("line", (linha) => {
  linha = linha.trim();
  if (!linha) return;

  const [comando, ...resto] = linha.split(" ");

  switch (comando) {
    case "/entrar": {
      const nome = resto[0];
      if (!nome) { console.log("Uso: /entrar <nome>"); break; }
      if (usuarios.has(nome.toLowerCase())) {
        console.log(`[Sistema] Nome '${nome}' já está em uso.`);
        break;
      }
      const u = new UsuarioConcreto(mediador, nome);
      usuarios.set(nome.toLowerCase(), u);
      break;
    }

    case "/msg": {
      const [nome, ...palavras] = resto;
      if (!nome || palavras.length === 0) { console.log("Uso: /msg <nome> <mensagem>"); break; }
      const u = usuarios.get(nome.toLowerCase());
      if (!u) { console.log(`[Sistema] '${nome}' não entrou no chat. Use /entrar primeiro.`); break; }
      u.enviar(palavras.join(" "));
      break;
    }

    case "/privado": {
      const [de, para, ...palavras] = resto;
      if (!de || !para || palavras.length === 0) { console.log("Uso: /privado <de> <para> <mensagem>"); break; }
      const u = usuarios.get(de.toLowerCase());
      if (!u) { console.log(`[Sistema] '${de}' não entrou no chat. Use /entrar primeiro.`); break; }
      if (!mediador.usuarioExiste(para)) { console.log(`[Sistema] '${para}' não está no chat.`); break; }
      u.enviarPrivado(palavras.join(" "), para);
      break;
    }

    case "/sair": {
      console.log("[Sistema] Encerrando chat.");
      rl.close();
      process.exit(0);
    }

    default:
      console.log("[Sistema] Comando desconhecido. Use /entrar, /msg, /privado ou /sair.");
  }
});
