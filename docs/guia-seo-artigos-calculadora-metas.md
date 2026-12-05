# Guia de estruturação de artigos para SEO

## CalculadoraMetas.com.br

Este guia define um padrão para criar artigos educativos sobre metas
financeiras, planejamento e organização de gastos. O objetivo é
facilitar a leitura, ajudar mecanismos de busca a compreender o conteúdo
e conduzir o leitor, quando fizer sentido, até a calculadora.

> SEO não garante indexação nem posições específicas. O conteúdo deve
> responder bem à intenção de busca, ser útil, original e tecnicamente
> acessível.

------------------------------------------------------------------------

## 1. Estrutura recomendada de URL

Use URLs curtas, descritivas, estáveis e sem acentos:

-   `/blog/como-calcular-uma-meta-financeira`
-   `/blog/quanto-guardar-por-mes`
-   `/blog/como-planejar-uma-meta-de-gastos`

Boas práticas:

-   Use letras minúsculas e hífens entre palavras.
-   Evite datas, códigos e parâmetros desnecessários na URL.
-   Escolha o slug antes de publicar e evite alterá-lo depois.
-   Se precisar mudar uma URL publicada, configure redirecionamento
    permanente (301) da antiga para a nova.
-   Use uma URL canônica absoluta apontando para a versão preferida da
    própria página.

## 2. Estrutura editorial de cada artigo

Um artigo pode seguir este modelo. Adapte os títulos e seções à pergunta
que o conteúdo realmente responde; não inclua seções apenas para
preencher uma fórmula.

1.  **Título principal (H1):** descreve claramente o assunto e
    corresponde à intenção de busca.
2.  **Introdução:** apresenta a dúvida do leitor, explica o que será
    respondido e evita introduções genéricas.
3.  **Resposta direta:** quando apropriado, apresente cedo uma
    explicação ou cálculo resumido.
4.  **Desenvolvimento (H2):** organize o conteúdo em etapas ou
    perguntas.
5.  **Subseções (H3):** use apenas quando uma seção precisar de
    subdivisões.
6.  **Exemplos práticos:** inclua valores, prazos e cálculos
    verificáveis.
7.  **Ferramenta relacionada:** convide o leitor a usar a calculadora
    quando ela ajudar a aplicar o que aprendeu.
8.  **Perguntas frequentes:** responda dúvidas relevantes que ainda não
    foram cobertas.
9.  **Conclusão:** sintetize os próximos passos sem repetir todo o
    artigo.
10. **Referências:** indique fontes confiáveis para dados, regras ou
    afirmações que dependam de evidências externas.

### Hierarquia de títulos

-   Use um único H1 visível como título principal.
-   Use H2 para as seções principais.
-   Use H3 para subseções dentro de um H2.
-   Não escolha níveis de título apenas pelo tamanho visual; controle a
    aparência com CSS.
-   Escreva títulos informativos, que façam sentido fora do contexto.

Exemplo:

``` text
H1: Como calcular uma meta financeira

  H2: 1. Defina quanto você precisa juntar
  H2: 2. Escolha um prazo realista
  H2: 3. Calcule quanto guardar por mês
    H3: Exemplo: juntar R$ 6.000 em 12 meses
  H2: 4. Ajuste o plano ao seu orçamento
  H2: Use a calculadora de metas financeiras
  H2: Perguntas frequentes
```

## 3. Metadados de SEO

Cada artigo deve ter metadados próprios:

-   **`title`:** título específico da página, conciso e descritivo.
-   **`description`:** resumo único que explique o benefício de visitar
    a página.
-   **`canonical`:** URL absoluta preferida.
-   **`og:title` e `og:description`:** informações para compartilhamento
    social.
-   **`og:image`:** imagem de compartilhamento, preferencialmente com
    URL absoluta.
-   **`og:type`:** normalmente `article` para um artigo.
-   **`lang`:** defina o idioma do documento como `pt-BR`.

O título SEO pode ser igual ou muito próximo ao H1. Não force
palavras-chave repetidamente e não prometa no título algo que o texto
não entrega.

Exemplo de metadados no frontmatter:

``` yaml
---
title: "Como calcular uma meta financeira"
description: "Veja como definir o valor e o prazo de uma meta e calcular quanto guardar por mês."
slug: "como-calcular-uma-meta-financeira"
datePublished: "2026-12-03"
dateModified: "2026-12-03"
author: "Equipe Calculadora de Metas"
cover: "/images/blog/calcular-meta-financeira/capa.webp"
coverAlt: "Pessoa organizando um plano de economia em um caderno"
---
```

O frontmatter é apenas a fonte de dados do projeto. O template React
deve usar esses campos para gerar as tags HTML correspondentes no
`<head>`.

Não publique datas, autores ou credenciais fictícias. Atualize
`dateModified` somente quando houver uma alteração editorial
significativa.

## 4. Conteúdo útil e confiável

Como o tema envolve dinheiro, tenha cuidado extra com precisão e
transparência.

-   Explique premissas de fórmulas e cálculos.
-   Diferencie valores nominais de valores com rendimento, inflação ou
    juros.
-   Informe quando um exemplo não considera rendimentos, impostos, taxas
    ou inflação.
-   Confira cálculos antes de publicar.
-   Cite fontes primárias e confiáveis para dados e afirmações factuais.
-   Identifique autoria e apresente informações reais sobre quem revisou
    o conteúdo, quando aplicável.
-   Evite promessas de enriquecimento, resultados garantidos ou
    recomendações financeiras individualizadas.
-   Atualize conteúdos sazonais e dados que possam ficar desatualizados.

Não escreva apenas para repetir palavras-chave. O artigo deve resolver
uma dúvida real com explicações, exemplos e contexto próprios.

## 5. Imagens nos artigos

Armazene imagens em uma pasta organizada por artigo, por exemplo:

``` text
public/
  images/
    blog/
      calcular-meta-financeira/
        capa.webp
        exemplo-calculo.webp
```

No Markdown, use caminhos públicos:

``` md
![Exemplo de planejamento de uma meta financeira](/images/blog/calcular-meta-financeira/exemplo-calculo.webp)
```

Boas práticas:

-   Use imagens relevantes ao conteúdo, não imagens decorativas sem
    propósito.
-   Escreva `alt` descritivo para imagens informativas; use `alt=""`
    para imagens puramente decorativas.
-   Comprima imagens e prefira formatos modernos, como WebP ou AVIF,
    mantendo boa qualidade.
-   Defina `width` e `height` no HTML renderizado para reduzir mudanças
    de layout.
-   Use imagens responsivas quando houver diferentes tamanhos
    disponíveis.
-   A imagem principal pode aparecer no artigo e nos metadados Open
    Graph.
-   Não aplique carregamento lazy à imagem principal se ela estiver
    visível no início da página. Imagens abaixo da dobra podem usar
    `loading="lazy"`.

Exemplo de imagem com dimensões:

``` html
<img
  src="/images/blog/calcular-meta-financeira/exemplo-calculo.webp"
  alt="Exemplo de divisão de uma meta de R$ 6.000 em 12 meses"
  width="1200"
  height="800"
  loading="lazy"
  decoding="async"
/>
```

O exemplo usa HTML para ilustrar os atributos que o componente de imagem
React deve renderizar.

## 6. Links internos e navegação

Os artigos devem fazer parte da arquitetura do site, e não ficar
isolados.

Inclua links contextuais para:

-   A calculadora, quando ela ajudar a aplicar o conteúdo.
-   Outros artigos que aprofundem um assunto relacionado.
-   A página principal do blog.
-   Páginas institucionais relevantes, como sobre, contato e
    metodologia, se existirem.

Use textos de link descritivos. Prefira "calcule quanto guardar por mês"
a "clique aqui".

Crie uma página `/blog` que liste os artigos com título, resumo, data e
link rastreável. Inclua navegação clara entre site, blog e artigo.

## 7. Chamada para a calculadora

A chamada deve ajudar o leitor a dar o próximo passo, sem interromper a
leitura.

Exemplo:

> **Transforme seu objetivo em um plano**
>
> Você já definiu o valor e o prazo? Use a calculadora para estimar
> quanto precisa guardar por mês para alcançar sua meta.
>
> **Calcular minha meta financeira**

O link deve apontar para a URL real da calculadora. Evite chamadas
exageradas ou que prometam resultados.

## 8. Dados estruturados

Quando a página for um artigo, considere adicionar JSON-LD com o tipo
`BlogPosting` ou `Article`. Os dados devem corresponder ao conteúdo
visível e real da página.

Exemplo ilustrativo:

``` html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Como calcular uma meta financeira",
  "description": "Veja como definir o valor e o prazo de uma meta e calcular quanto guardar por mês.",
  "image": [
    "https://calculadorametas.com.br/images/blog/calcular-meta-financeira/capa.webp"
  ],
  "datePublished": "2026-12-03",
  "dateModified": "2026-12-03",
  "author": {
    "@type": "Organization",
    "name": "Calculadora de Metas"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Calculadora de Metas"
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://calculadorametas.com.br/blog/como-calcular-uma-meta-financeira"
  }
}
</script>
```

Substitua os valores de exemplo pelos dados verdadeiros. Não declare uma
pessoa como autora se o artigo não foi escrito ou revisado por ela.
Dados estruturados ajudam mecanismos de busca a interpretar a página,
mas não garantem rich results nem melhor posicionamento.

Não adicione marcação `FAQPage` esperando um resultado especial: o
Google limita a exibição de rich results de FAQ a sites governamentais e
de saúde reconhecidos. As perguntas e respostas ainda podem ser úteis ao
leitor em texto normal.

## 9. Requisitos técnicos para React + Vite

A renderização com `react-markdown` no navegador, por si só, não garante
que o HTML inicial contenha o artigo. Para tornar o conteúdo mais
robusto para rastreamento e compartilhamento, gere HTML durante o build
(SSG/pré-renderização) ou use SSR.

Para cada artigo publicado:

-   Gere uma URL HTML própria e estável.
-   Garanta que o HTML inicial contenha o título e o conteúdo principal.
-   Gere `<title>`, meta description e canonical específicos por URL.
-   Gere os metadados Open Graph e, quando aplicável, JSON-LD.
-   Use links HTML rastreáveis (`<a href="...">`) para navegação.
-   Configure uma página 404 real para slugs inexistentes.
-   Evite que todas as rotas retornem o mesmo título, descrição ou
    canonical.
-   Não bloqueie artigos, imagens ou recursos necessários ao Googlebot
    em `robots.txt`.
-   Não use `noindex` nos artigos que deseja indexar.
-   Se o conteúdo for igual em várias URLs, escolha uma versão canônica
    e consolide as duplicatas.

**Atenção:** uma rota dinâmica como `/blog/:slug` no React Router não
cria automaticamente um arquivo HTML por artigo. O processo de build
precisa conhecer os slugs e gerar as páginas correspondentes.

## 10. Sitemap e indexação

Mantenha um sitemap XML com as URLs canônicas que deseja que mecanismos
de busca descubram:

``` xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://calculadorametas.com.br/blog/como-calcular-uma-meta-financeira</loc>
  </url>
</urlset>
```

Inclua também as demais páginas públicas importantes. Atualize o sitemap
quando publicar ou remover artigos e envie-o pelo Google Search Console.

Depois da publicação:

1.  Abra o Google Search Console e verifique a propriedade do domínio.
2.  Envie o sitemap.
3.  Inspecione a URL do artigo.
4.  Verifique se o Google consegue acessar e renderizar o conteúdo.
5.  Solicite indexação, se apropriado.
6.  Acompanhe impressões, cliques, consultas e páginas indexadas.

Enviar sitemap ou solicitar indexação não garante que a página será
indexada.

## 11. Checklist antes de publicar

### Conteúdo

-   [ ] O artigo responde a uma intenção de busca específica.
-   [ ] O conteúdo é original, útil e suficientemente completo.
-   [ ] Fórmulas, exemplos e valores foram conferidos.
-   [ ] Afirmações relevantes têm fontes confiáveis.
-   [ ] Não há promessas financeiras garantidas.
-   [ ] A autoria e a revisão estão corretas.

### SEO on-page

-   [ ] Há apenas um H1 principal.
-   [ ] Os H2 e H3 seguem uma hierarquia lógica.
-   [ ] O title é único e descritivo.
-   [ ] A meta description é única e representa o conteúdo.
-   [ ] O slug é curto, legível e estável.
-   [ ] O canonical aponta para a URL correta.
-   [ ] As imagens têm `alt` apropriado.
-   [ ] Existem links internos úteis.
-   [ ] A chamada para a calculadora é contextual.

### Técnico

-   [ ] O HTML inicial contém o conteúdo principal.
-   [ ] A página tem status HTTP adequado (200 para artigo existente).
-   [ ] A página inexistente retorna 404.
-   [ ] Não há `noindex` acidental.
-   [ ] O JSON-LD corresponde ao conteúdo visível.
-   [ ] A página funciona em dispositivos móveis.
-   [ ] Imagens estão otimizadas e têm dimensões definidas.
-   [ ] O sitemap inclui a URL canônica.
-   [ ] A página foi testada no Search Console.

------------------------------------------------------------------------

## 12. Exemplo de pauta inicial

Para começar, publique poucos artigos bem trabalhados e relacionados
entre si:

1.  **Como calcular uma meta financeira** --- conteúdo principal, com
    fórmula e exemplo.
2.  **Quanto preciso guardar por mês para alcançar minha meta?** ---
    responde a uma dúvida prática.
3.  **Como planejar uma meta de gastos** --- ajuda a organizar despesas
    e limites.
4.  **Como economizar dinheiro para realizar um objetivo** --- aborda
    estratégias realistas.
5.  **Como definir metas financeiras para o próximo ano** --- conteúdo
    sazonal que pode ser atualizado anualmente.

Cada artigo deve ter um foco próprio. Evite criar várias páginas quase
iguais apenas trocando a palavra-chave.

------------------------------------------------------------------------

## Referências oficiais

-   Google Search Central --- SEO Starter Guide:
    https://developers.google.com/search/docs/fundamentals/seo-starter-guide
-   Google Search Central --- JavaScript SEO basics:
    https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
-   Google Search Central --- Build and submit a sitemap:
    https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
-   Google Search Central --- Article structured data:
    https://developers.google.com/search/docs/appearance/structured-data/article
-   Google Search Central --- Creating helpful, reliable, people-first
    content:
    https://developers.google.com/search/docs/fundamentals/creating-helpful-content

**Princípio central:** estruture cada artigo para resolver uma dúvida
real com clareza. A organização técnica ajuda o Google a descobrir e
compreender a página, mas conteúdo útil, confiável e bem conectado ao
restante do site é a base da estratégia.
