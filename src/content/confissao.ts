/**
 * O exame de consciência para a confissão.
 *
 * DE ONDE VEIO
 * A estrutura reúne o que há de melhor em cinco guias católicos
 * consultados em dezembro de 2026 (Biblioteca Católica, Arautos, Opus Dei,
 * Pius e Olhar Misericordioso): os dez mandamentos, os preceitos da Igreja,
 * os pecados capitais, as obras de misericórdia e os deveres de cada estado
 * de vida. O texto de cada item foi escrito aqui, em palavras próprias —
 * nenhum guia é reproduzido. O passo a passo do rito, que nenhum dos cinco
 * trazia, foi acrescentado.
 *
 * COMO OS ITENS SÃO ESCRITOS
 * Em primeira pessoa e no passado, como uma acusação: "Faltei à Missa…".
 * Assim a mesma frase serve para marcar na tela e para ler no confessionário,
 * sem que a pessoa precise reescrever nada.
 *
 * O QUE NÃO SE FAZ COM ISTO
 * O que a pessoa marca nunca sai do aparelho dela. Não há gravação no banco,
 * nem no navegador: fechou a página, sumiu. Ver components/confissao.
 */

export type ItemDoExame = {
  id: string;
  texto: string;
};

export type SecaoDoExame = {
  id: string;
  titulo: string;
  /** Uma linha que lembra o que o mandamento ou a seção pede. */
  resumo: string;
  itens: readonly ItemDoExame[];
  /** Seções que só dizem respeito a alguns: aparecem recolhidas. */
  opcional?: boolean;
};

/** Para não escrever `id` à mão em cada item: deriva da seção e da ordem. */
function secao(
  id: string,
  titulo: string,
  resumo: string,
  textos: readonly string[],
  opcional = false,
): SecaoDoExame {
  return {
    id,
    titulo,
    resumo,
    opcional,
    itens: textos.map((texto, i) => ({ id: `${id}-${i + 1}`, texto })),
  };
}

export const ORACAO_ANTES_DO_EXAME =
  "Vinde, Espírito Santo, iluminai a minha consciência para que eu veja os meus pecados como Deus os vê. Dai-me verdadeira dor de os ter cometido, o firme propósito de não voltar a eles e a coragem de confessá-los com sinceridade. Virgem Maria, Refúgio dos pecadores, acompanhai-me e intercedei por mim. Amém.";

/** O ato de contrição tradicional, como se reza no Brasil. */
export const ATO_DE_CONTRICAO =
  "Meu Deus, porque sois infinitamente bom e Vos amo de todo o meu coração, pesa-me de Vos ter ofendido; e, com o auxílio da Vossa divina graça, proponho firmemente emendar-me e nunca mais Vos tornar a ofender. Peço e espero o perdão das minhas culpas pela Vossa infinita misericórdia. Amém.";

export const ANTES_DE_COMECAR: readonly string[] = [
  "Reserve um tempo de silêncio, longe do celular. Comece pedindo luz ao Espírito Santo, com a oração abaixo ou com as suas palavras.",
  "Percorra as seções sem pressa e marque o que reconhecer em si desde a última confissão bem feita. Não é preciso ler como quem preenche um formulário: o exame é uma conversa honesta com Deus, não uma contabilidade.",
  "Pecado mortal é aquele que reúne três condições: matéria grave, pleno conhecimento e consentimento deliberado (Catecismo, § 1857). Esses devem ser todos confessados, com a espécie e, quanto possível, o número de vezes. Os veniais não são obrigatórios, mas a Igreja recomenda vivamente confessá-los também.",
  "Ao lado de cada item marcado há um espaço para anotar quantas vezes, ou uma circunstância que mude a gravidade. Anote só o necessário.",
];

export const COMO_SE_CONFESSAR: readonly { passo: string; detalhe: string }[] = [
  {
    passo: "Faça o sinal da cruz",
    detalhe:
      "Ajoelhado ou sentado diante do sacerdote, diga: \"Em nome do Pai, e do Filho, e do Espírito Santo. Amém.\"",
  },
  {
    passo: "Diga há quanto tempo se confessou",
    detalhe:
      "Por exemplo: \"Padre, a minha última confissão foi há três meses.\" Se quiser, diga também o seu estado de vida (casado, solteiro, religioso), o que ajuda o confessor a aconselhar.",
  },
  {
    passo: "Acuse os seus pecados",
    detalhe:
      "Com simplicidade e sem rodeios, começando pelos mais graves, com o número de vezes quando souber. Pode ler a sua lista. Termine dizendo: \"Destes e de todos os pecados da minha vida, peço perdão a Deus.\"",
  },
  {
    passo: "Ouça o conselho e a penitência",
    detalhe:
      "O sacerdote pode dar uma orientação e indicará uma penitência. Se não entender, pergunte.",
  },
  {
    passo: "Reze o ato de contrição",
    detalhe: "Quando o sacerdote pedir, reze o ato de contrição abaixo.",
  },
  {
    passo: "Receba a absolvição",
    detalhe:
      "Faça o sinal da cruz enquanto o sacerdote dá a absolvição e responda \"Amém\". Agradeça e cumpra a penitência o quanto antes.",
  },
];

export const DEPOIS_DA_CONFISSAO =
  "Destrua esta lista depois de se confessar. O que foi perdoado não precisa ser guardado — nem no papel, nem na memória como peso.";

export const EXAME: readonly SecaoDoExame[] = [
  secao(
    "1-mandamento",
    "1º Mandamento",
    "Amar a Deus sobre todas as coisas.",
    [
      "Deixei de rezar por dias seguidos, ou rezei só por obrigação, sem atenção.",
      "Duvidei voluntariamente de alguma verdade da fé, ou a neguei.",
      "Tive vergonha de me mostrar católico, ou deixei que zombassem da fé sem nada dizer.",
      "Recorri a horóscopo, cartomante, simpatias, amuletos, espiritismo ou práticas de ocultismo.",
      "Pus alguma coisa ou pessoa — dinheiro, trabalho, prazer, aparência, redes sociais — acima de Deus.",
      "Comunguei em pecado mortal, ou sem o jejum de uma hora antes da Comunhão.",
      "Calei de propósito um pecado grave numa confissão anterior.",
      "Desesperei da misericórdia de Deus, ou pequei contando com o perdão como coisa certa.",
      "Tratei com desrespeito coisas, lugares ou pessoas consagradas a Deus.",
    ],
  ),
  secao(
    "2-mandamento",
    "2º Mandamento",
    "Não tomar o santo nome de Deus em vão.",
    [
      "Usei o nome de Deus, de Nossa Senhora ou dos santos com raiva, em brincadeira ou sem respeito.",
      "Blasfemei, ou disse palavras de revolta contra Deus.",
      "Jurei em falso, ou jurei sem necessidade.",
      "Deixei de cumprir uma promessa ou um voto feito a Deus.",
      "Ri de piadas ou músicas que zombam da fé, ou as espalhei.",
    ],
  ),
  secao(
    "3-mandamento",
    "3º Mandamento",
    "Guardar domingos e festas de guarda.",
    [
      "Faltei à Missa no domingo ou em dia santo de guarda sem motivo grave.",
      "Cheguei atrasado à Missa por descuido, ou saí antes do fim sem motivo.",
      "Estive na Missa distraído de propósito, no celular ou conversando.",
      "Trabalhei, fiz compras ou fiz outros trabalhar no domingo sem necessidade.",
      "Fiz do domingo um dia sem Deus, sem descanso nem tempo para a família.",
    ],
  ),
  secao(
    "4-mandamento",
    "4º Mandamento",
    "Honrar pai e mãe.",
    [
      "Desobedeci aos meus pais em coisas justas, ou os tratei com grosseria ou desprezo.",
      "Fui ingrato com os meus pais, ou os abandonei na velhice, na doença ou na necessidade.",
      "Deixei de rezar pelos meus pais, vivos ou falecidos.",
      "Faltei com o respeito a superiores, professores ou autoridades legítimas.",
      "Dei mau exemplo aos mais novos da família.",
    ],
  ),
  secao(
    "5-mandamento",
    "5º Mandamento",
    "Não matar.",
    [
      "Guardei ódio, rancor ou desejo de vingança, ou me recusei a perdoar.",
      "Agredi, humilhei ou feri alguém com palavras ou ações.",
      "Desejei a morte ou o mal de alguém.",
      "Pratiquei, aconselhei, facilitei ou financiei um aborto.",
      "Apoiei ou pratiquei a eutanásia, ou pensei seriamente em tirar a minha vida sem buscar ajuda.",
      "Pus a minha vida ou a dos outros em risco, como dirigir alcoolizado ou com imprudência.",
      "Usei drogas, ou me embriaguei.",
      "Comi ou bebi com excesso, prejudicando a saúde.",
      "Levei alguém a pecar pelo meu mau exemplo ou incentivo (escândalo).",
    ],
  ),
  secao(
    "6-9-mandamentos",
    "6º e 9º Mandamentos",
    "Não pecar contra a castidade; não desejar a mulher (ou o marido) do próximo.",
    [
      "Consenti em pensamentos ou desejos impuros.",
      "Vi pornografia, ou conteúdos que provocam a impureza.",
      "Pratiquei a masturbação.",
      "Tive relações sexuais fora do matrimônio, ou atos impuros com outra pessoa.",
      "Vivi em união sem o sacramento do matrimônio.",
      "Fui infiel no casamento, em atos, em conversas ou em afetos.",
      "Usei métodos contraceptivos, ou me esterilizei de propósito.",
      "Vesti-me ou portei-me de modo a provocar a impureza dos outros.",
      "Conversei, contei piadas ou mandei mensagens de conteúdo impuro.",
    ],
  ),
  secao(
    "7-10-mandamentos",
    "7º e 10º Mandamentos",
    "Não furtar; não cobiçar as coisas alheias.",
    [
      "Furtei ou fiquei com o que não era meu, mesmo coisa pequena.",
      "Deixei de pagar dívidas, ou de devolver o que me emprestaram.",
      "Enganei nos negócios, cobrei preço injusto ou fiz fraude.",
      "Deixei de pagar o salário justo, ou não cumpri o meu trabalho como devia.",
      "Ofereci ou aceitei suborno, ou sonegei impostos devidos.",
      "Danifiquei bens alheios ou públicos e não reparei o dano.",
      "Gastei com luxo e vaidade o que fazia falta à minha família ou aos pobres.",
      "Fui avarento, sem ajudar os necessitados nem contribuir com a Igreja.",
      "Invejei os bens ou o sucesso dos outros, ou me alegrei com o mal alheio.",
    ],
  ),
  secao(
    "8-mandamento",
    "8º Mandamento",
    "Não levantar falso testemunho.",
    [
      "Menti, mesmo em coisas pequenas.",
      "Falei mal dos outros, revelando defeitos ocultos sem necessidade.",
      "Caluniei alguém, atribuindo-lhe o que não fez.",
      "Fiz juízo temerário: pensei mal de alguém sem motivo suficiente.",
      "Revelei segredos que me confiaram, ou segredos profissionais.",
      "Zombei de alguém ou o expus ao ridículo, inclusive na internet.",
      "Fingi ser o que não sou, por vaidade ou interesse.",
    ],
  ),
  secao(
    "preceitos",
    "Mandamentos da Igreja",
    "O mínimo que a Igreja pede para viver como cristão.",
    [
      "Deixei de me confessar ao menos uma vez por ano.",
      "Deixei de comungar no tempo da Páscoa.",
      "Não guardei o jejum e a abstinência na Quarta-feira de Cinzas e na Sexta-feira Santa, ou a penitência das sextas-feiras.",
      "Deixei de ajudar a Igreja nas suas necessidades, segundo as minhas posses.",
    ],
  ),
  secao(
    "capitais",
    "Pecados capitais",
    "As raízes de onde nascem os outros pecados.",
    [
      "Soberba: julguei-me melhor que os outros, não aceitei correção, busquei elogios.",
      "Avareza: apeguei-me ao dinheiro e aos bens, com medo de partilhar.",
      "Luxúria: deixei-me dominar pela busca do prazer sexual desordenado.",
      "Ira: perdi a paciência, gritei, explodi, alimentei raiva.",
      "Gula: comi ou bebi por desordem, sem medida.",
      "Inveja: entristeci-me com o bem dos outros.",
      "Preguiça: fugi dos meus deveres, e sobretudo dos deveres com Deus.",
    ],
  ),
  secao(
    "misericordia",
    "Obras de misericórdia",
    "O bem que deixei de fazer também pede perdão.",
    [
      "Neguei ajuda a quem tinha fome, sede ou não tinha o que vestir, podendo ajudar.",
      "Deixei de visitar doentes, presos ou pessoas sozinhas que dependiam de mim.",
      "Deixei de aconselhar, ensinar ou corrigir com caridade quem precisava.",
      "Fui impaciente com os defeitos dos outros, ou não perdoei as ofensas.",
      "Deixei de consolar quem estava triste.",
      "Deixei de rezar pelos vivos e pelos falecidos.",
    ],
  ),
  secao(
    "casados",
    "Para quem é casado",
    "O cônjuge é o primeiro próximo.",
    [
      "Não pus o meu cônjuge em primeiro lugar entre as pessoas, depois de Deus.",
      "Fui frio, áspero ou egoísta com o meu cônjuge, ou o humilhei.",
      "Neguei sem motivo justo o afeto ou a vida íntima ao meu cônjuge.",
      "Fechei-me à vida, sem motivo grave, ao planejar os filhos.",
      "Escondi gastos ou decisões que deviam ser tomadas a dois.",
    ],
    true,
  ),
  secao(
    "pais",
    "Para pai e mãe",
    "Os filhos são confiados por Deus.",
    [
      "Descuidei da formação religiosa dos meus filhos: oração, catequese, sacramentos, Missa.",
      "Deixei de corrigir os meus filhos, ou os corrigi com ira e sem caridade.",
      "Não dei tempo nem atenção aos meus filhos.",
      "Não acompanhei o que os meus filhos veem na internet e na televisão.",
      "Dei mau exemplo aos meus filhos em palavras e atitudes.",
    ],
    true,
  ),
  secao(
    "trabalho",
    "No trabalho",
    "O trabalho também se oferece a Deus.",
    [
      "Fui desonesto no trabalho, ou o fiz mal e com desleixo.",
      "Perdi tempo no horário de trabalho, ou usei bens da empresa para fins pessoais.",
      "Participei de fofocas e intrigas contra colegas.",
      "Tratei mal subordinados, colegas ou clientes.",
      "Escondi a minha fé por medo ou respeito humano.",
    ],
    true,
  ),
  secao(
    "estudantes",
    "Para estudantes e jovens",
    "Também o estudo é dever diante de Deus.",
    [
      "Fui negligente nos estudos, ou colei em provas e trabalhos.",
      "Desperdicei horas no celular, em jogos ou redes sociais, descuidando de deveres.",
      "Deixei-me levar pelo grupo a fazer o que sabia ser errado.",
      "Fiz ou participei de bullying, dentro ou fora da internet.",
    ],
    true,
  ),
];

/** Quantos itens há no exame inteiro. */
export const TOTAL_DE_ITENS = EXAME.reduce((n, s) => n + s.itens.length, 0);
