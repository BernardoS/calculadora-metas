import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const outputDirectory = path.resolve("dist");
const vite = await createServer({
    configFile: "vite.config.ts",
    server: { middlewareMode: true },
    appType: "custom",
    resolve: {
        alias: [
            { find: "react-router-dom", replacement: path.resolve("node_modules/react-router-dom/dist/index.mjs") },
            { find: /^react-router$/, replacement: path.resolve("node_modules/react-router/dist/development/index.mjs") },
        ],
    },
    ssr: { noExternal: ["styled-components"] },
});

try {
    const [{ default: Blog }, { default: BlogArticle }, { blogPosts, CANONICAL_ORIGIN, getBlogPostCanonicalUrl, getBlogPostPath }] = await Promise.all([
        vite.ssrLoadModule("/src/pages/Blog/index.tsx"),
        vite.ssrLoadModule("/src/pages/BlogArticle/index.tsx"),
        vite.ssrLoadModule("/src/data/blogPosts.ts"),
    ]);
    const { StaticRouter } = await vite.ssrLoadModule("react-router");
    const { ServerStyleSheet, StyleSheetManager } = await vite.ssrLoadModule("styled-components");
    const rootHtml = await readFile(path.join(outputDirectory, "index.html"), "utf8");
    const assetsDirectory = path.join(outputDirectory, "assets");
    const builtAssets = await readdir(assetsDirectory);
    const appHtml = async ({ page, location, title, description, canonicalUrl, type = "website", image, structuredData }) => {
        const styleSheet = new ServerStyleSheet();
        try {
            const renderedPage = renderToString(
                createElement(
                    StyleSheetManager,
                    { sheet: styleSheet.instance },
                    createElement(StaticRouter, { location }, page),
                ),
            );

            let head = rootHtml.match(/<head>([\s\S]*?)<\/head>/i)?.[1];
            if (!head) throw new Error("Não foi possível localizar o <head> no HTML gerado pelo Vite.");

            head = head.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
                .replace(/<meta\s+name="description"[^>]*>/gi, "")
                .replace(/<link\s+rel="canonical"[^>]*>/gi, "")
                .replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, "");
            head += `\n  ${styleSheet.getStyleTags()}`;
            head += `\n  <meta name="description" content="${description}">`;
            head += `\n  <link rel="canonical" href="${canonicalUrl}">`;
            head += `\n  <meta property="og:title" content="${title}">`;
            head += `\n  <meta property="og:description" content="${description}">`;
            head += `\n  <meta property="og:type" content="${type}">`;
            head += `\n  <meta property="og:url" content="${canonicalUrl}">`;
            if (image) {
                head += `\n  <meta property="og:image" content="${CANONICAL_ORIGIN}${image}">`;
            }
            if (structuredData) head += `\n  <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`;

            const renderHtml = (source) => {
                let html = source
                    .replaceAll(
                        "/src/assets/images/header-logo.png",
                        `/assets/${builtAssets.find((asset) => asset.startsWith("header-logo-"))}`,
                    )
                    .replaceAll(
                        "/src/assets/images/header-mobile-logo.png",
                        `/assets/${builtAssets.find((asset) => asset.startsWith("header-mobile-logo-"))}`,
                    );

                for (const post of blogPosts) {
                    if (!post.coverImage) continue;
                    const baseName = path.basename(post.coverImage).replace(/\.[^.]+$/, "");
                    const emittedAsset = builtAssets.find((asset) => asset.startsWith(`${baseName}-`));
                    if (!emittedAsset) throw new Error(`Não foi possível localizar o banner compilado do post "${post.slug}".`);
                    html = html.replaceAll(post.coverImage, `/assets/${emittedAsset}`);
                }

                return html;
            };

            const renderedWithBuiltAssets = renderHtml(renderedPage);
            return rootHtml
                .replace(/<head>[\s\S]*?<\/head>/i, `<head>${head}\n</head>`)
                .replace('<div id="root"></div>', `<div id="root">${renderedWithBuiltAssets}</div>`);
        } finally {
            styleSheet.seal();
        }
    };

    const blogHtml = await appHtml({
        page: createElement(Blog),
        location: "/blog",
        title: "Blog | Calculadora de Metas",
        description: "Leia artigos sobre metas financeiras, planejamento e organização de gastos.",
        canonicalUrl: `${CANONICAL_ORIGIN}/blog`,
    });
    const blogOutputPath = path.join(outputDirectory, "blog", "index.html");
    await mkdir(path.dirname(blogOutputPath), { recursive: true });
    await writeFile(blogOutputPath, blogHtml, "utf8");
    console.log(`Pré-renderizada: ${blogOutputPath}`);

    for (const post of blogPosts) {
        const postPath = getBlogPostPath(post);
        const postHtml = await appHtml({
            page: createElement(BlogArticle, { post }),
            location: postPath,
            title: post.title,
            description: post.description,
            canonicalUrl: getBlogPostCanonicalUrl(post),
            type: "article",
            image: post.coverImage ? `/assets/${builtAssets.find((asset) => asset.startsWith(`${path.basename(post.coverImage).replace(/\.[^.]+$/, "")}-`))}` : undefined,
            structuredData: {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: post.title,
                description: post.description,
                mainEntityOfPage: getBlogPostCanonicalUrl(post),
                image: post.coverImage ? `${CANONICAL_ORIGIN}/assets/${builtAssets.find((asset) => asset.startsWith(`${path.basename(post.coverImage).replace(/\.[^.]+$/, "")}-`))}` : undefined,
                author: { "@type": "Organization", name: "Calculadora de Metas" },
                publisher: { "@type": "Organization", name: "Calculadora de Metas" },
            },
        });
        const postOutputPath = path.join(outputDirectory, postPath.slice(1), "index.html");
        await mkdir(path.dirname(postOutputPath), { recursive: true });
        await writeFile(postOutputPath, postHtml, "utf8");
        console.log(`Pré-renderizado: ${postOutputPath}`);
    }

    const sitemapUrls = [`${CANONICAL_ORIGIN}/blog`, ...blogPosts.map(getBlogPostCanonicalUrl)];
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`;
    await writeFile(path.join(outputDirectory, "sitemap.xml"), sitemap, "utf8");
} finally {
    await vite.close();
}
