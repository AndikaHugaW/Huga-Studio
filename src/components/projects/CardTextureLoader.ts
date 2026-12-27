import * as THREE from "three";

// What <img> sends. Without it the image optimizer answers with a JPEG instead of AVIF/WebP.
const IMAGE_ACCEPT = "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8";

// Every setting that would force a second upload if it changed later is set here, once
function createTexture(image: ImageBitmap | HTMLImageElement, flipY: boolean) {
  const texture = new THREE.Texture(image);
  texture.flipY = flipY;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Loads a screenshot as a texture and decodes it off the main thread. An <img> is decoded
 * during the upload instead, which holds up a frame. The options give the same pixels.
 */
export class CardTextureLoader extends THREE.Loader<THREE.Texture> {
  load(
    url: string,
    onLoad: (texture: THREE.Texture) => void,
    _onProgress?: (event: ProgressEvent) => void,
    onError?: (error: unknown) => void
  ) {
    fetch(url, { headers: { Accept: IMAGE_ACCEPT } })
      .then((response) => {
        if (!response.ok) throw new Error(`${response.status} ${url}`);
        return response.blob();
      })
      .then((blob) =>
        createImageBitmap(blob, { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" })
      )
      .then(
        (bitmap) => onLoad(createTexture(bitmap, false)),
        // Browsers without createImageBitmap or its options: the plain <img> way
        () => new THREE.ImageLoader().load(url, (image) => onLoad(createTexture(image, true)), undefined, onError)
      );
  }
}
