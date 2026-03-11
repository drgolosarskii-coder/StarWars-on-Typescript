import type { PageName } from '../utils/constants.ts'
import Button from "./ui/Button.tsx";
import { NavLink } from "react-router";

type NavItemProps = {
  itemTitle: PageName
}

const NavItem = ({ itemTitle }: NavItemProps) => {
  return (
      <NavLink to={`/${itemTitle.toLocaleLowerCase()}`}>
        <Button>{itemTitle}</Button>
      </NavLink>

  )
}

export default NavItem
