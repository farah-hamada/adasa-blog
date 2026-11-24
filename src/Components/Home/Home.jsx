import FeaturedArticles from "../../Components/FeaturedArticles/FeaturedArticles";
import Categories from "../Categories/Categories";
import Hero from "../Hero/Hero";
import LatestArticles from "../LatestArticles/LatestArticles";
import NewsletterSignup from "../NewsletterSignup/NewsletterSignup";

const Home = () => {
  return (
    <>
     <Hero/>
     <FeaturedArticles/>
     <Categories/>
     <LatestArticles/>
     <NewsletterSignup/>
    </>
  );
};

export default Home;
