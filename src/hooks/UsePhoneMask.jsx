import { useState } from 'react'

export default function usePhoneMask() {
    const [phone, setPhone] = useState('')

    const handlePhoneChange = (e) => {
        let value = e.target.value.replace(/\D/g, '') // Remove tudo que não for número

        // Aplica a máscara (99) 99999-9999
        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3')
        } else if (value.length > 6) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3')
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2')
        } else if (value.length > 0) {
            value = value.replace(/^(\d{0,2})/, '($1)')
        } else {
            value = ''
        }

        setPhone(value)
    }

    return { phone, handlePhoneChange }
}
