import { useEffect } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { blogPosts, CANONICAL_ORIGIN, getBlogPostPath } from "../../data/blogPosts";
import { BlogContent, BlogPageContainer, BlogPostCard, BlogPostCardBody, BlogPostLink, BlogPostList } from "./styles";

const Blog = () => {
    useEffect(() => {
        document.title = "Blog | Calculadora de Metas";

        const description = "Leia artigos sobre metas financeiras, planejamento e organização de gastos.";
        let metaDescription = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement("meta");
            metaDescription.name = "description";
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = description;

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.rel = "canonical";
            document.head.appendChild(canonical);
        }
        canonical.href = `${CANONICAL_ORIGIN}/blog`;

        return () => {
            document.title = "Calculadora de Metas";
            metaDescription?.remove();
            canonical?.remove();
        };
    }, []);

    return (
        <>
            <Header />
            <BlogPageContainer>
                <BlogContent>
                    <h1>Blog</h1>
                    <p>Artigos sobre metas financeiras, planejamento e organização de gastos.</p>
                    <BlogPostList>
                        {blogPosts.map((post) => (
                            <BlogPostCard key={post.slug}>
                                {post.coverImage && (
                                    <img src={post.coverImage} alt={post.coverAlt ?? ""} width={1536} height={1024} />
                                )}
                                <BlogPostCardBody>
                                    <h2>{post.title}</h2>
                                    <p>{post.summary}</p>
                                    <BlogPostLink to={getBlogPostPath(post)}>Ler artigo</BlogPostLink>
                                </BlogPostCardBody>
                            </BlogPostCard>
                        ))}
                    </BlogPostList>
                </BlogContent>
            </BlogPageContainer>
            <Footer />
        </>
    );
};

export default Blog;
