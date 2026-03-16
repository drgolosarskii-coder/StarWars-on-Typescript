import Button from "./ui/Button.tsx";
import { NavLink } from "react-router";
import {useContext} from "react";
import {ChangePageContext} from "../utils/context.ts";

const NavItem = ({ itemTitle }) => {
    const {hero} = useContext(ChangePageContext)
  return (
      <NavLink to={`/${itemTitle.toLocaleLowerCase()/${hero}}`}>
        <Button>{itemTitle}</Button>
      </NavLink>

  )
}

export default NavItem
