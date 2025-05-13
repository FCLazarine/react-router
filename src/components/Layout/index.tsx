import "./styles.css"

import { Outlet } from "react-router"

export function Layout() {
  return (
    <div>
      <header className="user">
        <p>Ola, Fernando</p>
      </header>
      <Outlet />
      <footer>
        <span className="copyrights">Todo os direitos reservados</span>
      </footer>
    </div>
  )
}