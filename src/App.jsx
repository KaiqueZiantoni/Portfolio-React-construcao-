import './App.css'
import {Banner}  from './assets/Banner/Banner'
import { BotosRedesSociais } from './assets/BotosRedesSociais/botosredessociais'
import { PrimeiroTexto } from './assets/PrimeiroTexto/Primeiro-Texto'
import { LanguageProvider, useLanguage } from './LanguageContext'


function PortifolioContent() {
  const {texts, toggleLanguage} = useLanguage();

  return (
    <>
      <header>
       <div className='botao-idiomas'>
        <button className ='btn-lang'onClick={toggleLanguage}>
          <img className='imagem-troca'src={texts.flag}/>
        </button>
       </div>
        <Banner
          texto1={texts.navHome}
          texto2={texts.navProjects}
          imagem={"/projeto.jpeg"}
          alt={texts.bannerAlt} />
      </header>
      <main >
        <PrimeiroTexto
          TextoPrincipal={texts.greeting}
          Apresentacao={texts.bio}
          ImgPerfil={'/perfil.jpeg'}/>
          
      <BotosRedesSociais
        GitHub="https://github.com/KaiqueZiantoni"
        Linkedin="https://linkedin.com/in/KaiqueZiantoni"
        Instagram="https://instagram.com/KaiqueZiantoni" />
    </main >
    </>
  )
}

function App(){
  return(
    <LanguageProvider>
      <PortifolioContent/>
    </LanguageProvider>
  )
}

export default App
