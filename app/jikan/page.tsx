"use client"
import axios from "axios";
import { useEffect, useState } from "react";

function jikanPage(){
    const [animations, setAnimations] = useState([]);

    useEffect(() => {
        function fetchAnimations() {
            axios.get('https://api.jikan.moe/v4/anime').then((res) => {
                console.log(res);
                setAnimations(res.data.data);
         } );
        }
        fetchAnimations();
    }, [])
    return (
    <div>
        <br></br>
        <h1 className="text-4xl text-center mY-5">รายการอนิเมะ jikan</h1>
        <br></br>
        <div className="grid grid-cols-4 gap-4">
            {animations.map((item: any) => {
                return(
                    <div key={item.title}className="bg-white p-4 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-center text-black">{item.title}</h2>
                        <img src={item.images.jpg.image_url} alt={item.title} className="w-full h-64 object-cover rounded-md mt-2" />
                    </div>
                );
            })}
       
    </div>
    </div>
    )}
export default jikanPage;