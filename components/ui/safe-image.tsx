"use client";

import Image, { ImageProps } from 'next/image';
import { useState, useEffect } from 'react';

const PLACEHOLDER_URL = "https://placehold.co/600x900/0b0b0b/FFFFFF/png?text=By+Tamara";

export interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src?: any;
  fallbackSrc?: string;
}

export function SafeImage({ 
  src, 
  alt, 
  fallbackSrc = PLACEHOLDER_URL, 
  ...props 
}: SafeImageProps) {
  // We handle both string/StaticImport and null/undefined
  const [imgSrc, setImgSrc] = useState<any>(src || fallbackSrc);

  useEffect(() => {
    setImgSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt || "By Tamara"}
      onError={() => {
        setImgSrc(fallbackSrc);
      }}
    />
  );
}
