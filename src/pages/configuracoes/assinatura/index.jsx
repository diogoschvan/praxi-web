import { React, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import style from '@/styles/settings/subscription/SubscriptionPage.module.css'
import { getSubscription, cancelSubscription } from '@/pages/api/Payments/Stripe/stripe'

const checkTrialPeriod = (end_trial) => {
    const isExperimentalPeriod = end_trial !== undefined
    const isExperimentalPeriodEnded = isExperimentalPeriod ? new Date() > new Date(end_trial) : false
    const remainingDays = isExperimentalPeriod ? Math.ceil((new Date(end_trial) - new Date()) / (1000 * 60 * 60 * 24)) : 0
    return { isExperimentalPeriod, isExperimentalPeriodEnded, remainingDays }
}

const calculateNextBillingDate = (startDate) => {
    const start = new Date(startDate)
    const nextBilling = new Date(start)
    nextBilling.setMonth(start.getMonth() + 1)
    if (nextBilling.getDate() !== start.getDate()) {
        nextBilling.setDate(0)
    }
    return nextBilling.toLocaleDateString('pt-BR')
}

const SubscriptionPage = () => {
    const [nextBillingDate, setNextBillingDate] = useState('')
    const plan = 'Modulo de Agendamento'
    const { isExperimentalPeriod, isExperimentalPeriodEnded, remainingDays } = checkTrialPeriod(localStorage.getItem('end_trial'))

    const fetchSubscription = async (subscriptionId) => {
        const response = await getSubscription(subscriptionId)
        // setNextBillingDate(calculateNextBillingDate(response.data.start_date))
    }

    const fetchCancelSubscription = async (userId) => {
        const response = await cancelSubscription(userId)
        if (response.type == 'success') {
            localStorage.setItem('subscription_status', 'canceled')
            router.push('/planos?status=canceled')
        }
    }

    const router = useRouter()

    const handleChoosePlan = () => {
        router.push('/planos')
    }

    const handleCancelSubscription = () => {
        fetchCancelSubscription(localStorage.getItem('user_id'))
    }

    useEffect(() => {
        if (localStorage.getItem('subscription_id')) {
            fetchSubscription(localStorage.getItem('subscription_id'))
        }
    }, [])

    return (
        <div className={style.container}>
            <div className={`width100 flexColumnCenterGap20 ${style.subscriptionContainer}`}>
                {isExperimentalPeriod && !isExperimentalPeriodEnded ? (
                    <>
                        {/* Banner para período de teste */}
                        <div className={`${style.trialBanner} width100 flexCenter`}>
                            <h2 className="textSemiBoldWhite">Período gratuito</h2>
                        </div>

                        {/* Conteúdo do período de teste */}
                        <div className={`flexColumnCenterGap10 ${style.contentBox}`}>
                            <span className="text">
                                Você ainda possui <strong>{remainingDays} dia(s) </strong>de periodo gratuito.
                            </span>
                            <button onClick={handleChoosePlan} className={`${style.btnGreen} textSemiBoldWhite`}>
                                Escolher plano
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        {/* Banner para plano ativo */}
                        <div className={`${style.activeBanner} width100 flexCenter`}>
                            <h2 className="textSemiBoldWhite">{plan}</h2>
                        </div>

                        {/* Conteúdo do plano ativo */}
                        <div className={`flexColumnCenterGap20 ${style.contentBox}`}>
                            <p className="text">
                                <strong>Próxima fatura:</strong> {nextBillingDate}
                            </p>

                            <button onClick={handleCancelSubscription} className={`${style.btnCancel} textSemiBoldWhite`}>
                                Cancelar assinatura
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default SubscriptionPage
