import { Outlet, Link } from "react-router-dom"

export default function Layout() {

  return (
    <>
        <p className="text-3xl font-medium">Layout Page</p>
        <Link to="dashboard">Go to dashboard</Link>
        <Outlet />
    </>
  )
}
