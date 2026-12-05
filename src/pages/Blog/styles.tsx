import { Link } from "react-router-dom";
import styled from "styled-components";

export const BlogPageContainer = styled.main`
    min-height: calc(100dvh - 120px);
    padding: 48px 24px 64px;
    background-color: var(--bg-blue);
    box-sizing: border-box;
`;

export const BlogContent = styled.div`
    width: 100%;
    max-width: 1040px;
    margin: 0 auto;

    > h1 {
        margin: 0 0 12px;
        color: var(--main-title);
        font-size: clamp(2.25rem, 5vw, 3rem);
    }

    > p {
        margin: 0 0 32px;
        font-size: 1.125rem;
        line-height: 1.6;
    }
`;

export const BlogPostList = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
    gap: 24px;
`;

export const BlogPostCard = styled.article`
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background-color: var(--bg-default);
    border: 2px solid var(--border-default);
    border-radius: 8px;
    box-shadow: 8px 8px 0px -2px rgba(26, 26, 26, 1);

    img {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 3 / 2;
        object-fit: contain;
        border-bottom: 2px solid var(--border-default);
    }
`;

export const BlogPostCardBody = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;

    h2 {
        margin: 0 0 12px;
        color: var(--main-title);
        font-size: 1.4rem;
        line-height: 1.3;
    }

    p {
        flex: 1;
        margin: 0 0 24px;
        font-size: 1rem;
        line-height: 1.6;
    }
`;

export const BlogPostLink = styled(Link)`
    display: inline-flex;
    padding: 12px 20px;
    background-color: var(--main-color);
    border: 2px solid var(--border-default);
    border-radius: 8px;
    box-shadow: 4px 4px 0px -1px rgba(26, 26, 26, 1);
    color: var(--txt-light);
    font-weight: 700;
    text-decoration: none;

    &:hover {
        background-color: var(--main-color-darker);
    }
`;
