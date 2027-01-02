'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { Canvas, useThree, useLoader } from '@react-three/fiber';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';
import { styleDefaults } from '../globals';

export const Credits = ({ credits }) => (
    <div
        className={`${styleDefaults.textColorSecondary} group absolute transition-transform ${credits[0]} left-1/2 -translate-1/2 gap-2 whitespace-nowrap duration-200 ease-in-out`}>
        {credits[1]}
    </div>
);

function Loading() {
    return (
        <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
            <svg
                className={`size-40 animate-spin ${styleDefaults.textColor}`}
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'>
                <circle
                    className='opacity-50 dark:opacity-25'
                    cx='12'
                    cy='12'
                    r='10'
                    stroke='currentColor'
                    strokeWidth='4'
                />
                <path
                    className='opacity-100 dark:opacity-75'
                    fill='currentColor'
                    d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                />
            </svg>
        </div>
    );
}

function Model({ path, onLoaded }) {
    const gltf = useLoader(GLTFLoader, path, loader => {
        loader.setDRACOLoader(new DRACOLoader().setDecoderPath('/libs/draco/'));
    });
    const { camera, set } = useThree();
    const clonedScene = useMemo(() => {
        const clone = gltf.scene.clone(true);

        clone.traverse(child =>
            child.isMesh
                ? (() => {
                      child.material = child.material.clone();
                      child.material.side = THREE.FrontSide;
                  })()
                : null
        );

        return clone;
    }, [gltf]);

    useEffect(() => {
        let modelCamera;

        clonedScene.traverse(child =>
            child.isCamera ? (modelCamera = child) : null
        );

        modelCamera
            ? (set({ camera: modelCamera }),
              modelCamera.updateProjectionMatrix())
            : null;

        onLoaded();

        return () => set({ camera });
    }, [clonedScene, camera, set, onLoaded]);

    return <primitive object={clonedScene} />;
}

export default function R3F({ extraClasses = '', path, credits }) {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(false);
    }, [path]);

    return (
        <>
            <div
                className={`relative size-[384px] min-h-[384px] min-w-[384px] shrink-0 ${extraClasses}`}>
                <Canvas
                    style={{
                        width: '100%',
                        height: '100%'
                    }}
                    gl={{ preserveDrawingBuffer: true }}>
                    <Suspense fallback={null}>
                        <Model
                            path={path}
                            onLoaded={() => setLoaded(true)}
                        />
                    </Suspense>
                </Canvas>

                {!loaded ? <Loading /> : null}
            </div>

            <Credits credits={credits} />
        </>
    );
}
