import imageManifest from '../../public/generated/image-manifest.json';

export function getImageManifest() {
  return imageManifest;
}

// The largest pre-generated variant (at most 1920px wide) is a far cheaper
// input for the image optimizer than a multi-megabyte original.
export function getOptimizerSource(publicPath) {
  return (
    imageManifest[publicPath]?.variants?.fallback?.at(-1)?.src ?? publicPath
  );
}
