# News da Conta Leve: manual de edição

Página: https://contalevewt.vercel.app (pasta `bio/`, gerada a partir de `bio-src/`).
Este manual guarda as regras que Tai e Wesley definiram. Quem atualiza o News, pessoa ou agente, segue este arquivo. Para mudar uma regra, edite aqui.

## Propósito
O News não é vitrine de venda. É o espaço onde a Tai mostra o que gosta de fazer: explicar finanças, investimentos e economia da casa em linguagem simples, e ganhar autoridade com isso. A venda (simulador e caminhos) fica no fim da página.

## Onde fica cada coisa
- Conteúdo do News: `bio-src/giro.json` (só este arquivo muda numa atualização comum).
- Layout: `bio-src/src.html`. Fotos e imagens: `bio-src/img/`.
- Montar a página: `python3 tools/build_bio.py` (gera `bio/`). Para uma cópia única com fotos embutidas: `python3 tools/build_bio.py --single saida.html`.
- Publicar: commit e push em `main`, depois um deploy de produção no Vercel, projeto `contaleve`, time `team_lIRhPTrDXigAo3axXfs9zjLJ`, com `gitSource` do repositório `tailinesribeiro-ai/contaleve-midia`, `ref: main` e o `sha` do commit. O domínio `contalevewt.vercel.app` acompanha a produção sozinho.
- Conferir depois do deploy: a página abre, o número de conexões bate com o JSON e não há erro no console.

## Aprovação (regra que não muda)
Nada vai ao ar sem o ok da Tai. Fluxo: pesquisar, montar o rascunho do `giro.json`, mandar para a Tai um resumo legível (manchetes, conexões, pergunta do leitor, respostas, fontes) e só depois do "pode publicar" fazer commit, push e deploy. Se ela pedir ajuste, ajustar e mostrar de novo.

## Critério para uma notícia entrar
Só entra se passar nas três perguntas:
1. Mexe no bolso de quem mora aqui (casa ou empresa)? Notícia nacional com efeito local conta.
2. Dá para explicar em linguagem simples em menos de um minuto?
3. Leva a uma ação clara, com data? (Não precisa ser nesta semana.)
Se não passar nas três, fica de fora, por mais importante que pareça no jornal.

## Pautas
Economia da casa e dicas domésticas; conta de luz e energia; juros e crédito; Pix, meios de pagamento e golpes; impostos e datas do bolso (IPVA, IR, 13º, salário mínimo); investimentos básicos (reserva de emergência, renda fixa, poupança, Tesouro, CDB).
Fontes da pauta: notícias com fonte oficial (Aneel, Banco Central, IBGE, Sefaz-BA, Governo, Receita), o que aparece no Instagram e o que o público pergunta nos comentários e no WhatsApp (conta alta, condomínio, medo de parcelar).

## Fontes e coerência
- Todo número tem fonte, com link no card. Prefira a fonte oficial; se usar um jornal, escreva "Fonte: órgão, via jornal".
- Previsão aparece como previsão, com quem prevê. Nunca afirme o que a fonte não diz.
- Confira a coerência entre as conexões. Exemplos de deslizes já corrigidos: a bandeira verde não é "só deste mês" (há projeção de verde até out/2027) e não garante conta menor, porque só tira o adicional; o mercado não espera juros baixos cedo (cortes só ao longo de 2027, aos poucos).
- Ao trocar de semana, revise datas ("sexta", "em janeiro") para continuarem verdadeiras.

## Estrutura de uma conexão (`giro.json`)
Cada item de `conexoes` tem:
- `id`: link próprio, sem acento (ex.: `pix-golpes`). A página abre a conexão em `/#id`.
- `rotulo`: "Tema A × Tema B".
- `quem`: `tailine` (finanças, investimentos, consumo) ou `wesley` (energia, conta de luz, técnica).
- `pergunta`: pergunta do leitor, em primeira pessoa, curta e falada. Ex.: "Tai, o 13º caiu. O que eu faço primeiro?", "Wesley, como eu interpreto isso na minha conta de luz?".
- `a` e `b`: as duas notícias: `tag`, `big` (número ou palavra de destaque), `sub`, `h` (título), `p` (2 frases no máximo, com `<b>` no essencial), `fonte`, `link`. Opcional `reel` com link de Reel.
- `cruza`: "O que se cruza": como as duas notícias se encontram, em 2 ou 3 frases.
- `dia`: "No seu dia a dia": o que a pessoa faz na prática.
- `extras` (opcional): perguntas extras que o leitor toca para revelar, em sequência. Cada uma tem `tipo` (`oportunidade` ou `perigo`), `pergunta` ("E tem alguma oportunidade nisso?", "Tem algum perigo escondido aqui?"), `texto` e `nota` (fonte ou aviso). Use só quando houver algo real e com fonte.
- `enviar`: mensagem do botão "Enviar", como se a pessoa que compartilha tivesse digitado para um amigo: curta, com a informação principal e um gancho de curiosidade. Sem link (a página põe o link). Ex.: "O 13º cai até sexta! Antes de gastar, vê isso: separando agora, dá pra pagar o IPVA com 15% de desconto."
- `cta: true` (opcional): mostra "Quer que eu simule a sua conta?". Só em conexões sobre conta de luz e energia.

Topo do arquivo: `semana` (domingo a sábado, ex.: "13 a 19 de dezembro"), `economia` (teto do simulador, hoje 0.15) e `fita` (6 a 9 manchetes curtas, com o número em `<b>`).

## Tom
Simples, acolhedor e direto, sem jargão. Frases curtas. Primeira pessoa do plural ("a gente"). Sem ponto de exclamação em excesso. Nada de promessa de ganho.

## Investimentos
Conteúdo educativo. Não citar bancos ou marcas (Tai trabalha no Nubank e tem CPA): diga "caixinhas dos bancos digitais", "renda fixa", "Tesouro". Sempre com a nota "Conteúdo educativo, não é recomendação de investimento".

## Produtos (para não errar)
- Conexão Green: até 15% de economia na conta de luz, sem investimento, sem instalar nada, para casa e empresa (baixa tensão). A pessoa continua recebendo a conta normalmente.
- Conexão Livre: mercado livre de energia, para empresas de média e alta tensão.
- Placas solares: estudo do consumo; há opção sem investimento inicial; considerar o Fio B.
- Eletroposto: é um investimento para o negócio; viabilidade avaliada caso a caso.
- WhatsApp: (75) 99839-8933.

## Quantidade e ritmo
Edição da semana de domingo a sábado. Entre 4 e 7 conexões. Ao longo da semana, dá para trocar ou acrescentar 1 ou 2 conexões novas e tirar as vencidas. Sempre atualize a `fita` junto.

## Curadoria da muse.ai (Guilt)
A Tai e o Guilt mantêm uma curadoria em https://muse.ai/library/artifacts/dash-tai-e-guilt (aba "Notícias do dia"). Notícias marcadas "Pronta para a página" são candidatas; "Publicada" já estão no ar. Notícias de férias ficam com o Guilt e não entram no News. Antes de subir qualquer item, confira a fonte: quando a curadoria cita um número ou uma lei que não dá para confirmar, escreva só o que dá para provar e avise a Tai.

## Guia secreto (isca de contato)
O bloco "O guia secreto das comidinhas naturais" fica entre o News e o "Prazer, somos". O botão abre o WhatsApp com "Quero o Guia Secreto". Ao trocar de isca, mude o título, os três itens e a mensagem do botão.

## Ordem e destaques
- Cada conexão tem o campo `data` (AAAA-MM-DD, o dia em que entrou na página). A página mostra da mais nova para a mais antiga, e as da data mais recente ganham o selo "Nova". Conexão nova entra com a data do dia e aparece no topo; as antigas descem sozinhas.
- `destaques.noticia` é o `id` da conexão que aparece no card "Mais comentada" no topo. Troque pela que estiver dando mais views ou comentários.
- `destaques.guia` guarda o título, a frase curta e a mensagem do WhatsApp do guia. Quando o guia ganhar nome, troque aqui: o card do topo e o bloco grande mudam juntos.
- Os atalhos (WhatsApp, guia, quiz, simulador, News) ficam numa barra vertical fixa do lado esquerdo, sempre visível no computador. No celular ficam embaixo à esquerda (WhatsApp, guia e um "+"), escondidos enquanto os Destaques estão na tela e enquanto a pessoa rola para baixo.

## Do nosso blog (posts do Instagram)
A seção "Do nosso blog" mostra os posts de explicação da Conta Leve, do mais novo para o mais antigo. Para cada post novo, acrescente em `posts` no giro.json: `data`, `formato` (Carrossel, Reel), `slides`, `link` do post, `capa` (o título da capa, com `<mark>` na parte destacada), `capa_sub`, `titulo` e `resumo` (duas frases). Antes de subir, confira se os números do post batem com as regras de produto deste manual.

## Lancheira Leve (guia de férias)
Página: https://contalevewt.vercel.app/lancheira/ (fonte em bio-src/lancheira/index.html; o build copia para bio/lancheira). Não aparece no Google (noindex). A pessoa pede pelo botão do WhatsApp na página da bio e recebe o link na conversa: é assim que o contato vira lead. As receitas (33, incluindo bebidas), trocas e atividades ficam em listas no script da página (R, TROCAS, ATS). Uma receita com "beb" em r aparece no slot "Para beber"; a sugestão automática não coloca bebida nos slots de comida.

## Número, ilustração e perguntas do leitor
- `num`: o número da conexão conta a história do News. A primeira publicada foi a 1; cada nova recebe o maior número + 1 e nunca muda. Na página, a mais nova aparece no topo com o maior número.
- `foto` em cada lado (a e b), porque cada notícia é compartilhada sozinha: uma foto real e natural (Unsplash, gratuita, sem marca e sem pessoa famosa), com `src` no formato images.unsplash.com/photo-ID?w=900&h=560&q=70&auto=format&fit=crop e `alt` descrevendo a cena. Aparece no alto do primeiro card. Fotos da Tai e do Wesley no dia a dia de Feira são ainda melhores quando existirem.
- Toda conexão nova precisa responder o que a pessoa comum perguntaria: vai mudar o preço? o que eu faço? quando começa? e se eu precisar cancelar? Use `extras` com `tipo` "duvida" (Na prática), "perigo" ou "oportunidade", começando pelas dúvidas.
- Se a curadoria trouxer uma ideia que a fonte não confirma, corrija na página e avise a Tai (ex.: o split payment não começa "pelo Pix" para quem compra; para o consumidor, a regra prevê todos os meios ao mesmo tempo).
- A cada atualização, troque `destaques.noticia` pela conexão mais quente da semana.

## O que ainda não está claro
Quando uma regra ainda não foi definida (prazo, quem recebe, quando começa), não preencha o vazio: diga isso. Use um extra com `tipo` "aberto" ("O que ainda não está claro") explicando o que a lei diz, o que falta regulamentar e qual o risco prático para a pessoa. Exemplos: a volta do imposto do split payment vai para a loja, e só "poderá" ser prevista em regulamento; o MED do Pix é tentativa, não garantia (depende da análise e de saldo na conta do golpista).
- Toda conversa aberta tem dois jeitos de sair: o "Fechar" em cima e o "Encerrar conversa e continuar lendo" no fim.

## Tom: um amigo que entende do assunto
Escreva como quem explica no café: frases curtas, palavras do dia a dia, no máximo três frases por bloco. Sempre com data concreta ("a partir de julho de 2027", "até terça, 29/12") e com o que fazer. Em temas de família e festa, use palavras que tocam (estar junto, mesa cheia, a noite especial). Antes de publicar, leia como quem não entende nada do assunto: se precisar ler duas vezes, reescreva.

## Rotina diária (tarefa agendada das 9h15, horário da Bahia)
1. Ler a curadoria da muse.ai (aba "Notícias do dia", itens "Pronta para a página") pelo Claude in Chrome. Se o Chrome não estiver disponível, fazer a curadoria pela busca na web com o critério das 3 perguntas, e avisar a Tai.
2. Olhar o Instagram @contaleve.wt e acrescentar em `posts` os posts e Reels novos de explicação (não o giro de notícias nem posts só de humor), com data, formato (Post ou Reel), capa curta com `<mark>` e resumo de duas frases. Depois, conferir cada número na fonte, montar as conexões novas em giro.json (num, data, foto, extras com dúvidas do leitor, "o que ainda não está claro"), atualizar a faixa e o destaque, e rodar o build.
3. Subir numa branch `news-AAAA-MM-DD` (nunca direto na main), atualizar a prévia (artefato e54d1f6c-4349-498c-9fe2-e328b8491855) e criar um deploy de prévia na Vercel.
3b. Vagas da semana: conferir vagas novas em Feira (Casa do Trabalhador/Settdec, empresas da cidade) e home office aberto para quem mora na Bahia, seguindo a seção "Vagas da semana". Tirar as vencidas.
4. Entregar até 9h30: o que entrou, o que ficou de fora e por quê, o link da prévia, e os roteiros de Reels da Tai e do Wesley (arquivo tools/roteiros/AAAA-MM-DD.md na mesma branch).
5. Só publicar quando a Tai responder com o ok: juntar a branch na main, deploy de produção, conferir contalevewt.vercel.app e atualizar o artefato "Links Conta Leve" (7a40cae0-5a58-41d8-9604-b6143c5d0eea).

## Roteiro de Reels (30 segundos, gravação da tela do celular com a pessoa no cantinho)
- Um roteiro para a Tai (notícias dela) e um para o Wesley (as de energia e as que forem dele). Se um deles não tiver notícia nova no dia, ele pode fazer o giro geral.
- Estrutura: [0–4s] abertura do giro com humor leve; [4–15s] parte 1, com duas notícias, cerca de 5 a 6 segundos de tela parada em cada card; [15–26s] parte 2, com mais duas; [26–30s] chamada para o link da bio. Em torno de 80 palavras faladas.
- Para cada bloco: o que mostrar na tela (qual card, onde parar a rolagem e por quantos segundos), a fala e o texto curto para pôr na tela.
- Legenda: gancho com pergunta, um emoji por notícia, chamada para o link da bio, fontes e, quando falar de investimento, "Conteúdo educativo, não é recomendação de investimento." Hashtags com #FeiradeSantana.
- Humor que não deboche de ninguém e nunca troque precisão por piada.

## Link compartilhado (preview no WhatsApp)
O botão "Enviar" e o "Mandar essa explicação" usam https://contalevewt.vercel.app/n/<id>/. O build gera essa página com a foto e o texto da própria notícia: título = primeira frase de `enviar`, descrição = o resto. Para escrever outro, use `og: {"t": "...", "d": "..."}` na conexão. Sem nomes da Tai e do Wesley no preview.

## Guia da Compra Perfeita
Fica num bloco azul logo depois do bloco da Lancheira Leve. O texto e o destino do botão estão em `guias.compra`. Hoje o botão abre o WhatsApp com "Quero o Guia da Compra Perfeita". Quando houver uma página própria do guia, coloque o endereço em `guias.compra.link` e o botão passa a abrir essa página.

## Compartilhar cada notícia
Cada card tem o botão "Compartilhar esta notícia". Ele monta uma imagem de story (1080x1920) com a foto, o número, o título e uma pergunta, e abre as opções do celular (story do Instagram, status do WhatsApp, TikTok, YouTube). Também tem WhatsApp, copiar link e baixar imagem. O link é /n/<id>-a/ ou /n/<id>-b/, com o preview daquela notícia sozinha. Campos opcionais em cada lado: `story_q` (a pergunta do story, curta, que puxe resposta ou enquete; padrão "Você já sabia disso?") e `enviar` (o texto que acompanha o link; padrão é o título).
- **Pergunta do story (`story_q`), regra da Tai (21/12/2026):** toda metade tem a sua. Ela precisa nascer da notícia do card e fazer sentido para quem vê o story sem ter lido nada. De preferência, duas opções reais, uma contra a outra, que a pessoa responda na hora ("Aí em casa o pisca-pisca apaga à meia-noite ou fica até janeiro?", "IPVA: à vista com 15% ou parcelado?"). Evite opções que quase não mudam nada ("a noite toda ou só até a ceia?") e perguntas genéricas ("Você já sabia disso?"). No máximo duas linhas na imagem (cerca de 60 caracteres).
- **Zona segura da imagem do story:** o Instagram cobre o topo (barra de progresso e nome do perfil, cerca de 250 px de 1920) e a base (campo de resposta e adesivo de link, cerca de 340 px). O WhatsApp e o TikTok cobrem áreas parecidas. Na imagem, todo texto (selo, número, título, pergunta e endereço) fica entre 260 e 1560 px. Acima e abaixo, só foto e fundo, e a base fica livre para a pessoa pôr o adesivo de link. Vale para qualquer conteúdo compartilhável novo: antes de criar, pense no que a rede vai tampar.

## Guias com cadastro (desde 19/12/2026)
- Três guias liberados depois do cadastro (nome, WhatsApp, e-mail e aceite): `lancheira` (/lancheira/), `vistoria` (/guias/vistoria-perfeita.pdf) e `compra` (/guias/do-sonho-a-chave.pdf). Configuração em `giro.json > guias` (nome, sub, formato, arquivo, foto).
- Qualquer botão com `data-guia="<chave>"` abre o formulário. Numa notícia, ponha `"guia": "<chave>"` na metade (a/b) para aparecer o botão azul "Quero o …".
- PDFs ficam em `bio-src/guias/` e o build copia para `bio/guias/`. Para trocar um PDF, substitua o arquivo com o mesmo nome.
- Cadastros: função `bio/api/lead.js` grava no Vercel Blob privado `contaleve-leads`. Lista para a Tai: `/api/leads?k=<LEADS_KEY>` (com botão de CSV). A chave está só na variável de ambiente LEADS_KEY do Vercel; nunca escrever no repositório.
- Quem já se cadastrou neste celular não preenche de novo: o pedido do novo guia é registrado com os dados salvos.
- No artefato do Claude o cadastro não chega ao servidor (o visualizador bloqueia), mas o guia abre mesmo assim. Os cadastros que contam vêm do link da bio no Vercel.

## Checklist de coerência (vale para toda atualização, inclusive as notícias antigas)
Antes de publicar, releia cada conversa da página como quem não sabe nada do assunto:
1. **A pergunta é respondida.** Os dois cards e o "dia a dia" respondem de verdade o que a pessoa perguntou.
2. **Cada card diz:** o que aconteceu, quem é afetado, quando começa a valer e se a pessoa precisa se preocupar (ou se nada muda por enquanto).
3. **O cruzamento faz sentido.** As duas notícias se ligam por um motivo real, explicado numa frase simples.
4. **O dia a dia é uma ação concreta**, com data quando houver.
5. **O tempo verbal bate com a data de hoje.** Prazo que já passou vira passado ("tinha que cair até sexta"), e o envio e a pergunta acompanham.
6. **Os números são os mesmos em toda a página** e do ano certo (cuidado com pesquisa do ano anterior). Índices diferentes têm nome: IPCA é a inflação oficial; INPC corrige salários.
7. **O status está atualizado:** proposta, aprovado no Congresso, sancionado, em vigor. Se mudou, atualize card, extras e nota.
8. **Linguagem de amigo:** frases curtas, uma ideia por frase, sem sigla sem explicação.

## Viralizou lá fora (formato novo, a partir de 19/12/2026)
Conteúdo que está bombando no nosso nicho em outros países, para a Tai e o Wesley reagirem.
- Só entra com o link do post original e uma reportagem confiável que confirme a história e a data. "Viral" sem fonte não entra; tradução e números são conferidos (moeda convertida para reais, com a data do câmbio).
- No card: selo "Viralizou lá fora", país e rede, o que estão discutindo, o que muda para quem está no Brasil e "o que ainda não está claro". Link "Ver o original" com o crédito do criador; usar o embed oficial quando a rede oferecer (YouTube, TikTok, Instagram).
- Não baixar, recortar nem dublar o vídeo de outra pessoa sem autorização escrita do criador. Para o vídeo de reação: usar os recursos da própria rede (Dueto/Costura no TikTok, Remix no Instagram) quando o original estiver lá, ou gravar contando o caso com a reportagem na tela.
- Roteiro de reação (30 a 45 s): 0–5 s gancho ("Na China, estão discutindo…"), 5–20 s o que o vídeo original diz, em palavras nossas, 20–35 s como seria aqui (em reais, com a nossa realidade), 35–45 s pergunta para o comentário. Legenda com o crédito do criador original e a fonte da reportagem.

## Agência Conta Leve (desde 19/12/2026)
- **Revisão independente antes da prévia:** depois de montar as conexões, rode a skill `revisor-conta-leve` num agente separado (que não escreveu o conteúdo) e corrija tudo o que ele apontar. Na mensagem para a Tai, diga o veredito do revisor.
- **Roteiros:** siga a skill `roteirista-reels-conta-leve`.
- **Pauta para o Guilt (Muse):** o build de produção gera `/pauta.json` com os posts das conexões do dia (título, gancho, legenda com fontes, link de compartilhamento e imagem) e o roteiro do dia. Como produção só é publicada depois do ok da Tai, o arquivo no ar é sempre conteúdo aprovado. O Guilt lê `https://contalevewt.vercel.app/pauta.json` e agenda pelo Muse.
- **Versão uau (teste):** é uma camada sobre a página oficial, ligada com `?uau=1` (o endereço `/uau/` redireciona). Arquivos em `bio-src/uau/uau.css` e `uau.js`. Usa o campo `perfis` de cada conexão para o "Pra você": negocio, casa, pix, luz, salario, dividas, guardar, familia, carro. Toda conexão nova precisa de `perfis`.

## Vagas da semana (desde 21/12/2026)
Muita gente pergunta para a Tai e o Wesley sobre emprego. O bloco "Vagas da semana" fica logo depois do Do nosso blog e lê `giro.json > vagas`.
- **O que entra:** vaga presencial em Feira de Santana e região, ou home office que aceite quem mora na Bahia. Vaga que exige morar em outra cidade (por exemplo, "residir na cidade da vaga") não entra, mesmo sendo home office depois do treinamento.
- **Fonte:** só com caminho oficial para se candidatar (Casa do Trabalhador/Settdec, SineBahia, site ou página de vagas da própria empresa, Gupy etc.) e com a data em que a vaga foi publicada. Agregador (Glassdoor, Indeed, InfoJobs) serve para achar a vaga, mas confira no site da empresa.
- **Cada vaga** (`itens`): `onde` (ex.: "Presencial · Feira de Santana", "Home office · Bahia"), `data`, `cargo`, `resumo` (o que é, requisitos, salário quando informado), `como` (onde e como se candidatar, com prazo), `aviso` (o que muda tudo: lista que muda todo dia, vaga em outra cidade, prazo curto), `fonte` e `link`.
- **Validade:** vaga envelhece rápido. Tire da página a vaga com mais de 7 dias ou com prazo vencido, e diga a data da lista.
- **Alerta fixo** (`alerta`): vaga de verdade não cobra taxa de inscrição, exame ou curso (Febraban). O botão do WhatsApp (`whatsapp`) abre a conversa pedindo para receber as vagas da semana.
