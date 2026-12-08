import { getImageProps, type ImageProps } from "next/image";

const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

type ViewportImageProps = ImageProps & {
  /**
   * Media query that controls when this responsive image is eligible to load.
   * The unmatched branch uses an inline transparent pixel, preventing hidden
   * desktop/mobile variants from starting a network request on the wrong viewport.
   */
  media: string;
};

export default function ViewportImage({ media, ...imageProps }: ViewportImageProps) {
  const { props } = getImageProps(imageProps);
  const fallbackProps = {
    ...props,
    src: TRANSPARENT_PIXEL,
    srcSet: undefined,
  };

  return (
    <picture>
      <source media={media} srcSet={props.srcSet} sizes={props.sizes} />
      <img {...fallbackProps} alt={imageProps.alt} />
    </picture>
  );
}
