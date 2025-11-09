// "use client";

// import React, { useState } from "react";
// import { Plus } from "lucide-react"; // or use any other icon library
// import { DeliveryArea } from "@/utils/deliveryData";

// const suburbs = [
//   "Aluthgama", "Ambalangoda", "Anuradhapura", "Athurugiriya",
//   "Attidiya", "Avissawella", "Bandaragama", "Battaramulla",
//   "Beruwala", "Biyagama", "Boralesgamuwa", "Chilaw",
//   "Colombo", "Dehiwala", "Divulapitiya", "Eheliyagoda",
// ];

// const SuburbList = () => {
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredSuburbs = suburbs.filter((suburb) =>
//     suburb.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="px-4 py-6 max-w-7xl mx-auto">
//       <div className="flex items-center mb-6 gap-2">
//         <input
//           type="text"
//           placeholder="Search for a suburb"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-bl-2xl rounded-tr-2xl"
//         />
//         <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 transition-all rounded-bl-2xl rounded-tr-2xl">
//           Search
//         </button>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {filteredSuburbs.map((suburb, index) => (
//           <div
//             key={index}
//             className="border-2 border-green-600 p-4 flex justify-between items-center hover:shadow-md transition-all rounded-bl-2xl rounded-tr-2xl cursor-pointer"
//           >
//             <span className="flex gap-2 justify-center items-center">{suburb} - <p className="text-xs">Mon / Wed / Fri</p></span>
//             <Plus size={20} className="text-green-600" />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SuburbList;

// "use client";

// import React, { useState } from "react";
// import { Plus } from "lucide-react";
// import { deliveryAreas } from "@/utils/deliveryData";
// import { AnimatePresence, motion } from "framer-motion";

// const SuburbList = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [expandedArea, setExpandedArea] = useState<number | null>(null);

//   const handleToggle = (id: number) => {
//     setExpandedArea((prev) => (prev === id ? null : id));
//   };

//   const filteredAreas = deliveryAreas.filter((area) =>
//     area.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="px-4 py-6 max-w-7xl mx-auto">
//       {/* Search Bar */}
//       <div className="flex items-center mb-6 gap-2">
//         <input
//           type="text"
//           placeholder="Search for a suburb"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-bl-2xl rounded-tr-2xl"
//         />
//         <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 transition-all rounded-bl-2xl rounded-tr-2xl">
//           Search
//         </button>
//       </div>

//       {/* Delivery Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {filteredAreas.map((area) => (
//           <div
//             key={area.id}
//             onClick={() => handleToggle(area.id)}
//             className="border-2 border-green-600 p-4 rounded-bl-2xl rounded-tr-2xl transition-all cursor-pointer hover:shadow-md"
//           >
//             {/* Header */}
//             <div className="flex justify-between items-center mb-2">
//               <div className="flex flex-col">
//                 <span className="font-semibold">{area.name}</span>
//                 <span className="text-xs text-gray-600">
//                   {area.dates.join(" / ")}
//                 </span>
//               </div>
//               <Plus size={20} className="text-green-600" />
//             </div>

//             {/* Animated Dropdown */}
//             <AnimatePresence initial={false}>
//               {expandedArea === area.id && (
//                 <motion.ul
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   exit={{ opacity: 0, height: 0 }}
//                   transition={{ duration: 0.3, ease: "easeInOut" }}
//                   className="mt-2 border-t pt-2 text-sm text-gray-700 space-y-1 overflow-hidden"
//                 >
//                   {area.subLocations.map((loc, idx) => (
//                     <li key={idx}>{loc}</li>
//                   ))}
//                 </motion.ul>
//               )}
//             </AnimatePresence>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SuburbList;

// "use client";

// import React, { useEffect, useState } from "react";
// import { Plus } from "lucide-react";
// import { deliveryAreas } from "@/utils/deliveryData";
// import { AnimatePresence, motion } from "framer-motion";

// const SuburbList = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [expandedArea, setExpandedArea] = useState<number | null>(null);

//   // Filter logic supports both suburb and subLocation
//   const filteredAreas = deliveryAreas.filter((area) => {
//     const term = searchTerm.toLowerCase();
//     return (
//       area.name.toLowerCase().includes(term) ||
//       area.subLocations.some((loc) => loc.toLowerCase().includes(term))
//     );
//   });

//   // Auto-expand when search narrows to one item
//   useEffect(() => {
//     if (searchTerm && filteredAreas.length === 1) {
//       setExpandedArea(filteredAreas[0].id);
//     } else {
//       setExpandedArea(null);
//     }
//   }, [searchTerm, filteredAreas]);

//   return (
//     <div className="px-4 py-6 max-w-7xl mx-auto">
//       {/* Search Bar */}
//       <div className="flex items-center mb-6 gap-2">
//         <input
//           type="text"
//           placeholder="Search for a suburb or sub-location"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-bl-2xl rounded-tr-2xl"
//         />
//         <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 transition-all rounded-bl-2xl rounded-tr-2xl">
//           Search
//         </button>
//       </div>

//       {/* Delivery Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {filteredAreas.map((area) => (
//           <div
//             key={area.id}
//             onClick={() => setExpandedArea(area.id === expandedArea ? null : area.id)}
//             className="border-2 border-green-600 p-4 rounded-bl-2xl rounded-tr-2xl transition-all cursor-pointer hover:shadow-md"
//           >
//             {/* Header */}
//             <div className="flex justify-between items-center mb-2">
//               <div className="flex flex-col">
//                 <span className="font-semibold">{area.name}</span>
//                 <span className="text-xs text-gray-600">
//                   {area.dates.join(" / ")}
//                 </span>
//               </div>
//               <Plus size={20} className="text-green-600" />
//             </div>

//             {/* Animated Dropdown */}
//             <AnimatePresence initial={false}>
//               {expandedArea === area.id && (
//                 <motion.ul
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   exit={{ opacity: 0, height: 0 }}
//                   transition={{ duration: 0.3, ease: "easeInOut" }}
//                   className="mt-2 border-t pt-2 text-sm text-gray-700 space-y-1 overflow-hidden"
//                 >
//                   {area.subLocations.map((loc, idx) => (
//                     <li key={idx}>{loc}</li>
//                   ))}
//                 </motion.ul>
//               )}
//             </AnimatePresence>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SuburbList;

"use client";

import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { deliveryAreas } from "@/utils/deliveryData";
import { AnimatePresence, motion } from "framer-motion";

const SuburbList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedArea, setExpandedArea] = useState<number | null>(null);

  const filteredAreas = deliveryAreas.filter((area) => {
    const term = searchTerm.toLowerCase();
    return (
      area.name.toLowerCase().includes(term) ||
      area.subLocations.some((loc) => loc.toLowerCase().includes(term))
    );
  });

  // Auto-expand if there's exactly one filtered suburb
  useEffect(() => {
    if (searchTerm && filteredAreas.length === 1) {
      setExpandedArea(filteredAreas[0].id);
    }
  }, [searchTerm, filteredAreas]);

  const handleToggle = (id: number) => {
    setExpandedArea((prev) => (prev === id ? null : id));
  };

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      {/* Search Bar */}
      <div className="flex items-center mb-6 gap-2">
        <input
          type="text"
          placeholder="Search for a suburb or sub-location"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-bl-2xl rounded-tr-2xl"
        />
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 transition-all rounded-bl-2xl rounded-tr-2xl">
          Search
        </button>
      </div>

      {/* Delivery Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAreas.map((area) => (
          <div
            key={area.id}
            onClick={() => handleToggle(area.id)}
            className="border-2 border-green-600 p-4 rounded-bl-2xl rounded-tr-2xl transition-all cursor-pointer hover:shadow-md"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
              <div className="flex flex-col">
                <span className="font-semibold">{area.name}</span>
                <span className="text-xs text-gray-600">
                  {area.dates.join(" / ")}
                </span>
              </div>
              <Plus size={20} className="text-green-600" />
            </div>

            {/* Animated Dropdown */}
            <AnimatePresence initial={false}>
              {expandedArea === area.id && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="mt-2 border-t pt-2 text-sm text-gray-700 space-y-1 overflow-hidden"
                >
                  {area.subLocations.map((loc, idx) => (
                    <li key={idx}>{loc}</li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuburbList;
