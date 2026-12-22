# 🎮 Linkboy Skin Studio

Ferramenta web gratuita e open-source para criar, editar, testar e empacotar skins personalizadas (`.lbskin`) para o emulador **Linkboy** (GBA / GBC) diretamente no navegador.

*Free and open-source web tool to create, edit, preview, and package custom skins (`.lbskin`) for the **Linkboy** emulator (GBA / GBC) directly in the browser.*

---

## ✨ Recursos / Features

* **Editor Visual Interativo (`index.html`):**
  * Abra arquivos `.lbskin` / `.zip` existentes ou crie do zero com qualquer imagem de fundo.
  * **Simulador de Tela:** Teste o enquadramento com uma tela simulada ou carregue uma captura de tela real de jogo.
  * **Linhas-Guia Magnéticas (Snap):** Alinhamento automático com o centro da tela e bordas de outros botões (segure `Alt` para mover livremente).
  * **Precisão e Histórico:** Mova com as setas (`1px` ou `Shift + Setas` para `10px`), desfaça ações (`Ctrl + Z`) e remova botões extras (`Delete`).
  * **Trava de Proporção:** Mantém a proporção original das telas de **GBA (3:2)** e **GBC (10:9)** sem distorção.
* **Mesclador Multi-Resolução (`mesclador.html`):**
  * Una vários arquivos `.lbskin` (ex: Retrato + Paisagem + Tablets) em um único pacote universal.
  * Gere uma **Imagem de Referência 16:9 (`1920x1080`)** com todos os fundos organizados automaticamente em grade.

---

## 🎨 Galeria de Skins da Comunidade (`/skins`)

Quer compartilhar sua skin com outros jogadores?
1. Crie uma pasta com o nome da sua skin dentro de `/skins` (ex: `/skins/pearl-blue/`).
2. Adicione o arquivo final `.lbskin` e a **Imagem de Referência 16:9** gerada pelo Mesclador.
3. Abra um **Pull Request** neste repositório!

---

## 📄 Licença / License

Distribuído sob a licença **MIT**. Veja `LICENSE` para mais informações.
