import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

const ThreeScene = ({ children, className = "", style = {}, camera }) => {
    return (
        <div className={`three-scene-container ${className}`} style={style}>
            <Canvas
                camera={camera || { position: [0, 0, 5], fov: 75 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.4} />
                    <pointLight position={[10, 10, 10]} intensity={0.8} color="#00f5ff" />
                    <pointLight position={[-10, -10, -10]} intensity={0.4} color="#bf5af2" />
                    {children}
                </Suspense>
            </Canvas>
        </div>
    );
};

export default ThreeScene;
