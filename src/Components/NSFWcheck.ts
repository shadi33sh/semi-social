"use client";
import * as nsfwjs from "nsfwjs";

export const checkImageNSFW = async (image) => {
  const model = await nsfwjs.load();
  const predictions = await model.classify(image);

  const sexyThreshold = 0.8;
  const pornThreshold = 0.1;

  const isAcceptable = predictions.every((prediction) => {
    if (prediction.className === "Sexy" && prediction.probability > sexyThreshold) {
      return false;
    }
    if (prediction.className === "Porn" && prediction.probability > pornThreshold) {
      return false;
    }
    return true;
  });

  return isAcceptable;
};
