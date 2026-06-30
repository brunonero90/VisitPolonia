import {
  getPolandImage,
  IMAGE_BLUR,
  CITY_IMAGES,
  type PolandImageKey,
} from "@/content/images";

export interface IImageService {
  getImageUrl(key: PolandImageKey, width?: number): string;
  getBlurPlaceholder(key: PolandImageKey): string;
  getCityImage(citySlug: string, width?: number): string | undefined;
}

export class MockImageService implements IImageService {
  getImageUrl(key: PolandImageKey, width = 1200): string {
    return getPolandImage(key, width);
  }

  getBlurPlaceholder(key: PolandImageKey): string {
    void key;
    return IMAGE_BLUR;
  }

  getCityImage(citySlug: string, width = 1200): string | undefined {
    const entry = CITY_IMAGES[citySlug];
    if (!entry) return undefined;
    return getPolandImage(entry.key, width);
  }
}
