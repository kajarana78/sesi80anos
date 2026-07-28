"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function CameraPage() {

    const router = useRouter();

    const inputRef = useRef(null);

    const [imagem, setImagem] = useState(null);
    const [arquivo, setArquivo] = useState(null);
    const [enviando, setEnviando] = useState(false);

    async function escolherArquivo(e) {

        const file = e.target.files[0];

        if (!file) return;

        setArquivo(file);

        const reader = new FileReader();

        reader.onload = () => {

            setImagem(reader.result);

        };

        reader.readAsDataURL(file);

    }

    async function enviar() {

        if (!arquivo) {

            alert("Escolha uma foto.");

            return;

        }

        setEnviando(true);

        try {

            const nome = sessionStorage.getItem("nome") || "";
            const telefone = sessionStorage.getItem("telefone") || "";

            const extensao = arquivo.name.split(".").pop();

            const nomeArquivo =
                crypto.randomUUID() + "." + extensao;

            //--------------------------------------
            // UPLOAD
            //--------------------------------------

            const { error: erroUpload } =
                await supabase.storage

                .from("visitantes")

                .upload(

                    nomeArquivo,

                    arquivo,

                    {

                        cacheControl: "3600",

                        upsert: false

                    }

                );

            if (erroUpload) throw erroUpload;

            //--------------------------------------
            // URL PUBLICA
            //--------------------------------------

            const { data } = supabase.storage

                .from("visitantes")

                .getPublicUrl(nomeArquivo);

            const urlFoto = data.publicUrl;

            //--------------------------------------
            // SALVA URL PARA CONFIRMAÇÃO
            //--------------------------------------

            sessionStorage.setItem(

                "foto",

                urlFoto

            );

            //--------------------------------------
            // INSERE NO BANCO
            //--------------------------------------

            const { error: erroBanco } =

                await supabase

                    .from("visitantes")

                    .insert([

                        {

                            nome,

                            telefone,

                            foto: urlFoto

                        }

                    ]);

            if (erroBanco) throw erroBanco;

            //--------------------------------------

            router.push("/confirmacao");

        }

        catch (err) {

            console.log(err);

            alert(err.message);

        }

        finally {

            setEnviando(false);

        }

    }

    return (

        <main
            style={{
                minHeight: "100vh",
                background: "#0057A8",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 30
            }}
        >

            <div
                style={{
                    width: 700,
                    maxWidth: "100%",
                    background: "#fff",
                    borderRadius: 20,
                    padding: 30
                }}
            >

                <h1>ETAPA 2 DE 3</h1>

                <div
                    style={{
                        height: 420,
                        background: "#ddd",
                        borderRadius: 20,
                        overflow: "hidden",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop: 20
                    }}
                >

                    {

                        imagem ?

                            <img

                                src={imagem}

                                style={{

                                    width: "100%",

                                    height: "100%",

                                    objectFit: "cover"

                                }}

                            />

                            :

                            <h2>Nenhuma foto.</h2>

                    }

                </div>

                <input

                    ref={inputRef}

                    type="file"

                    accept="image/*"

                    capture="user"

                    hidden

                    onChange={escolherArquivo}

                />

                <button

                    style={botao}

                    onClick={() => inputRef.current.click()}

                >

                    Escolher Foto

                </button>

                {

                    imagem &&

                    <button

                        style={botaoAzul}

                        onClick={enviar}

                        disabled={enviando}

                    >

                        {

                            enviando

                                ? "Enviando..."

                                : "Enviar"

                        }

                    </button>

                }

            </div>

        </main>

    );

}

const botao = {

    width: "100%",
    padding: 18,
    marginTop: 20,
    fontSize: 22

};

const botaoAzul = {

    ...botao,

    background: "#0057A8",

    color: "#fff",

    border: 0

};