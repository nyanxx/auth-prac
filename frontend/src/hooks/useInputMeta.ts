import { useState } from "react"
type InputMeta = {
    value: string
    isValid: boolean
    isFocused: boolean
    setFocus: React.Dispatch<React.SetStateAction<boolean>>
    setValue: React.Dispatch<React.SetStateAction<string>>
}

export const useInputMeta = (type: "email" | "password" | "username"): InputMeta => {
    const [value, setValue] = useState("")
    const [inputFocus, setInputFocus] = useState(false)

    const regexs = [
        {
            type: "email",
            regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/
        },
        {
            type: "username",
            regex: /^[a-zA-Z][a-zA-Z0-9-_]{3,23}$/
        },
        {
            type: "password",
            regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/
        }
    ]

    const TYPE = regexs.find(t => t.type === type)!
    const isValid = TYPE.regex.test(value)
    return { value, isValid, isFocused: inputFocus, setFocus: setInputFocus, setValue }
}
