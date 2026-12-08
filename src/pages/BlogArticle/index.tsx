import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { findBlogPost, getBlogPostCanonicalUrl, type BlogPost } from "../../data/blogPosts";
import { ArticleCard, ArticlePage } from "./styles";

interface BlogArticleProps {
    post?: BlogPost;
}

type MarkdownBlock =
    | { type: "heading"; level: number; text: string }
    | { type: "paragraph"; text: string }
    | { type: "list"; ordered: boolean; items: string[] };

function parseMarkdown(markdown: string, articleTitle: string): MarkdownBlock[] {
    const lines = markdown.split(/\r?\n/);
    const blocks: MarkdownBlock[] = [];

    for (let index = 0; index < lines.length;) {
        const line = lines[index].trim();
        if (!line) {
            index += 1;
            continue;
        }

        const heading = line.match(/^(#{1,6})\s+(.+)$/);
        if (heading) {
            const level = heading[1].length;
            const text = heading[2].trim();
            if (!(level === 1 && text === articleTitle)) {
                blocks.push({ type: "heading", level, text });
            }
            index += 1;
            continue;
        }

        const listItem = line.match(/^([-*+]\s+|\d+\.\s+)(.+)$/);
        if (listItem) {
            const ordered = /^\d+\./.test(listItem[1]);
            const items: string[] = [];
            while (index < lines.length) {
                const item = lines[index].trim().match(/^([-*+]\s+|\d+\.\s+)(.+)$/);
                if (!item || /^\d+\./.test(item[1]) !== ordered) break;
                items.push(item[2].trim());
                index += 1;
            }
            blocks.push({ type: "list", ordered, items });
            continue;
        }

        const paragraphLines = [line];
        index += 1;
        while (index < lines.length) {
            const nextLine = lines[index].trim();
            if (!nextLine || /^(#{1,6})\s+/.test(nextLine) || /^([-*+]\s+|\d+\.\s+)/.test(nextLine)) break;
            paragraphLines.push(nextLine);
            index += 1;
        }
        blocks.push({ type: "paragraph", text: paragraphLines.join(" ") });
    }

    return blocks;
}

function renderInline(text: string): ReactNode[] {
    const inlinePattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
    const nodes: ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = inlinePattern.exec(text)) !== null) {
        if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));

        if (match[1] && match[2]) {
            nodes.push(match[2].startsWith("/")
                ? <Link key={match.index} to={match[2]}>{match[1]}</Link>
                : <a key={match.index} href={match[2]}>{match[1]}</a>);
        } else if (match[3]) {
            nodes.push(<strong key={match.index}>{match[3]}</strong>);
        }
        lastIndex = inlinePattern.lastIndex;
    }

    if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
    return nodes;
}

function setMeta(name: string, content: string, property = false) {
    const attribute = property ? "property" : "name";
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);

    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
    }

    element.content = content;
}

const BlogArticle = ({ post }: BlogArticleProps) => {
    useEffect(() => {
        if (!post) return;

        document.title = post.title;
        setMeta("description", post.description);
        setMeta("og:title", post.title, true);
        setMeta("og:description", post.description, true);
        setMeta("og:type", "article", true);
        setMeta("og:url", getBlogPostCanonicalUrl(post), true);

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.rel = "canonical";
            document.head.appendChild(canonical);
        }
        canonical.href = getBlogPostCanonicalUrl(post);

        return () => {
            document.title = "Calculadora de Metas";
            document.head.querySelector('meta[name="description"]')?.remove();
            document.head.querySelector('meta[property="og:title"]')?.remove();
            document.head.querySelector('meta[property="og:description"]')?.remove();
            document.head.querySelector('meta[property="og:type"]')?.remove();
            document.head.querySelector('meta[property="og:url"]')?.remove();
            document.head.querySelector('link[rel="canonical"]')?.remove();
        };
    }, [post]);

    return (
        <>
            <Header />
            <ArticlePage>
                <ArticleCard>
                    {post ? (
                        <>
                            <Link className="article-back-link" to="/blog">Voltar para todos os artigos</Link>
                            <h1>{post.title}</h1>
                            {post.coverImage && (
                                <img
                                    className="article-banner"
                                    src={post.coverImage}
                                    alt={post.coverAlt ?? ""}
                                    width={1536}
                                    height={1024}
                                    decoding="async"
                                    fetchPriority="high"
                                />
                            )}
                            {post.contentMarkdown
                                ? parseMarkdown(post.contentMarkdown, post.title).map((block, index) => {
                                    if (block.type === "heading") {
                                        const Heading = `h${Math.max(2, Math.min(block.level, 6))}` as "h2" | "h3" | "h4" | "h5" | "h6";
                                        return <Heading key={index}>{renderInline(block.text)}</Heading>;
                                    }
                                    if (block.type === "list") {
                                        const List = block.ordered ? "ol" : "ul";
                                        return <List key={index}>{block.items.map((item) => <li key={item}>{renderInline(item)}</li>)}</List>;
                                    }
                                    return <p key={index}>{renderInline(block.text)}</p>;
                                })
                                : post.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                        </>
                    ) : (
                        <>
                            <h1>Artigo não encontrado</h1>
                            <p>Este artigo não está disponível. Volte à lista para escolher outro post.</p>
                            <Link className="article-back-link" to="/blog">Ver todos os artigos</Link>
                        </>
                    )}
                </ArticleCard>
            </ArticlePage>
            <Footer />
        </>
    );
};

export const BlogArticleRoute = () => {
    const { slug } = useParams();
    return <BlogArticle post={findBlogPost(slug)} />;
};

export const PrerenderedBlogArticle = ({ post }: { post: BlogPost }) => <BlogArticle post={post} />;

export default BlogArticle;
