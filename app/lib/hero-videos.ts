export type HeroVideo = { src: string; poster: string };

function heroVideo(name: string): HeroVideo {
  return {
    src: `/media/heroes/original/${name}/index.m3u8`,
    poster: `/media/heroes/${name}-poster.jpg`,
  };
}

export const heroVideos = {
  international: heroVideo("international"),
  domestic: heroVideo("domestic"),
  cruise: heroVideo("cruise"),
  charter: heroVideo("charter"),
};
