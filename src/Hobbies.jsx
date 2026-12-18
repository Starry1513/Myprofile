import { useState } from "react";

const images = [
  {
    alt: "hollow knight",
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_47f3523dbea462aff2ca4bc9f605faaf80a792b2.1920x1080.jpg?t=1695270428",
  },
  {
    alt: "silksong",
    src: "https://static0.polygonimages.com/wordpress/wp-content/uploads/2025/09/silksong_bench.jpg?w=1600&h=900&fit=crop",
  },
  {
    alt: "inscryption",
    src: "https://roomescapeartist.com/wp-content/uploads/2022/04/inscryption-3.jpg",
  },
  {
    alt: "stardew",
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_64d942a86eb527ac817f30cc04406796860a6fc1.1920x1080.jpg?t=1754692865",
  },
  {
    alt: "genshin",
    src: "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/11/genshin-impact-furina-idle-animation.jpg",
  },
  {
    alt: "overwatch",
    src: "https://bnetcmsus-a.akamaihd.net/cms/blog_header/yg/YGPXO4O6OG6G1713309285319.png",
  },
  {
    alt: "disco elysium",
    src: "https://klardendum.com/wp-content/uploads/2019/12/discoelysium1.jpg",
  },
  {
    alt: "alien stage",
    src: "https://otakuusamagazine.com/wp-content/uploads/2023/02/ousa_alienstage_hero.png",
  },
  {
    alt: "just roll with it",
    src: "https://i.ytimg.com/vi/kADD7ovPBGg/maxresdefault.jpg",
  },
];

const Hobbies = () => {
  const [currSlide, setCurrSlide] = useState(0);

  const nextSlide = () => {
    const next = (currSlide + 1) % images.length;
    console.log("changing image ", next);
    console.log(images.length);
    setCurrSlide(next);
  };

  return (
    <div className="flex flex-row">
      <div className="bubble-main">
        <header className="centered-content">
          <h1>stuff i like :D</h1>
        </header>

        <div id="content" className="centered-content">
          <p>Recognise anything? (Click to cycle)</p>

          <div id="slideshow" onClick={nextSlide}>
            <img
              className="slideshow-img fade-anim"
              alt={images[currSlide].alt}
              src={images[currSlide].src}
            />
          </div>

          <p>
            If I'm not trying (and failing) to get slightly better at piano,
            then I'm probably indulging in some of the games and media up there.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hobbies;