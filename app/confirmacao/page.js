"use client";

import { useEffect, useState } from "react";

export default function Confirmacao(){

    const [foto,setFoto]=useState("");

    useEffect(()=>{

        setFoto(

            sessionStorage.getItem("foto")

        );

    },[]);

    return(

        <main
        style={{
            background:"#0057A8",
            minHeight:"100vh",
            display:"flex",
            justifyContent:"center",
            alignItems:"center"
        }}
        >

        <div
        style={{
            background:"#fff",
            padding:30,
            borderRadius:20,
            width:700
        }}
        >

        <h1>

        Upload concluído

        </h1>

        {

            foto &&

            <img

            src={foto}

            style={{

                width:"100%",

                marginTop:20,

                borderRadius:20

            }}

            />

        }

        <p>

        A imagem já está no Supabase.

        </p>

        </div>

        </main>

    );

}