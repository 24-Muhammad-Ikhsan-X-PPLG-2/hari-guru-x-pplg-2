import InfoKanan from "@/components/info-kanan";
import InfoKiri from "@/components/info-kiri";
import Nav from "@/components/nav";

const Home = () => {
  return (
    <>
      <div className="min-h-screen lg:bg-[url(https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005765/bg_hdriyp.svg)] bg-[url(https://res.cloudinary.com/dwg4y9hxi/image/upload/v1764005755/bg_n8u1y7.jpg)] lg:bg-repeat bg-cover relative">
        <Nav />
        <div className="border-t-4 border-black w-full flex lg:flex-row flex-col">
          <InfoKiri />
          <div className="lg:bg-black w-1 min-h-screen lg:block hidden"></div>
          <InfoKanan />
        </div>
      </div>
    </>
  );
};

export default Home;
