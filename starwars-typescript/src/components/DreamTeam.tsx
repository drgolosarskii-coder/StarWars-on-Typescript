import Friend from "./Friend.tsx";
import {friends} from "../utils/constants.ts";
import {useContext} from "react";
import {ChangePageContext} from "../utils/context.ts";

const DreamTeam = () => {
    return (
        const {hero} = useContext(ChangePageContext)
        <section className="float-right w-1/2 border rounded-b-3xl grid grid-cols-3 gap-1 mt-2 ml-2">
            <h2 className="col-span-3 text-center text-2xl">Dream team</h2>
    {friends.filter(friend => friend !== hero).map((friend, i) => ())}
        </section>
    )
}

export default DreamTeam;