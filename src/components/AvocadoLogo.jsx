// export const AvocadoLogo = ({ size = 'md', className = '' }) => {
//   const sizes = {
//     sm: 'w-10 h-10',
//     md: 'w-12 h-12',
//     lg: 'w-16 h-16'
//   };

//   return (
//     <div className={`${sizes[size]} ${className} relative`}>
//       <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
//         {/* Avocado shape */}
//         <ellipse cx="50" cy="55" rx="35" ry="40" fill="#2d6a4f" />
//         <ellipse cx="50" cy="55" rx="30" ry="35" fill="#52b788" />
//         {/* Seed */}
//         <circle cx="50" cy="60" r="12" fill="#8B7355" />
//         <circle cx="50" cy="60" r="8" fill="#C4A882" />
//         {/* Stem */}
//         <path d="M50 15 L50 25" stroke="#1b4332" strokeWidth="4" strokeLinecap="round" />
//         {/* Leaves */}
//         <path d="M50 20 Q40 15 35 20" stroke="#2d6a4f" strokeWidth="3" fill="#52b788" />
//         <path d="M50 20 Q60 15 65 20" stroke="#2d6a4f" strokeWidth="3" fill="#52b788" />
//       </svg>
//     </div>
//   );
// };