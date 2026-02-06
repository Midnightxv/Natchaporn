"use client"
import axios from "axios";
import { useEffect, useState } from "react";
function steamPage() {
    const [steam, setSteam] = useState([]);

    useEffect(() => {
        function fetchSteam() {
            axios.get('https://api.steampowered.com/ISteamApps/GetAppList/v2/').then((res) => {
                console.log(res);
                setSteam(res.data.applist.apps);
         } );
        }
        fetchSteam();
    }, [])
    return (
        <div>
        </div>
    )
}
export default steamPage;