import { CheckCircle, XCircle } from "lucide-react"

type Props = {
    result: {
        data?: {
            message?: string
        }
        serverError?: string,
        validationErrors?: Record<string, string[] | undefined>,
    }
}

const MessageBox = ({
    type,
    content,

}: {
    type: 'success' | 'error',
    content: string | React.ReactNode,
}) => {
    return (
        <div className={`bg-accent px-4 py-2 my-2 rounded-lg ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            {type === 'success' ?
                <CheckCircle className="w-4 h-4" />
                : <XCircle className="w-4 h-4" />} {content}
        </div>
    )
}

function showValidationErrors(validationErrors: Record<string, string[] | undefined>): React.ReactNode {
    return Object.keys(validationErrors).map(key =>
    (
        <p key={key}>
            <span className="font-bold">{key}</span>: {validationErrors[key as keyof typeof validationErrors]}
        </p>
    ))
}

export function DisplayServerActionResponse({ result }: Props) {
    // console.log("DisplayServerActionResponse", result)
    const {
        data,
        serverError,
        validationErrors,
    } = result


    return (
        <>
            {data?.message && <MessageBox type="success" content={`Success: ${data.message}`} />}

            {serverError && <MessageBox type="error" content={serverError} />}

            {validationErrors && <MessageBox type="error"
                content={showValidationErrors(validationErrors)} />}
        </>
    )
}