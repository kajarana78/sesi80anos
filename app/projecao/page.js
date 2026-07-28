"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Projecao() {

    const [fotos, setFotos] = useState([]);

    async function carregar() {

        const { data, error } = await supabase
            .from("visitantes")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {

            console.log(error);
            return;

        }

        setFotos(data);

    }

    useEffect(() => {

        carregar();

        const timer = setInterval(carregar,2000);

        return ()=>clearInterval(timer);

    },[]);

    return (

        <main
        style={{
            background:"#111",
            minHeight:"100vh",
            padding:30
        }}
        >

        <h1
        style={{
            color:"#fff",
            marginBottom:30
        }}
        >

        Você faz parte dessa história.

        </h1>

        <div
        style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fill,250px)",
            gap:20
        }}
        >

        {

            fotos.map((item)=>(

                <img

                    key={item.id}

                    src={item.foto}

                    style={{
                        width:250,
                        height:250,
                        objectFit:"cover",
                        borderRadius:12
                    }}

                />

            ))

        }

        </div>

        </main>

    );

}