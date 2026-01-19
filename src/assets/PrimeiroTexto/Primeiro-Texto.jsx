import './Primeiro-Texto.estilos.css'

export function PrimeiroTexto ({TextoPrincipal, Apresentacao, ImgPerfil}){

    return(
        <section className='primeiro-texto'>
            <h1 className='glitch' >{TextoPrincipal}</h1>
            <p className='primeiro-paragrafo'>{Apresentacao}</p>
            <div className='imagem-perfil'>
                <img className='img2' src={ImgPerfil} />
            </div>
        </section>
    )
}

