# Phase 1 media credits

The two logo variants come from the supplied Aaradhya Travel project.

The [Koh Larn aerial film and its poster](https://www.pexels.com/video/aerial-view-of-a-tropical-island-12715324/) and the photographs below are from Pexels. The film is trimmed, muted and encoded at two sizes. The photos are resized and encoded for web use. [Pexels licence](https://www.pexels.com/license/)

- [hero-maldives](https://www.pexels.com/photo/40485023/)
- [hero-taj-mahal](https://www.pexels.com/photo/18722577/)
- [hero-paris](https://www.pexels.com/photo/35415045/)
- [dest-rajasthan](https://www.pexels.com/photo/34452407/)
- [dest-kerala](https://www.pexels.com/photo/28336415/)
- [dest-ladakh](https://www.pexels.com/photo/32909865/)
- [dest-varanasi](https://www.pexels.com/photo/36565405/)
- [dest-goa](https://www.pexels.com/photo/32262463/)
- [dest-dubai](https://www.pexels.com/photo/30051425/)
- [dest-bali](https://www.pexels.com/photo/36010016/)
- [dest-switzerland](https://www.pexels.com/photo/5210152/)
- [blog-bali](https://www.pexels.com/photo/35113998/)
- [blog-kashmir](https://www.pexels.com/photo/28805621/)
- [blog-tips](https://www.pexels.com/photo/7235894/)
- [pkg-family-v2](https://www.pexels.com/photo/37875461/)
- [pkg-friends-v2](https://www.pexels.com/photo/5064934/)
- [pkg-friends](https://www.pexels.com/photo/32219382/)
- [pkg-honeymoon-v2](https://www.pexels.com/photo/32612584/)
- [pkg-honeymoon](https://www.pexels.com/photo/906891/)
- [pkg-luxury-v2](https://www.pexels.com/photo/37526145/)
- [pkg-luxury](https://www.pexels.com/photo/14630857/)
- [pkg-corporate](https://www.pexels.com/photo/19103648/)
- [cruise](https://www.pexels.com/photo/6877785/)
- [charter](https://www.pexels.com/photo/34779895/)
- [weddings](https://www.pexels.com/photo/29560845/)
- [corporate](https://www.pexels.com/photo/37332191/)
- [vietnam](https://www.pexels.com/photo/38116423/)
- [singapore](https://www.pexels.com/photo/8176859/)
- [dest-andaman](https://www.pexels.com/photo/36505898/)

## Client-supplied hero videos — 26 November 2026

The client supplied `INTERNATIONAL HERO 0.1.mp4`, `DOMESTIC HERO .mp4`, `CRUISE HERO .mp4`, and `JET HERO.mp4` for the respective page heroes. International footage is shared by Home and International. Website copies in `public/media/heroes/` are cropped to 2:1, encoded as silent H.264 MP4 for autoplay, and provided at desktop and mobile resolutions. Poster images are frames from the supplied footage. The original files in Downloads are unchanged.


## Original-quality streaming — 27 November 2026

Hero video playback now uses the supplied 1920 × 1080 H.264 video streams without re-encoding (`-c:v copy`). Files in `public/media/heroes/original/` contain fragmented MP4 HLS segments, with one source-quality rendition on every device. Decoded-frame SHA-256 hashes were verified against each original file. Audio is omitted for muted background playback. The 2:1 page frame crops the original footage using CSS; it does not rescale the encoded video. Previously compressed desktop/mobile MP4 variants have been removed.
