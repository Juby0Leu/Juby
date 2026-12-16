# Arquivo Limiar — teste 0.0.1

Protótipo mínimo usando Vite e SDK oficial do Owlbear Rodeo. Testa a instalação, abertura da janela, conexão e rolagem de um d20 com notificação para o próprio jogador. Não implementa ficha, armazenamento nem sincronização.

## Rodar localmente

Com Node.js compatível com Vite (22.12+ recomendado):

    npm ci
    npm run dev

Em seu perfil no Owlbear Rodeo, adicione a extensão pelo manifesto http://localhost:5173/manifest.json e habilite-a na sala.

## Publicação GitHub Pages

A pasta dist contém a saída de `npm run build`, incluindo o SDK empacotado. Para publicar, use Settings → Pages → Deploy from a branch → main → / (root). Depois de publicado:

- Manifesto: https://juby0leu.github.io/Juby/owlbear-teste/dist/manifest.json
- Interface: https://juby0leu.github.io/Juby/owlbear-teste/dist/

Não use o manifesto do diretório public para instalar a versão hospedada: ele aponta para a raiz do servidor de desenvolvimento. A versão de produção é gerada com os caminhos corretos para este repositório.

## Checklist

- [ ] Manifesto disponível no Pages
- [ ] Extensão adicionada ao perfil
- [ ] Ícone disponível na sala
- [ ] Janela abre
- [ ] Status: Conectado ao Owlbear!
- [ ] Rolagem d20 gera resultado entre 1 e 20
- [ ] Notificação exibida na interface do Owlbear

Sem acesso a uma sala de teste, a integração real permanece a validar.
