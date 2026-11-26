export type HeroVideo = { src: string; mobileSrc: string; poster: string };

function heroVideo(name: string): HeroVideo {
  return {
    src: `/media/heroes/${name}.mp4?v=compact-1`,
    mobileSrc: `/media/heroes/${name}-mobile.mp4?v=compact-1`,
    poster: `/media/heroes/${name}-poster.jpg`,
  };
}

export const heroVideos = {
  international: heroVideo("international"),
  domestic: heroVideo("domestic"),
  cruise: heroVideo("cruise"),
  charter: heroVideo("charter"),
};
