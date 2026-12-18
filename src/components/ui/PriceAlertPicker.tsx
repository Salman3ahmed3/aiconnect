"use client";

import { useState } from "react";
import { AirportInput } from "../search/AirportInput";
import { AlertForm } from "./PriceAlertDialog";

export function PriceAlertPicker() {
  const [from, setFrom] = useState("LHE");
  const [to, setTo] = useState("DXB");
  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold">Create a price alert</h2>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <AirportInput label="From" value={from} onChange={setFrom} />
        <AirportInput label="To" value={to} onChange={setTo} icon="to" />
      </div>
      <AlertForm key={`${from}-${to}`} from={from} to={to} />
    </div>
  );
}
