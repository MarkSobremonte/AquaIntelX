"use client";

import React from "react";
import { FiDroplet } from "react-icons/fi"; 
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
} from "recharts";

const data = [
  { name: "1", ph: 0},
  { name: "2", ph: 0 },
  { name: "3", ph: 0 },
  { name: "4", ph: 0 },
  { name: "5", ph: 0 },
  { name: "6", ph: 0 },
  { name: "7", ph: 0 },
];

export const ActivityGraph = () => {
  return (
    <div className="col-span-8 overflow-hidden rounded border border-stone-300">
      <div className="p-4">
        <h3 className="flex items-center gap-1.5 font-medium">
          <FiDroplet className="text-blue-500" /> PH Level
        </h3>
      </div>

      <div className="h-64 px-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0, }} >
            <CartesianGrid stroke="#e4e4e7" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} className="text-xs font-bold"/>
            <YAxis className="text-xs font-bold" axisLine={false} tickLine={false} domain={[0, 14]} ticks={[0, 7, 14]} />
            <Tooltip wrapperClassName="text-sm rounded border-stone-200" labelClassName="text-xs text-stone-500" />
            <Line type="monotone" dataKey="ph" stroke="#5b21b6" strokeWidth={2}dot={{ r: 4 }}activeDot={{ r: 6 }}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};