import blogPostImage from "../../blog/blog-post-1.webp";
import firstPostMarkdown from "../../blog/blog-post.md?raw";

export interface BlogPost {
    slug: string;
    title: string;
    description: string;
    summary: string;
    paragraphs?: string[];
    contentMarkdown?: string;
    coverImage?: string;
    coverAlt?: string;
}

export const CANONICAL_ORIGIN = "https://www.calculadorametas.com.br";

export const blogPosts: BlogPost[] = [
    {
        slug: "como-eu-planejo-minhas-metas-financeiras",
        title: "Como eu planejo minhas metas financeiras",
        description: "Um guia em 3 passos para definir e calcular suas metas financeiras de forma simples e prática.",
        summary: "Artigo sobre como definir e calcular uma meta financeira.",
        contentMarkdown: firstPostMarkdown,
        coverImage: blogPostImage,
        coverAlt: "Ilustração de uma pessoa planejando uma meta financeira com moedas e calculadora.",
    }
];

export const findBlogPost = (slug: string | undefined) => blogPosts.find((post) => post.slug === slug);

export const getBlogPostPath = (post: BlogPost) => `/blog/${post.slug}`;

export const getBlogPostCanonicalUrl = (post: BlogPost) => `${CANONICAL_ORIGIN}${getBlogPostPath(post)}`;
