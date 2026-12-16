# Arquivo Limiar v0.1

Protótipo independente de gerenciamento de fichas para Ordem Paranormal RPG, primeira edição. Não é produto oficial. Interface e implementação originais; nenhum código, imagem ou compêndio do C.R.I.S. foi incluído.

## Como usar
1. Extraia o ZIP e abra `index.html` em um navegador moderno (Chrome, Edge ou Firefox).
2. Crie um agente. Preencha atributos, origem e duas perícias, classe e treinamentos, e identificação.
3. Na ficha, edite recursos, perícias, combate, habilidades, inventário e histórico.
4. Use Exportar backup regularmente. Para restaurar, escolha Importar e selecione o JSON. A restauração acrescenta cópias novas, não substitui registros existentes.

Não requer instalação ou conexão de internet. Os dados ficam no armazenamento local do navegador, vinculado ao arquivo/origem. Não mova o arquivo sem backup; limpar dados do navegador pode apagar fichas. Não há sincronização com outros dispositivos ou com o C.R.I.S.

## Escopo inicial
- Agente NEX 5% ou mundano NEX 0%; atributos com gasto validado; origem manual; classes e escolhas de perícias.
- PV, PE e SAN iniciais calculados, valores atuais e máximos editáveis, atributos e bônus editáveis.
- Rolagens de atributo e perícia (zero = menor de dois d20), iniciativa, ataque e dano; expressão como 2d6+3.
- Defesa básica, inventário com capacidade e espaços, cadastro manual de ataques, habilidades, rituais e equipamentos.
- Dados pessoais, anotações e histórico de até 50 rolagens; exportação JSON da ficha ou backup completo.

Progressão, trilhas, poderes, rituais, proficiências específicas, penalidades, críticos e bônus circunstanciais dependem do jogador. Nenhum catálogo proprietário é incluído. Campanhas, ameaças, homebrew separado e compartilhamento online ficam para futuras versões.

## Testes
`node test-logic.cjs`: testes das regras e fluxo de criação em DOM simulado (executados com sucesso).
`node test.cjs`: roteiro de teste ponta a ponta com Playwright e Chromium. Requer instalação de Playwright e um binário Chromium utilizável (variável CHROMIUM se necessário). Não foi possível executá-lo até o fim no ambiente de criação, pois o executável Chromium estava ausente; o teste visual em navegador real permanece pendente.

## Estrutura
- index.html: HTML, CSS, JavaScript e armazenamento local, em um arquivo.
- test-logic.cjs: testes automatizados de lógica.
- test.cjs: roteiro de teste de interface.
