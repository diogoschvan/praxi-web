import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import style from '@/styles/subscription/Subscription.module.css'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardNumberElement, CardExpiryElement, CardCvcElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { getUser } from '@/pages/api/Register/user'
import { subscription } from '@/pages/api/Payments/Stripe/stripe'
import classNames from 'classnames'
import AlertMessage from '@/components/utilities/AlertMessage'

const stripePublicKey =
    process.env.NEXT_PUBLIC_ENVIROMENT === 'development'
        ? process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY_SANDBOX
        : process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY

const stripeScheduleModule =
    process.env.NEXT_PUBLIC_ENVIROMENT === 'development'
        ? process.env.NEXT_PUBLIC_SCHEDULE_MODULE_SANDBOX
        : process.env.NEXT_PUBLIC_SCHEDULE_MODULE

const stripePromise = loadStripe(stripePublicKey)

function AssinaturaComponent() {
    const [user, setUser] = useState({ name: '', email: '' })
    const [loading, setLoading] = useState(false)
    const stripe = useStripe()
    const elements = useElements()
    const router = useRouter()
    const { query } = router
    const [selectedModule, setSelectedModule] = useState()
    const [alert, setAlert] = useState({ message: '', type: '' })

    useEffect(() => {
        const fetchGetUser = async () => {
            try {
                const userId = localStorage.getItem('user_id')
                const response = await getUser(userId)
                if (response.data) {
                    setUser(response.data)
                }
            } catch (error) {
                console.error('Erro ao buscar usuário:', error)
            }
        }
        fetchGetUser()
    }, [])

    useEffect(() => {
        if (query.mtk) {
            const module = JSON.parse(query.mtk)
            setSelectedModule(module.scheduling)
        }
    }, [query])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!stripe || !elements) {
            console.error('Stripe não carregado.')
            return
        }

        if (!selectedModule) {
            setAlert({ message: 'Módulo não selecionado.', type: 'error' })
            return
        }

        setLoading(true) // Set loading to true when form submission starts

        try {
            const cardElement = elements.getElement(CardNumberElement)
            if (!cardElement) return

            const { token, error } = await stripe.createToken(cardElement)
            if (error) {
                console.error('Erro ao gerar token:', error)
                setAlert({ message: 'Erro ao gerar token.', type: 'error' })
                setLoading(false) // Set loading to false if there's an error
                return
            }

            const data = {
                module: selectedModule,
                user_id: localStorage.getItem('user_id'),
                email: user.email,
                name: user.name,
                card_token: token.id,
                price_id: stripeScheduleModule
            }

            const response = await subscription(data)
            if (response.type === 'success') {
                localStorage.removeItem('end_trial')
                localStorage.setItem('subscription_status', 'active')
                router.push('/agenda')
            }
        } catch (error) {
            console.error('Erro ao processar pagamento:', error)
            setAlert({ message: 'Erro ao processar pagamento.', type: 'error' })
        } finally {
            setLoading(false) // Set loading to false after form submission is complete
        }
    }

    return (
        <div className={style.subscriptionContainer}>
            {alert.message && (
                <AlertMessage
                    message={alert.message}
                    type={alert.type}
                    onClose={() => setAlert({ message: '', type: '' })}
                />
            )}
            {/* Botão de Voltar */}
            <button onClick={() => router.back()} className={style.backButton}>
                ← Voltar
            </button>

            {/* Formulário */}
            <div className={style.formContainer}>
                <div className={style.cardContainer}>
                    <h2>Dados do Cartão</h2>

                    <form onSubmit={handleSubmit} className={style.signupForm}>
                        {/* Nome Completo */}
                        <div className={style.inputGroup}>
                            <label className={style.inputLabel}>Nome Completo</label>
                            <input
                                type="text"
                                value={user.name}
                                onChange={(e) => setUser({ ...user, name: e.target.value })}
                                className={classNames('text', style.inputField)}
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className={style.inputGroup}>
                            <label className={style.inputLabel}>Email</label>
                            <input
                                type="email"
                                value={user.email}
                                onChange={(e) => setUser({ ...user, email: e.target.value })}
                                className={classNames('text', style.inputField)}
                                required
                            />
                        </div>

                        {/* "Cartão de Crédito" Simulado */}
                        <div className={style.cardSimulation}>
                            <label className={style.cardLabel}>Número do Cartão</label>
                            <CardNumberElement className={style.cardInput} />

                            <div className={style.cardSimulationFooter}>
                                <div className={style.cardFooterItem}>
                                    <label className={style.cardLabel}>Validade</label>
                                    <CardExpiryElement className={style.cardInput} />
                                </div>
                                <div className={style.cardFooterItem}>
                                    <label className={style.cardLabel}>CVV</label>
                                    <CardCvcElement className={style.cardInput} />
                                </div>
                            </div>
                        </div>

                        {/* Botão de Assinar */}
                        <button type="submit" className={style.submitButton} disabled={loading}>
                            {loading ? <span className={style.loader}></span> : 'Assinar'}
                        </button>
                    </form>
                </div>

                {/* Resumo da Compra */}
                <div className={style.summaryContainer}>
                    <div className={style.summaryBox}>
                        <h2>Resumo da Compra</h2>
                        <div className={style.summaryItem}>
                            <span>Modulo de Agendamento</span>
                            <span>R$ 79,90</span>
                        </div>
                        <div className={style.separator} />
                        <div className={style.summaryItem}>
                            <span>Total</span>
                            <span>R$ 79,90</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Assinatura() {
    return (
        <Elements stripe={stripePromise}>
            <AssinaturaComponent />
        </Elements>
    )
}
