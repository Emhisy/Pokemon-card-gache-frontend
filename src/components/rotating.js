// import React, { useState } from 'react';

// const RotatingCard = () => {
//     const [fromTop, setFromTop] = useState(0);
//     const [fromLeft, setFromLeft] = useState(0);
//     const [x, setX] = useState('0%');
//     const [y, setY] = useState('0%');
//     const [bgX, setBgX] = useState('0%');
//     const [bgY, setBgY] = useState('0%');
//     const [rX, setRX] = useState('0deg');
//     const [rY, setRY] = useState('0deg');
//     const [pointerFromCenter, setPointerFromCenter] = useState('0');
//     // const [transition, setTransition] = useState('transform 0.4s ease-out');
//     // const [transform, setTransform] = useState(`rotateX(0deg) rotateY(0deg)`);

//     const handleMouseMove = (e) => {
//         const card = e.currentTarget;
//         const box = card.getBoundingClientRect();
//         const w = card.clientWidth;
//         const h = card.clientHeight;

//         let fromLeft = e.clientX - box.left;
//         let X = fromLeft / w;
//         let rX = -(X - 0.5) * 54;
//         let bgX = 40 + 20 * X;

//         let fromTop = e.clientY - box.top;
//         let Y = fromTop / h;
//         let rY = (Y - 0.5) * 54;
//         let bgY = 40 + 20 * Y;

//         setFromLeft(fromLeft);
//         setFromTop(fromTop);
//         setX(X);
//         setY(Y);
//         setRX(rX + 'deg');
//         setRY(rY + 'deg');
//         setBgX(bgX);
//         setBgY(bgY);

//         const centerX = box.width / 2;
//         const centerY = box.height / 2;

//         setPointerFromCenter(
//             (
//                 (Math.abs(centerX - fromLeft) / centerX +
//                     Math.abs(centerY - fromTop) / centerY) /
//                 2
//             ).toFixed(2)
//         );
//         // setTransition('');
//         setTransform(
//             `rotateX(${rY.toFixed(2) + 'deg'}) rotateY(${
//                 rX.toFixed(2) + 'deg'
//             })`
//         );
//         console.log(transform);
//     };

//     const handleMouseLeave = () => {
//         setTimeout(() => {
//             setFromLeft(0);
//             setFromTop(0);
//             setX('0%');
//             setY('0%');
//             setRX('0deg');
//             setRY('0deg');
//             setBgX('0%');
//             setBgY('0%');
//             setPointerFromCenter('0');
//             // setTransition('transform 0.4s ease-out');
//         }, 1000);
//     };

//     return (
//         <div
//             className=""
//             style={{
//                 '--x': x,
//                 '--y': y,
//                 '--r-x': rX,
//                 '--r-y': rY,
//                 '--bg-x': x,
//                 '--bg-y': y,
//                 '--pointer-from-top': fromTop,
//                 '--pointer-from-left': fromLeft,
//                 '--pointer-from-center': pointerFromCenter,
//             }}
//         >
//             <div
//                 className="card__3d rounded-lg "
//                 onMouseMove={handleMouseMove}
//                 onMouseLeave={handleMouseLeave}
//             >
//                 <div className="">Hover me</div>
//             </div>
//         </div>
//     );
// };

// export default RotatingCard;
