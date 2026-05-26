import { useState } from "react"

export default function RedactedPane({content}: {content: string}) {
    const [show, setShow] = useState(false);

    return <button className="bg-gray-600 rounded-full cursor-pointer p-2" onClick={() => {
        setShow(!show);
    }}>{
        show ? (
            content
        ) : (
            "Kliknij, aby wyświetlić"
        )
    }</button>
}