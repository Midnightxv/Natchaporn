'use client';
import { useState } from "react";

function countPage() {
    const [count, setcount] = useState(1)
    return <div>
        <div className="text-center mt-5 p-3">
            <h1 className="text-center text-3xl">บทเรียนที่2 State ของการเพิ่มลดตัวเลข</h1>
        </div>
        <div className="text-center mt-5">
            <h1 className="text=center text-6xl">{count}</h1>
        </div>
        <div className="flex justify-center ml-5">
            <button className="p-8 text-2xl bg-green-500 rounded-lg cursor-pointer" onClick={() => setcount(count+1)}>เพิ่ม</button>
              <button className="p-8 text-2xl bg-red-500 rounded-lg cursor-pointer" onClick={() => setcount(count-1)}>ลด</button>
        </div>
    </div>
}

export default countPage;