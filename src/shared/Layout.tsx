import { Outlet } from "react-router-dom"
import { PersistentDrawerLeft } from "."

export const Layout = () => {
  return (
    <div>
        <PersistentDrawerLeft>
          <Outlet/>
        </PersistentDrawerLeft>
    </div>
  )
}
