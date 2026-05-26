import RedactedPane from "./RedactedPane";

export default function Contact({icon, link, content, redacted}: {icon: string, link?: string, content: string, redacted?: boolean}) {
    return (
        <div className="flex m-5">
            <div className="flex align-center">
                <i className={`p-2 bi bi-${icon}`}></i>
            </div>
            {link === "" ? (
                <div className="ml-2">{
                    redacted ? (
                        <RedactedPane content={content} />
                    ) : (
                        content
                    )
                }</div>
            ) : (
                <a className="ml-2 p-2" href={link} target="_blank">{
                    redacted ? (
                        <RedactedPane content={content} />
                    ) : (
                        content
                    )
                }</a>
            )}
        </div>
    )
}