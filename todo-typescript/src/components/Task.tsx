import {useRef, useState} from "react";

interface Props {
    children: string,
    index: number,
    remove: (index: number) => void,
    edit: (index: number, str: string) => void,
}

const Task = ({children, index, remove, edit}: Props) => {
    const [isEditing, setIsEditing] = useState(false);
    const textId = useRef<HTMLTextAreaElement>(null);

    const handleClickEdit = () => {
        setIsEditing(true);
    }
    const handleClickDelete = () => {
        remove(index)
    }
    const handleClickSave = () => {
        edit(index, textId.current!.value)
        setIsEditing(false);
    }
    if (isEditing) {
        return (
            <div className={`box`}>
                <textarea ref={textId} defaultValue={`children`}></textarea>
                <button onClick={handleClickSave} className={`btn success`}>Save</button>

            </div>
        )
    } else {
        return (
            <div className={`box`}>
                <div>{children}</div>
                <button onClick={handleClickEdit} className={`btn light`}>Edit</button>
                <button onClick={handleClickDelete} className={`btn red`}>Delete</button>
            </div>
        )
    }
}

export default Task;