"use client";
import { useEffect, useState } from "react";
import { getPending, approveItem, rejectItem } from "@/app/lib/db";

export default function AdminRequests() {
  const [pending, setPending] = useState([]);

  useEffect(() => {
    setPending(getPending());
  }, []);

  const handleApprove = (id) => {
    approveItem(id);
    setPending(getPending());
  };

  const handleReject = (id) => {
    rejectItem(id);
    setPending(getPending());
  };

  if (pending.length === 0)
    return <p className="p-6">No pending requests.</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Pending Item Requests</h1>
      {pending.map((item) => (
        <div key={item.id} className="border p-4 rounded shadow">
          <h2 className="font-semibold">{item.title}</h2>
          <p className="text-sm">{item.description}</p>
          <p className="font-bold">${item.price}</p>

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => handleApprove(item.id)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Approve
            </button>
            <button
              onClick={() => handleReject(item.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
