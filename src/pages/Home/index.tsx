import Header from "../../components/Header"
import NoteIcon from "../../assets/icons/note-edit.svg";
import FirstStepImage from "../../assets/images/new/frist-step-where-i-am.png";
import SecondStepImage from "../../assets/images/new/second-step-where-i-go.png";
import ThirdStepImage from "../../assets/images/new/third-step-have-a-goal.png";
import {
    Banner,
    BannerAction,
    BannerActionLink,
    BannerImageSection,
    BannerInfoSection,
    BannerInfoText,
    CardImageContainer,
    CardTitleSection,
    Explanation,
    ExplanationCard,
    ExplanationCardsSection,
    ExplanationTitle,
    HomeContainer,
    HomeContent
} from "./styles";
import Footer from "../../components/Footer";
import { blogPosts, getBlogPostPath } from "../../data/blogPosts";
import { BlogHomeCard, BlogHomeCardBody, BlogHomeGrid, BlogHomeLink, BlogHomeSection, BlogHomeTitle } from "./styles";

const Home = () => {
    return (
        <>
            <Header />
            <HomeContainer>
                <HomeContent>
                    <Banner>
                        <BannerInfoSection>
                            <BannerInfoText>
                                <h1>Quer planejar sua meta financeira de forma  <b>rápida</b>  ?</h1>
                                <h2>Aqui você calcula e descobre o quanto precisa juntar por <b>mês</b> para alcançar sua meta na <b>data que você quiser.</b></h2>
                            </BannerInfoText>
                            <BannerAction>
                                <BannerActionLink to="/info" >
                                    Calcular Planejamento <img src={NoteIcon} alt="ícone de calcular a meta" />
                                </BannerActionLink>
                            </BannerAction>
                        </BannerInfoSection>
                        <BannerImageSection />
                    </Banner>
                    <Explanation>
                        <ExplanationTitle>
                            Como funciona
                        </ExplanationTitle>
                        <ExplanationCardsSection>
                            <ExplanationCard className="primary">
                                <CardImageContainer>
                                    <img src={FirstStepImage} alt="Pessoa segurando uma moeda ao lado de um calendário e um cofrinho" />
                                </CardImageContainer>
                                <CardTitleSection>
                                    <h2>
                                        <span>I</span><br/>
                                        Defina o quanto você tem e quando vai começar
                                    </h2>
                                    <p>
                                        Ex.: Tenho R$ 300,00 e vou começar a juntar dinheiro em <b>março</b>
                                    </p>
                                </CardTitleSection>
                            </ExplanationCard>

                            <ExplanationCard className="secondary">
                                <CardImageContainer>
                                    <img src={SecondStepImage} alt="Pessoa anotando um plano com uma calculadora e moedas" />
                                </CardImageContainer>
                                <CardTitleSection>
                                    <h2>
                                        <span>II</span><br/>
                                        Defina o quanto você quer e quando você quer
                                    </h2>
                                    <p>
                                        Ex.: Quero R$ 3000 e quero ter este dinheiro em <b>dezembro</b>
                                    </p>
                                </CardTitleSection>
                            </ExplanationCard>
                            <ExplanationCard className="tertiary">
                                <CardImageContainer>
                                    <img src={ThirdStepImage} alt="Pessoa visualizando um pote cheio de moedas e um calendário com uma meta" />
                                </CardImageContainer>
                                <CardTitleSection>
                                    <h2>
                                        <span>III</span><br/>
                                        Descubra o quanto precisa poupar
                                    </h2>
                                    <p>
                                        Ex.: Vou precisar juntar R$ 270 por mês para alcançar minha meta
                                    </p>
                                </CardTitleSection>
                            </ExplanationCard>
                        </ExplanationCardsSection>
                    </Explanation>
                    <BlogHomeSection aria-labelledby="home-blog-title">
                        <BlogHomeTitle id="home-blog-title">Do nosso blog</BlogHomeTitle>
                        <BlogHomeGrid>
                            {blogPosts.map((post) => (
                                <BlogHomeCard key={post.slug}>
                                    {post.coverImage && (
                                        <img src={post.coverImage} alt={post.coverAlt ?? ""} width={1536} height={1024} />
                                    )}
                                    <BlogHomeCardBody>
                                        <h3>{post.title}</h3>
                                        <p>{post.summary}</p>
                                        <BlogHomeLink to={getBlogPostPath(post)}>Ler artigo</BlogHomeLink>
                                    </BlogHomeCardBody>
                                </BlogHomeCard>
                            ))}
                        </BlogHomeGrid>
                        <BlogHomeLink className="all-posts-link" to="/blog">Ver todos os artigos</BlogHomeLink>
                    </BlogHomeSection>
                </HomeContent>
            </HomeContainer>
            <Footer/>
        </>

    )
}

export default Home;
