import React, { useState } from 'react'
import style from '@/styles/plans/Plans.module.css'
import Link from 'next/link'

const checkTrialPeriod = (end_trial) => {
    const isExperimentalPeriod = end_trial !== undefined && end_trial !== null
    const isExperimentalPeriodEnded = isExperimentalPeriod ? new Date() > new Date(end_trial) : false
    return { isExperimentalPeriod, isExperimentalPeriodEnded }
}

export default function Planos() {
    const [isAnnual, setIsAnnual] = useState(false)
    const { isExperimentalPeriod, isExperimentalPeriodEnded } = checkTrialPeriod(localStorage.getItem('end_trial'))
    const isSubscriptionCanceled = localStorage.getItem('subscription_status') === 'canceled'

    const togglePlan = () => {
        setIsAnnual(!isAnnual)
    }

    const monthlyPrice = 79.9
    const annualPrice = monthlyPrice * 12 * 0.8
    const economy = (monthlyPrice * 12 - annualPrice).toFixed(2)

    const modules = {
        scheduling: '2'
    }

    const makeToken = (plans) => {
        return encodeURIComponent(JSON.stringify(plans))
    }

    return (
        <div className={style.planos_container}>
            {isExperimentalPeriod && isExperimentalPeriodEnded && (
                <section className={style.alert_section}>
                    <div className={style.alert}>
                        ⚠️ Seu período de teste gratuito expirou! Para continuar usando a plataforma, escolha um plano abaixo.
                    </div>
                </section>
            )}

            {isSubscriptionCanceled && (
                <section className={style.alert_section}>
                    <div className={style.alert}>⚠️ Sua assinatura foi cancelada! Para continuar usando a plataforma, escolha um plano abaixo.</div>
                </section>
            )}

            <section className={style.plans_section}>
                <div className={style.planos_layout}>
                    <div className={style.text_section}>
                        <h1>Todas as suas ferramentas essenciais em uma só plataforma</h1>
                        <p className={style.descricao}>
                            Organize seus compromissos, gerencie sua equipe e controle as permissões de acesso com facilidade. Ideal para manicures,
                            cabeleireiros e pequenas empresas.
                        </p>
                        <div className={style.testemunhos}>
                            <div className={style.depoimentos}>
                                <div className={style.depoimento_card}>
                                    <i className="fas fa-quote-left"></i>
                                    <p>“A plataforma simplificou minha rotina e aumentou minha produtividade!”</p>
                                    <p className={style.depoente}>– Portz</p>
                                </div>
                                <div className={style.depoimento_card}>
                                    <i className="fas fa-quote-left"></i>
                                    <p>“Agora posso gerenciar minha agenda e meus clientes em um só lugar. Indispensável!”</p>
                                    <p className={style.depoente}>– Pietra</p>
                                </div>
                                <div className={style.depoimento_card}>
                                    <i className="fas fa-quote-left"></i>
                                    <p>“A facilidade de uso é incrível. Recomendo a todos os profissionais do ramo!”</p>
                                    <p className={style.depoente}>– Diogo</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`${style.plano_card} ${style.popular}`}>
                        {/* <span className={style.tag_melhor_escolha}>Mais Popular</span> */}
                        <h2>Módulo de Agendamento</h2>
                        <h3 className={style.preco}>{isAnnual ? `R$ ${annualPrice.toFixed(2)}/ano` : `R$ ${monthlyPrice.toFixed(2)}/mês`}</h3>
                        <span className="textSemiBold">{isAnnual && `Economize R$ ${economy}!`}</span>
                        {/* <div className={style.toggle_switch}>
                            <span className={!isAnnual ? style.active : ''}>Mensal</span>
                            <label className={style.switch}>
                                <input type="checkbox" checked={isAnnual} onChange={togglePlan} />
                                <span className={style.slider}></span>
                            </label>
                            <span className={isAnnual ? style.active : ''}>Anual</span>
                        </div> */}
                        <ul className={style.plano_features}>
                            <li className="textSemiBold">✔️ Gerenciamento de agendamentos</li>
                            <li className="textSemiBold">✔️ Cadastro de clientes</li>
                            <li className="textSemiBold">✔️ Usuários ilimitados</li>
                            <li className="textSemiBold">✔️ Grupos de permissões</li>
                            <li className="textSemiBold">✔️ Marcar usuário como profissional</li>
                            <li className="textSemiBold">✔️ Controle de acessos detalhado</li>
                        </ul>
                        <Link href={`/assinatura?mtk=${makeToken(modules)}`} className={style.botao_assinar}>
                            Garantir oferta
                        </Link>
                        {/* <p className="textSemiBold">Anuidade no valor de R$ {annualPrice.toFixed(2)} à vista ou em até 12x no cartão.</p> */}
                        <span className="textSemiBold">✅ Garantia de 7 dias para reembolso!</span>
                    </div>
                </div>
            </section>
        </div>
    )
}
