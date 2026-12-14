# Conecta Salvador

Protótipo front-end de uma plataforma para divulgar cursos e vagas de trabalho em Salvador.

## Arquivos
- `index.html`: estrutura da página.
- `style.css`: cores, layout e responsividade.
- `script.js`: filtros, cadastro demonstrativo e publicação de oportunidades.

## Como executar
1. Baixe ou extraia os três arquivos para a mesma pasta.
2. Abra `index.html` no navegador.
3. Teste os filtros, os cadastros e o botão **Publicar oportunidade**.

## Publicar no GitHub
1. Entre em https://github.com e crie um repositório chamado `conecta-salvador`.
2. Escolha a opção de enviar arquivos (Add file > Upload files).
3. Envie `index.html`, `style.css` e `script.js` (o README também pode ser enviado).
4. Confirme em **Commit changes**.
5. Para publicar como site: entre em Settings > Pages; em Build and deployment escolha **Deploy from a branch**, selecione `main` e a pasta `/ (root)`, depois salve.
6. Aguarde o GitHub Pages publicar e abra o endereço exibido nessa tela.

## Importante: limites desta versão
Este é um protótipo front-end para apresentação acadêmica. Os dados de cadastro e as oportunidades são armazenados no `localStorage` do navegador, portanto não são compartilhados entre dispositivos ou usuários. Não há autenticação real, banco de dados, validação de empresa ou envio de candidatura. Para uso real, será necessário desenvolver um back-end, banco de dados, autenticação segura e políticas de privacidade.
