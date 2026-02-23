import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";

const FloatingObject = ({
    position = [0, 0, 0],
    shape = "sphere",
    color = "#00f5ff",
    scale = 1,
    speed = 1,
    distort = 0.3,
    opacity = 0.3,
}) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
            mesh.current.rotation.y = state.clock.elapsedTime * 0.15 * speed;
            mesh.current.position.y =
                position[1] + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5;
        }
    });

    const getGeometry = () => {
        switch (shape) {
            case "torus":
                return <torusGeometry args={[1, 0.4, 16, 32]} />;
            case "icosahedron":
                return <icosahedronGeometry args={[1, 1]} />;
            case "octahedron":
                return <octahedronGeometry args={[1, 0]} />;
            case "torusKnot":
                return <torusKnotGeometry args={[0.8, 0.3, 64, 8]} />;
            default:
                return <sphereGeometry args={[1, 32, 32]} />;
        }
    };

    return (
        <mesh ref={mesh} position={position} scale={scale}>
            {getGeometry()}
            <MeshDistortMaterial
                color={color}
                transparent
                opacity={opacity}
                distort={distort}
                speed={2}
                roughness={0.2}
                metalness={0.8}
            />
        </mesh>
    );
};

export default FloatingObject;
