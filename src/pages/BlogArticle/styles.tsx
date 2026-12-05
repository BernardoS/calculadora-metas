import styled from "styled-components";

export const ArticlePage = styled.main`
    min-height: calc(100dvh - 120px);
    padding: 48px 24px 64px;
    background-color: var(--bg-blue);
    box-sizing: border-box;
`;

export const ArticleCard = styled.article`
    width: 100%;
    max-width: 880px;
    margin: 0 auto;
    padding: 48px;
    box-sizing: border-box;
    background-color: var(--bg-default);
    border: 2px solid var(--border-default);
    border-radius: 8px;
    box-shadow: 10px 10px 0px -2px rgba(26, 26, 26, 1);

    .article-back-link {
        display: inline-block;
        margin-bottom: 24px;
        color: var(--main-color-darker);
        font-weight: 700;
    }

    h1 {
        margin: 0 0 32px;
        color: var(--main-title);
        font-size: clamp(2rem, 5vw, 3rem);
        line-height: 1.2;
    }

    h2, h3, h4, h5, h6 {
        margin: 32px 0 12px;
        color: var(--main-color-darker);
        line-height: 1.3;
    }

    .article-banner {
        display: block;
        width: min(100%, 630px);
        height: auto;
        margin: 0 auto 28px;
        border: 2px solid var(--border-default);
        border-radius: 8px;
        box-sizing: border-box;
    }

    p {
        margin: 0 0 20px;
        color: var(--txt-dark);
        font-size: 1.125rem;
        line-height: 1.8;
    }

    ul, ol {
        margin: 0 0 20px;
        padding-left: 28px;
        font-size: 1.125rem;
        line-height: 1.8;
    }

    @media (max-width: 600px) {
        padding: 28px 24px;
    }
`;
