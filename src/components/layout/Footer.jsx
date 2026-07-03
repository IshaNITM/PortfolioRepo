import { footer, personalInfo } from '../../data/portfolioData'

export function Footer() {
  return (
    <footer>
      <span className="hand">{footer.tagline}</span>
      © {new Date().getFullYear()} {personalInfo.name}
    </footer>
  )
}
