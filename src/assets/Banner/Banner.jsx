import './Banner.estilos.css'

export function Banner({texto1, texto2, imagem, alt}) {
    return (
        <section className='ancoras'>
            <a className='pagina-inicial'>
            {texto1}
            </a>
            <a className='projetos-ancora'>
            {texto2}
            </a>
            <img className='banner-cabecalho'
            src={imagem}
            alt={alt}
            />
        </section>

    )
}

