import { useContext } from 'react'
import { ChangePageContext } from '../utils/context.ts'
import type { PageName } from '../utils/constants.ts'

type NavItemProps = {
  itemTitle: PageName
}

const NavItem = ({ itemTitle }: NavItemProps) => {
  const { setPage } = useContext(ChangePageContext)

  return (
    <div
      onClick={() => setPage(itemTitle)}
      className="cursor-pointer rounded-md border bg-danger px-3 hover:bg-red-400 hover:text-white"
    >
      {itemTitle}
    </div>
  )
}

export default NavItem
