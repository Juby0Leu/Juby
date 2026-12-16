# Arquivo Limiar — extensão para Owlbear Rodeo

Protótipo independente, v0.1.0. É uma extensão do tipo action popover (iframe), sem SDK, servidor ou permissões adicionais. A versão original em /index.html permanece separada.

## Instalação
1. No repositório Juby0Leu/Juby, ative GitHub Pages a partir da branch main, pasta raiz /, se ainda não estiver habilitado.
2. Após a publicação, confirme que https://juby0leu.github.io/Juby/owlbear/manifest.json abre o manifesto JSON.
3. No perfil do Owlbear Rodeo, clique em Add Extension e informe a URL acima.
4. Habilite Arquivo Limiar na sala e clique no ícone L para abrir.

## Funcionalidades
Assistente de criação, ficha editável, PV/PE/SAN, perícias, ataques, dados, inventário, habilidades e histórico. Interface compacta e backup JSON. Nenhuma integração de tokens ou sincronização de mesa nesta versão.

## Persistência
O armazenamento depende do navegador e do contexto do iframe. Os dados da versão web e da extensão podem ficar separados. Se o navegador bloquear armazenamento, a extensão permite trabalhar temporariamente; exporte ou copie o JSON antes de fechar. Em qualquer caso, recomendamos backups. Para transferir fichas entre contextos, exporte/importе o JSON.

## Referências técnicas
- https://docs.owlbear.rodeo/extensions/reference/manifest/
- https://docs.owlbear.rodeo/extensions/tutorial-hello-world/install-your-extension/
- https://docs.owlbear.rodeo/extensions/tutorial-sharing-your-extension/hosting-your-extension/

A instalação real só pode ser validada após a hospedagem ser ativada.
