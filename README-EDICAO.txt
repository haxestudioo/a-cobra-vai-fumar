A COBRA VAI FUMAR — SITE V3 COM PAINEL DE EDIÇÃO

O site foi preparado para você editar textos, imagens, meta, valor arrecadado, apoiadores e links SEM mexer no código.

COMO VAI FUNCIONAR DEPOIS DE PUBLICADO
1. Você acessa: https://SEU-DOMINIO.com/admin/
2. Faz login.
3. Entra em “Site > Conteúdo principal”.
4. Altera textos, escolhe/troca imagens e atualiza valores.
5. Clica em Publicar.
6. O site é atualizado automaticamente pelo Netlify.

PRIMEIRA CONFIGURAÇÃO (uma única vez)
1. Crie um repositório no GitHub e envie esta pasta.
2. No Netlify, use “Add new site > Import an existing project” e conecte o repositório.
3. No Netlify, habilite Identity. Recomenda-se cadastro somente por convite.
4. Em Identity, habilite Git Gateway.
5. Convide seu próprio e-mail como usuário do site.
6. Abra /admin/ e aceite o convite/login.

IMPORTANTE
- content/site.json contém todo o conteúdo editável.
- Imagens enviadas pelo painel vão para assets/uploads/.
- O site público lê content/site.json automaticamente.
- A meta está configurada em R$ 15.000.
- Não coloque senhas ou chaves secretas nos arquivos do site.
- Para vídeo grande, prefira hospedar em um serviço de vídeo e preencher a URL no painel; arquivos de vídeo dentro de um repositório Git podem ficar pesados.

ARQUIVOS PRINCIPAIS
index.html       Site público
styles.css       Visual e responsividade
script.js        Efeitos + leitura do conteúdo
content/site.json Todo o conteúdo editável
admin/           Painel de edição (Decap CMS)
