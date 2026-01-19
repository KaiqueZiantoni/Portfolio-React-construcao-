import './botosRedesSociais.estilos.css'

export function BotosRedesSociais({GitHub, Linkedin, Instagram}) {
  return (
    <nav className="social-links">
      <ul>
        <li><a href={GitHub} target='_blank'>GitHub</a></li>
        <li><a href={Linkedin}target='_blank'>LinkedIn</a></li>
        <li><a href={Instagram}target='_blank'>Instagram</a></li>
      </ul>
    </nav>

  )
}