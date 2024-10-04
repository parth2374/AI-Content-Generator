// 'use client'

// import Link from "next/link";

// export default function Home() {
//   return (
//     <section className="bg-gray-900 text-white">
//       <div className="mx-auto max-w-screen-xl px-4 py-32 lg:flex lg:h-screen lg:items-center">
//         <div className="mx-auto max-w-3xl text-center">
//           <h1
//             className="bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl"
//           >
//             Understand User Flow.

//             <span className="sm:block"> Increase Conversion. </span>
//           </h1>

//           <p className="mx-auto mt-4 max-w-xl sm:text-xl/relaxed">
//             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nesciunt illo tenetur fuga ducimus
//             numquam ea!
//           </p>

//           <div className="mt-8 flex flex-wrap justify-center gap-4">
//             <Link href={'/dashboard'}>
//               <div
//                 className="block w-full rounded border border-blue-600 bg-blue-600 px-12 py-3 text-sm font-medium text-white hover:bg-transparent hover:text-white focus:outline-none focus:ring active:text-opacity-75 sm:w-auto"
//               >
//                 Get Started
//               </div>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


























// 'use client'

// import Link from "next/link";
// import React from "react";
// import './style.css';
// import { Button } from "@/components/ui/button";

// export default function Home() {
//   return (
//     <section>
//       <Link href={'/dashboard'}>
//       {/* <Button className="mt-0 md:mt-3 lg:mt-3 ms-[35%] md:ms-[43%] lg:ms-[88%] flex justify-end items-center text-xl md:text-3xl lg:text-xl" variant={'ghost'}>Get Started</Button> */}
//       <div className="banner">
//         <div className="slider" style={{ '--quantity': '10' } as React.CSSProperties }>
//             <div className="item" style={{ '--position': '1' } as React.CSSProperties }><img src="dragon_1.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '2' } as React.CSSProperties }><img src="dragon_2.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '3' } as React.CSSProperties }><img src="dragon_3.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '4' } as React.CSSProperties }><img src="dragon_4.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '5' } as React.CSSProperties }><img src="dragon_5.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '6' } as React.CSSProperties }><img src="dragon_6.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '7' } as React.CSSProperties }><img src="dragon_7.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '8' } as React.CSSProperties }><img src="dragon_8.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '9' } as React.CSSProperties }><img src="dragon_9.jpg" alt="" /></div>
//             <div className="item" style={{ '--position': '10' } as React.CSSProperties }><img src="dragon_10.jpg" alt="" /></div>
//         </div>
//         <div className="content">
//             <h1 data-content="AI GENERATOR">
//                 AI GENERATOR
//             </h1>
//             <div className="author">
//                 <h2>PARTH</h2>
//                 <p><b>BANSAL</b></p>
//                 <p>
//                     One website for solving many problems
//                 </p>
                
//             </div>
//             <div className="model"></div>
//         </div>
//     </div>

//     <style jsx>{`
//        *{
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }
//         body{
//             background-color: #D2D2D2;
//             background-image:
//             repeating-linear-gradient(
//                 to right, transparent 0 100px,
//                 #25283b22 100px 101px
//             ),
//             repeating-linear-gradient(
//                 to bottom, transparent 0 100px,
//                 #25283b22 100px 101px
//             );
//         }
        
//         body::before{
//             position: absolute;
//             width: min(1400px, 90vw);
//             top: 10%;
//             left: 50%;
//             height: 90%;
//             transform: translateX(-50%);
//             content: '';
//             background-image: url(bg.png);
//             background-size: 100%;
//             background-repeat: no-repeat;
//             background-position: top center;
//             pointer-events: none;
//         }
//     `}</style>
//     </Link>
//     </section>
//   );
// }











'use client'

import Link from "next/link";
import React from "react";
import './style.css';
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <section>
      <Link href={'/dashboard'}>
      {/* <Button className="mt-0 md:mt-3 lg:mt-3 ms-[35%] md:ms-[43%] lg:ms-[88%] flex justify-end items-center text-xl md:text-3xl lg:text-xl" variant={'ghost'}>Get Started</Button> */}
      <div className="banner">
        <div className="slider" style={{ '--quantity': '10' } as React.CSSProperties }>
            <div className="item" style={{ '--position': '1' } as React.CSSProperties }><img src="https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg" alt="AI Concept 1" /></div>
            <div className="item" style={{ '--position': '2' } as React.CSSProperties }><img src="https://plus.unsplash.com/premium_photo-1683121710572-7723bd2e235d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="AI Concept 2" /></div>
            <div className="item" style={{ '--position': '3' } as React.CSSProperties }><img src="https://images.unsplash.com/photo-1716637644831-e046c73be197?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="AI Concept 3" /></div>
            <div className="item" style={{ '--position': '4' } as React.CSSProperties }><img src="https://images.unsplash.com/photo-1717444309226-c0809d4b5bde?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="AI Concept 4" /></div>
            <div className="item" style={{ '--position': '5' } as React.CSSProperties }><img src="https://images.unsplash.com/photo-1674027444485-cec3da58eef4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fGFpfGVufDB8fDB8fHww" alt="AI Concept 5" /></div>
            <div className="item" style={{ '--position': '6' } as React.CSSProperties }><img src="https://plus.unsplash.com/premium_photo-1680610653084-6e4886519caf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM3fHxhaXxlbnwwfHwwfHx8MA%3D%3D" alt="AI Concept 6" /></div>
            <div className="item" style={{ '--position': '7' } as React.CSSProperties }><img src="https://images.unsplash.com/photo-1705249190144-19d7b6d28574?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQwfHxhaXxlbnwwfHwwfHx8MA%3D%3D" alt="AI Concept 7" /></div>
            <div className="item" style={{ '--position': '8' } as React.CSSProperties }><img src="https://plus.unsplash.com/premium_photo-1677018816184-724e89485e9c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjUzfHxhaXxlbnwwfHwwfHx8MA%3D%3D" alt="AI Concept 8" /></div>
            <div className="item" style={{ '--position': '9' } as React.CSSProperties }><img src="https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjkwfHxhaXxlbnwwfHwwfHx8MA%3D%3D" alt="AI Concept 9" /></div>
            <div className="item" style={{ '--position': '10' } as React.CSSProperties }><img src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzc4fHxhaXxlbnwwfHwwfHx8MA%3D%3D" alt="AI Concept 10" /></div>
        </div>
        <div className="content">
            <h1 data-content="AI GENERATOR">
                AI GENERATOR
            </h1>
            <div className="author">
                <h2>PARTH</h2>
                <p><b>BANSAL</b></p>
                <p>
                    One website for solving many problems
                </p>
                
            </div>
            <div className="model"></div>
        </div>
    </div>

    <style jsx>{`
       * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            background-color: #D2D2D2;
            background-image:
            repeating-linear-gradient(
                to right, transparent 0 100px,
                #25283b22 100px 101px
            ),
            repeating-linear-gradient(
                to bottom, transparent 0 100px,
                #25283b22 100px 101px
            );
        }
        
        body::before {
            position: absolute;
            width: min(1400px, 90vw);
            top: 10%;
            left: 50%;
            height: 90%;
            transform: translateX(-50%);
            content: '';
            background-image: url(bg.png);
            background-size: 100%;
            background-repeat: no-repeat;
            background-position: top center;
            pointer-events: none;
        }
    `}</style>
    </Link>
    </section>
  );
}

