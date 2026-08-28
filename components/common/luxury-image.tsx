"use client";

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { SafeImage } from '@/components/ui/safe-image';
import { motion } from 'framer-motion';

export interface LuxuryImageProps extends Omit<ImageProps, 'src'> {
  src?: any;
}

export function LuxuryImage(props: LuxuryImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-deep-black">
      <motion.div
        initial={false}
        animate={{
          opacity: isLoaded ? 1 : 0,
          scale: isLoaded ? 1 : 1.1,
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        <SafeImage
          {...props}
          onLoad={(e) => {
            setIsLoaded(true);
            if (props.onLoad) props.onLoad(e);
          }}
          className={`object-cover ${props.className || ''}`}
        />
      </motion.div>
    </div>
  );
}
