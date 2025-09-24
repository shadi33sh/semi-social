"use client";

import { containsBadWord } from "@/public/assets/AbuarChick";
import { checkImageNSFW } from "./NSFWcheck";

export const validateFormData = async (formData : any) => {
  // Check for bad words in text fields
  for (let [key, value] of formData.entries()) {
    if (typeof value === "string" && containsBadWord(value)) {
      alert(`The field "${key}" contains inappropriate content.`);
      return false;
    }
  }

  // Check for NSFW content in images
  for (let [key, value] of formData.entries()) {
    if (value instanceof File && value.type.startsWith("image/")) {
      const img = new Image();
      img.src = URL.createObjectURL(value);

      // Await the Promise inside the loop
      const isAcceptable = await new Promise((resolve) => {
        img.onload = async () => {
          const result = await checkImageNSFW(img);
          console.log("Result : " + result);
          resolve(result);
        };
      });

      if (!isAcceptable) {
        alert(`The image in the field "${key}" does not meet content restrictions.`);
        return false;
      }
    }
  }

  // If all checks pass
  return true;
};
