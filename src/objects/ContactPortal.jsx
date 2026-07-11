import { Float, Html, Ring } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const links = [

  {
    label:"GitHub",
    color:"#38BDF8",
    angle:0
  },

  {
    label:"LinkedIn",
    color:"#2563EB",
    angle:90
  },

  {
    label:"Email",
    color:"#22C55E",
    angle:180
  },

  {
    label:"Resume",
    color:"#FACC15",
    angle:270
  }

];

export default function ContactPortal(){

  const portal=useRef();

  const ring=useRef();

  useFrame((state)=>{

    portal.current.rotation.y+=0.003;

    ring.current.rotation.z+=0.004;

    portal.current.position.y=
      Math.sin(state.clock.elapsedTime*.8)*.2;

  });

  return(

    <group ref={portal}>

      <Float
        speed={3}
        floatIntensity={.5}
      >

        <mesh>

          <torusGeometry
            args={[2,0.28,64,150]}
          />

          <meshStandardMaterial

            color="#38BDF8"

            emissive="#38BDF8"

            emissiveIntensity={4}

          />

        </mesh>

      </Float>

      <Ring

        ref={ring}

        args={[3.8,4,128]}

        rotation={[Math.PI/2,0,0]}

      >

        <meshBasicMaterial

          color="#38BDF8"

          transparent

          opacity={.35}

        />

      </Ring>

      {

        links.map((item)=>{

          const r=5;

          const rad=item.angle*Math.PI/180;

          return(

            <group

              key={item.label}

              position={[

                Math.cos(rad)*r,

                0,

                Math.sin(rad)*r

              ]}

            >

              <mesh>

                <sphereGeometry
                  args={[0.18,32,32]}
                />

                <meshStandardMaterial

                  color={item.color}

                  emissive={item.color}

                  emissiveIntensity={4}

                />

              </mesh>

              <Html
                center
                distanceFactor={10}
                transform
              >

                <div

                  style={{

                    color:item.color,

                    fontWeight:"700",

                    textShadow:`0 0 20px ${item.color}`,

                    whiteSpace:"nowrap",

                    pointerEvents:"auto",

                    cursor:"pointer"

                  }}

                >

                  {item.label}

                </div>

              </Html>

            </group>

          );

        })

      }

    </group>

  );

}