// 'use client';

// import React, { useState } from 'react';
// import { ShieldAlert, Sparkles, MapPinned, Activity, CheckCircle2, ArrowRightLeft } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { bloodGroups } from '@/data/bdLocations';

// const compatibilityData = {
//   'A+': { giveTo: ['A+', 'AB+'], receiveFrom: ['A+', 'A-', 'O+', 'O-'] },
//   'A-': { giveTo: ['A+', 'A-', 'AB+', 'AB-'], receiveFrom: ['A-', 'O-'] },
//   'B+': { giveTo: ['B+', 'AB+'], receiveFrom: ['B+', 'B-', 'O+', 'O-'] },
//   'B-': { giveTo: ['B+', 'B-', 'AB+', 'AB-'], receiveFrom: ['B-', 'O-'] },
//   'AB+': { giveTo: ['AB+'], receiveFrom: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
//   'AB-': { giveTo: ['AB+', 'AB-'], receiveFrom: ['A-', 'B-', 'AB-', 'O-'] },
//   'O+': { giveTo: ['O+', 'A+', 'B+', 'AB+'], receiveFrom: ['O+', 'O-'] },
//   'O-': { giveTo: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], receiveFrom: ['O-'] },
// };

// export default function FeaturedSection() {
//   const [selectedGroup, setSelectedGroup] = useState('O+');

//   const features = [
//     {
//       icon: MapPinned,
//       title: 'Upazila-Level Precision',
//       desc: 'Filter active donors down to exact district and upazila levels for fastest emergency arrival.',
//     },
//     {
//       icon: Activity,
//       title: 'Real-Time Donation Tracking',
//       desc: 'Transparent status workflow from pending to in-progress and completed donations.',
//     },
//     {
//       icon: Sparkles,
//       title: 'AI Blood Health Assistant',
//       desc: 'Instant answers on donor eligibility, hemoglobin prep, and post-donation recovery.',
//     },
//     {
//       icon: ShieldAlert,
//       title: 'Verified Community Safety',
//       desc: 'Role-moderated requests ensure genuine hospital cases reach dedicated volunteers.',
//     },
//   ];

//   return (
//     <section className="py-20 bg-slate-50/70 border-y border-slate-100">
//       <div className="container mx-auto px-4 md:px-8 space-y-16">
//         {/* Section Heading */}
//         <div className="text-center max-w-2xl mx-auto space-y-3">
//           <p className="text-xs font-bold uppercase tracking-widest text-rose-600">Why Choose PulseDrop</p>
//           <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
//             Built for Speed, Trust & Saving Lives
//           </h2>
//           <p className="text-slate-600 text-sm sm:text-base">
//             Every feature is crafted to eliminate delays during critical medical emergencies.
//           </p>
//         </div>

//         {/* 4 Equal-Height Feature Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {features.map((item, idx) => {
//             const Icon = item.icon;
//             return (
//               <Card key={idx} className="border-slate-200/80 bg-white hover:border-rose-200 hover:shadow-lg transition-all h-full">
//                 <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
//                   <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
//                     <Icon className="h-6 w-6" />
//                   </div>
//                   <div className="space-y-2">
//                     <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
//                     <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         {/* Interactive Blood Type Compatibility Guide */}
//         <div className="rounded-3xl bg-white border border-rose-100 p-6 sm:p-10 shadow-xl shadow-slate-200/40">
//           <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-100">
//             <div>
//               <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
//                 <ArrowRightLeft className="h-6 w-6 text-rose-600" />
//                 Blood Type Compatibility Explorer
//               </h3>
//               <p className="text-sm text-slate-600 mt-1">
//                 Select a blood group below to check safe donation and receiving matches.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               {bloodGroups.map((group) => (
//                 <button
//                   key={group}
//                   onClick={() => setSelectedGroup(group)}
//                   className={`h-11 w-12 rounded-xl text-sm font-bold transition-all ${
//                     selectedGroup === group
//                       ? 'bg-rose-600 text-white shadow-md shadow-rose-200 scale-105'
//                       : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
//                   }`}
//                 >
//                   {group}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
//             <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-6 space-y-3">
//               <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
//                 Can Donate Blood To
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {compatibilityData[selectedGroup].giveTo.map((bg) => (
//                   <span
//                     key={bg}
//                     className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-sm font-bold text-emerald-800 shadow-sm border border-emerald-200"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-emerald-600" />
//                     {bg}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div className="rounded-2xl bg-rose-50/70 border border-rose-100 p-6 space-y-3">
//               <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
//                 Can Receive Blood From
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {compatibilityData[selectedGroup].receiveFrom.map((bg) => (
//                   <span
//                     key={bg}
//                     className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-sm font-bold text-rose-800 shadow-sm border border-rose-200"
//                   >
//                     <CheckCircle2 className="h-4 w-4 text-rose-600" />
//                     {bg}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Sparkles,
  MapPinned,
  Activity,
  CheckCircle2,
  ArrowRightLeft,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { bloodGroups } from "@/data/bdLocations";

const compatibilityData = {
  "A+": { giveTo: ["A+", "AB+"], receiveFrom: ["A+", "A-", "O+", "O-"] },
  "A-": { giveTo: ["A+", "A-", "AB+", "AB-"], receiveFrom: ["A-", "O-"] },
  "B+": { giveTo: ["B+", "AB+"], receiveFrom: ["B+", "B-", "O+", "O-"] },
  "B-": { giveTo: ["B+", "B-", "AB+", "AB-"], receiveFrom: ["B-", "O-"] },
  "AB+": {
    giveTo: ["AB+"],
    receiveFrom: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  },
  "AB-": { giveTo: ["AB+", "AB-"], receiveFrom: ["A-", "B-", "AB-", "O-"] },
  "O+": { giveTo: ["O+", "A+", "B+", "AB+"], receiveFrom: ["O+", "O-"] },
  "O-": {
    giveTo: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    receiveFrom: ["O-"],
  },
};

export default function FeaturedSection() {
  const [selectedGroup, setSelectedGroup] = useState("O+");

  const features = [
    {
      icon: MapPinned,
      title: "Upazila-Level Precision",
      desc: "Filter active donors down to exact district and upazila levels for fastest emergency arrival.",
    },
    {
      icon: Activity,
      title: "Real-Time Donation Tracking",
      desc: "Transparent status workflow from pending to in-progress and completed donations.",
    },
    {
      icon: Sparkles,
      title: "AI Blood Health Assistant",
      desc: "Instant answers on donor eligibility, hemoglobin prep, and post-donation recovery.",
    },
    {
      icon: ShieldAlert,
      title: "Verified Community Safety",
      desc: "Role-moderated requests ensure genuine hospital cases reach dedicated volunteers.",
    },
  ];
  return (
    <section className="py-20 bg-slate-50/70 border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-8 space-y-16">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Why Choose PulseDrop
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Built for Speed, Trust & Saving Lives
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every feature is crafted to eliminate delays during critical medical
            emergencies.
          </p>
        </div>

        {/* 4 Equal-Height Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card
                key={idx}
                className="border-slate-200/80 bg-white hover:border-rose-200 hover:shadow-lg transition-all h-full"
              >
                <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Interactive Blood Type Compatibility Guide */}
        <div className="rounded-3xl bg-white border border-rose-100 p-6 sm:p-10 shadow-xl shadow-slate-200/40 dark:shadow-none">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <ArrowRightLeft className="h-6 w-6 text-rose-600" />
                Blood Type Compatibility Explorer
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Select a blood group below to check safe donation and receiving
                matches.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {bloodGroups.map((group) => (
                <button
                  key={group}
                  onClick={() => setSelectedGroup(group)}
                  className={`h-11 w-12 rounded-xl text-sm font-bold transition-all ${
                    selectedGroup === group
                      ? "bg-rose-600 text-white shadow-md shadow-rose-200 dark:shadow-none scale-105"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950 hover:text-rose-600"
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Can Donate Blood To
              </p>
              <div className="flex flex-wrap gap-2">
                {compatibilityData[selectedGroup].giveTo.map((bg) => (
                  <span
                    key={bg}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-800 px-3.5 py-1.5 text-sm font-bold text-emerald-800 dark:text-emerald-300 shadow-sm border border-emerald-200 dark:border-emerald-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    {bg}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                Can Receive Blood From
              </p>
              <div className="flex flex-wrap gap-2">
                {compatibilityData[selectedGroup].receiveFrom.map((bg) => (
                  <span
                    key={bg}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-800 px-3.5 py-1.5 text-sm font-bold text-rose-800 dark:text-rose-300 shadow-sm border border-rose-200 dark:border-rose-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    {bg}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
