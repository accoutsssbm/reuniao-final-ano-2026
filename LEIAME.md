# Painel da Reunião de Final de Ano 2026

Página: `index.html` (GitHub Pages). Dados: Planilha Google, pelo script `Code.gs`.

## 1. Planilha e script (uma vez)
1. No Google Drive, crie uma planilha em branco chamada "Painel Reunião 2026 - dados".
2. Menu Extensões > Apps Script. Apague o conteúdo de `Código.gs` e cole todo o `Code.gs` deste repositório. Salve.
3. Implantar > Nova implantação > engrenagem > App da Web.
   - Executar como: Eu
   - Quem pode acessar: Qualquer pessoa
4. Clique em Implantar e autorize com a sua conta Google (aviso "app não verificado": Avançado > Acessar).
5. Copie o URL do App da Web (termina em `/exec`).

## 2. Repositório no GitHub
1. Crie um repositório público, por exemplo `reuniao-final-ano-2026`.
2. Add file > Upload files: envie `index.html`, `config.js`, `robots.txt` e a pasta `img`.
3. Edite `config.js` no próprio GitHub e cole o URL do passo 1.5 entre as aspas. Commit.
4. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
5. Em 1 a 2 minutos o painel fica em `https://SEU-USUARIO.github.io/reuniao-final-ano-2026/`.

Na primeira abertura, o painel grava o conteúdo inicial na planilha. Depois disso, tudo que alguém editar é salvo sozinho e aparece para os outros em até 20 segundos.

## Se precisar mudar o script
Implantar > Gerenciar implantações > lápis > Versão: Nova versão > Implantar. O URL continua o mesmo.

## Sons da premiação
`audio/rufar.mp3` toca em loop no slide de destaque até o clique que revela o vencedor; `audio/aplausos.mp3` toca nessa revelação. Para trocar, substitua os arquivos mantendo os nomes.
Origem (Wikimedia Commons): "Drum Roll - Concert Band - United States Air Force Band" (domínio público) e "Sound Effects - Applause after a concert" (CC0), recortados.

## Exportar PPTX e PDF
Na aba Apresentação, "Exportar PPTX" baixa a apresentação em PowerPoint, montada no navegador a partir dos slides do painel. Textos, formas e fotos saem como objetos editáveis. A transição de esmaecimento, as animações de entrada e os sons da premiação vão junto. "Quem é quem?" e Premiação viram dois slides, o de suspense e o da revelação. O PowerPoint só aceita WAV como som de transição, por isso a exportação usa `audio/rufar-pptx.wav` (com a subida de volume já gravada) e `audio/aplausos-pptx.wav`. Se trocar os MP3, gere os WAV de novo.
"Exportar PDF" abre a impressão do navegador com um slide por página: escolha "Salvar como PDF".
Os textos usam as fontes Inter e Barlow Condensed (Google Fonts). Instale as duas no computador que vai apresentar o PPTX para que ele fique igual ao painel.

## Senhas de acesso
As senhas ficam em `config.js` (`PAINEL_SENHAS`), gravadas como SHA-256. Três perfis:
- admin: vê e edita tudo;
- comissao: tudo, menos os slides de Premiação (Destaques do Ano);
- coordenador: só a aba Apresentação e só os slides em que ele aparece em "Quem preenche".

O bloqueio é feito no navegador. Ele impede o acesso casual, mas os dados da planilha continuam chegando a quem abre a página; quem souber usar as ferramentas do navegador consegue ver o conteúdo. Não guarde no painel nada que precise de sigilo real.

## Slides fixos
"Nosso jeito" (`img/nosso-jeito.jpg`) e "Segurança: 5 regras" (`img/regras-seguranca.png`) entram sozinhos logo depois da capa e não podem ser excluídos nem movidos.
