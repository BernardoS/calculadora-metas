import { Link } from "react-router-dom";
import styled from "styled-components";
import MainBannerImage from "../../assets/images/new/main-banner-image.webp";
import { device } from "../../utils/layoutBreakpoints";


export const HomeContainer = styled.div`
    background-color: var(--bg-blue);
    display: flex;
    justify-content: center;
    width: 100%;
    min-height: 100dvh;
    padding-bottom:32px;
`

export const HomeContent = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 1200px;
    padding: 32px;
    box-sizing: border-box;
`

export const Banner = styled.div`
    display: flex;
    background-color: #fff;
    border: 2px solid var(--border-default);
    border-radius: 8px;
    padding: 32px 80px;
    box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    -webkit-box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    -moz-box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    transition: 0.2s;

    @media ${device.tablet} {
       flex-direction : column-reverse;
    }

    @media ${device.mobile}{
       padding: 8px 16px;
    }
`
export const BannerInfoSection = styled.section`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 50%;

    @media ${device.tablet} {
        text-align: center;
        width: 100%;
        align-items: center;
    }
`
export const BannerInfoText = styled.div`
    display: flex;
    flex-direction: column;
    margin: 32px 0px 64px;
    h1{
        color:#4169E1;
        font-weight: bold;
        font-size: 48px;
        margin:16px 0px;
        transition: 0.2s ease-in-out;
        
        &:hover{
            scale: 1.05;
        }
        
        b {
            color: var(--main-color-darker);
        }
    }
    h2{
        font-weight: 400;
        font-size: 16px;
        margin:unset;
    }

    @media ${device.laptop} {
        h1{
            font-size: 32px;
        }
        h2{
            font-size: 14px;
        }
    }
    @media ${device.mobile}{
        h1{
            font-size: 24px;
        }
        h2{
            font-size: 16px;
        }
    }

`

export const BannerAction = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    margin: 16px 0px;
`
export const BannerActionLink = styled(Link)`
    padding: 16px 32px;
    background-color: var(--main-color);
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap:16px;
    border-radius: 10px;
    border:2px solid var(--border-default);
    color: var(--txt-light);
    text-decoration: none;
    font-weight: bold;
    font-size: 16px;
    box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    -webkit-box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    -moz-box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    transition: 0.2s;

    img{
        width: 24px;
        height: 24px;
    }

    &:hover{
        scale: 1.05;
    }
    
    &:active{
        scale: 0.9;
    }

    @media ${device.laptop} {
        font-size: 14px;
        gap:8px;
        img{
            width: 20px;
            height: 20px;
        }

    }
`;

export const BannerImageSection = styled.section`
    background-image:url(${MainBannerImage});
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    width: 50%;
    height:85%;
    align-self: center;

    &:hover{
        animation: shake-banner 0.5s ease-in-out alternate;
    }

    @media ${device.tablet} {
        width: 80%;
        min-height: 198px;
        aspect-ratio: 2 / 1;
    }

    @media ${device.mobile} {
        width: 80%;
        aspect-ratio: 2 / 1;
    }
`

export const Explanation = styled.div`
    display: flex;
    flex-direction: column; 
    align-items: center;
`

export const ExplanationTitle = styled.h2`
    font-weight: bold;
    font-size: 32px;
    color: var(--main-title);
    margin: 32px 0px;
`

export const ExplanationCardsSection = styled.section`
    display: flex;
    width: 100%;
    justify-content: space-between;
    box-sizing: border-box;
    flex-wrap: wrap;
    row-gap: 16px;
`

export const ExplanationCard = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 250px;
    width: 32.5%;
    box-sizing: border-box;
    box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    -webkit-box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    -moz-box-shadow: 10px 10px 0px -2px rgba(26,26,26,1);
    border: 2px solid var(--border-default);
    border-radius: 8px;
    padding: 32px;
    transition: 0.2s;

    &.primary{
        background-color: var(--card-primary);
    }
    &.secondary{
        background-color: var(--card-secondary);
    }
    &.tertiary{
        background-color: var(--card-tertiary);
    }   

    &:hover{
        scale:1.05;
    }

    
    @media ${device.tablet} {
        width: 48%;
    }

    @media ${device.mobile} {
        width: 100%;
    }
`;

export const CardImageContainer = styled.div`
    width: 80%;
    aspect-ratio: 1;
    background-color: #fff;
    box-sizing: border-box;
    box-shadow: 5px 5px 0px -2px rgba(26,26,26,1);
    -webkit-box-shadow: 5px 5px 0px -2px rgba(26,26,26,1);
    -moz-box-shadow: 5px 5px 0px -2px rgba(26,26,26,1);
    border-radius: 50%;
    border:2px solid var(--border-default);
    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 88%;
        height: 88%;
        object-fit: contain;
        border-radius: 50%;
    }

    &:hover{
        animation: shake-card 0.5s ease-in-out alternate;
    }
`

export const CardTitleSection = styled.section`
    display: flex;
    flex-direction: column;
    text-align: center;
    width: 100%;
    margin-top: 32px;
    color:var(--card-text-light);

    h2{
        margin:unset;
        font-size: 24px;
        span{
            font-size: 32px;
        }
    }
    p{
        font-size: 14px;
        font-weight: 500;
    }
`;

export const BlogHomeSection = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    margin-top: 48px;
`;

export const BlogHomeTitle = styled.h2`
    margin: 0 0 28px;
    color: var(--main-title);
    font-size: 32px;
    text-align: center;
`;

export const BlogHomeGrid = styled.div`
    display: grid;
    width: 100%;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
    gap: 24px;
    justify-content: center;
`;

export const BlogHomeCard = styled.article`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 340px;
    overflow: hidden;
    background-color: #fff;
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

export const BlogHomeCardBody = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;

    h3 {
        margin: 0 0 12px;
        color: var(--main-title);
        font-size: 1.25rem;
        line-height: 1.35;
    }

    p {
        flex: 1;
        margin: 0 0 24px;
        font-size: 1rem;
        line-height: 1.6;
    }
`;

export const BlogHomeLink = styled(Link)`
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

    &.all-posts-link {
        margin-top: 28px;
    }
`;
