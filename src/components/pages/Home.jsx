import CodeRain from "../ui/CodeRain";
import CodeTypeWriter from "../ui/CodeTypeWriter";
import HomePageInfo from "../ui/HomePageInfo";
import HomeTerminal from "../ui/HomeTerminal";
import "./Home.css";

const Home = () => {
  return (
    <>
      <CodeRain
        count={60}
        topOffset={50}
        desktopLeft={150}
        laptopLeft={120}
        tabletLeft={80}
        mobileLeft={40}
      />

      <div className="codercontainer-bio-wrap">
        <CodeTypeWriter></CodeTypeWriter>
        <HomePageInfo></HomePageInfo>
      </div>
      <HomeTerminal></HomeTerminal>
    </>
  );
};

export default Home;
