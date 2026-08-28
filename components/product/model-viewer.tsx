"use client";

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.5} position={[0, -0.5, 0]} />;
}

export default function ModelViewer({ glbUrl }: { glbUrl: string }) {
  return (
    <div className="w-full h-full relative bg-neutral-950/20 rounded-sm overflow-hidden">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={45} />
        <Suspense fallback={null}>
          <Stage glbUrl={glbUrl} />
        </Suspense>
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.5}
          makeDefault
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
      <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-2 pointer-events-none">
        <span className="bg-brand-cream/10 backdrop-blur-md border border-brand-cream/20 text-[9px] uppercase tracking-[0.3em] text-brand-cream px-3 py-1.5 rounded-full flex items-center space-x-2">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 12h16M12 4v16" strokeLinecap="round" strokeWidth={1.5}/></svg>
          <span>Vista 360°</span>
        </span>
      </div>
    </div>
  );
}

function Stage({ glbUrl }: { glbUrl: string }) {
  return (
    <>
      <Environment preset="studio" />
      <Model url={glbUrl} />
      <ContactShadows 
         opacity={0.4} 
         scale={10} 
         blur={2.4} 
         far={0.8} 
         color="#000000" 
      />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
    </>
  );
}
