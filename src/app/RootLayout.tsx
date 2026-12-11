import { Suspense } from "react"
import { Link, NavLink, Outlet, useNavigation } from "react-router"
import { cn } from "cn"
import { UserMenu, useAuthStore } from "@/features/auth"
import { LoanCount } from "@/features/loans"
import { ThemeToggle } from "@/features/theme"
import { Spinner } from "@/shared/ui/Spinner"

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn("text-sm hover:underline", isActive ? "font-bold underline" : "text-muted-foreground")

export function RootLayout() {
  const navigation = useNavigation()
  const user = useAuthStore((state) => state.user)

  return (
    <>
      <div className="h-0.5">
        {navigation.state === "loading" && <div className="h-0.5 bg-primary" />}
      </div>
      <header className="flex flex-wrap items-center gap-4 border-b px-4 py-3">
        <Link to="/" className="text-lg font-bold">
          Médiathèque
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/catalogue" className={navClass}>
            Catalogue
          </NavLink>
          {user && (
            <NavLink to="/emprunts" className={navClass}>
              Mes emprunts
            </NavLink>
          )}
          {user && <LoanCount userId={user.id} />}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navClass}>
              Administration
            </NavLink>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}
