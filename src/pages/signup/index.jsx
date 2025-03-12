import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import jwt from 'jsonwebtoken'
import classNames from 'classnames'

import usePhoneMask from '@/hooks/UsePhoneMask'
import AlertMessage from '@/components/utilities/AlertMessage' // Import AlertMessage

import style from '@/styles/signup/Signup.module.css'
import { signup } from '@/pages/api/signup'
import { getUserPermissions } from '@/pages/api/Register/user'
import { getPermissionsGroup } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import BrandLogo from '@/assets/icons/logos/BrandLogo'
import Link from 'next/link'

export default function SignupForm() {
    const router = useRouter()
    const { query } = router

    const [step, setStep] = useState(1)
    const [name, setName] = useState('')
    const [username, setUsername] = useState('')
    const { phone, handlePhoneChange } = usePhoneMask()
    const [email, setEmail] = useState('')
    const [fantasyName, setFantasyName] = useState('')
    const [password, setPassword] = useState('')
    const [selectedPlan, setSelectedPlan] = useState(1)
    const [selectedModule, setSelectedModule] = useState([])
    const [dropDownState, setDropDownState] = useState({})
    const [scheduleSettings, setScheduleSettings] = useState([
        { day: 'dom', is_working_day: false, start_time: '08:00', end_time: '18:00' },
        { day: 'seg', is_working_day: true, start_time: '08:00', end_time: '18:00' },
        { day: 'ter', is_working_day: true, start_time: '08:00', end_time: '18:00' },
        { day: 'qua', is_working_day: true, start_time: '08:00', end_time: '18:00' },
        { day: 'qui', is_working_day: true, start_time: '08:00', end_time: '18:00' },
        { day: 'sex', is_working_day: true, start_time: '08:00', end_time: '18:00' },
        { day: 'sab', is_working_day: false, start_time: '08:00', end_time: '18:00' }
    ])
    const [modifiedSettings, setModifiedSettings] = useState({})
    const [isModified, setIsModified] = useState(false)
    const [alert, setAlert] = useState({ message: '', type: '' }) // State for alert
    const [loading, setLoading] = useState(false)

    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'))
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'))

    useEffect(() => {
        if (query.mtk) {
            const module = JSON.parse(query.mtk)
            setSelectedModule([module.scheduling])
            setSelectedPlan(null)
        }
    }, [query])

    const fetchUserPermissions = async (userId, groupId) => {
        try {
            const [userPermissions, groupPermissions] = await Promise.all([
                getUserPermissions(userId),
                groupId ? getPermissionsGroup(groupId) : Promise.resolve({ data: [] })
            ])

            const individualPermissions = userPermissions.data || []
            const groupPermissionsData = groupPermissions.data || []
            const combinedPermissions = [...new Set([...individualPermissions, ...groupPermissionsData])]

            const permissionsResponse = await listPermissions({ permission_ids: combinedPermissions })
            const permissionNames = permissionsResponse.data
                ? Object.values(permissionsResponse.data)
                      .flat()
                      .map((p) => p.name)
                : []

            localStorage.setItem('user_permissions', JSON.stringify(permissionNames))
        } catch (error) {
            console.error('Erro ao buscar permissões:', error)
        }
    }

    const handleNextStep = () => {
        if (step === 1) {
            if (!name.includes(' ')) {
                setAlert({ message: 'Por favor, insira seu nome completo.', type: 'error' })
                return
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(email)) {
                setAlert({ message: 'Por favor, insira um e-mail válido.', type: 'error' })
                return
            }
            if (username.length < 5) {
                setAlert({ message: 'O nome de usuário deve ter pelo menos 5 caracteres.', type: 'error' })
                return
            }
        }
        setStep(step + 1)
    }

    const handleStepClick = (targetStep) => targetStep < step && setStep(targetStep)

    const handleDropDown = (dayKey, field) => {
        setDropDownState((prevState) => ({
            ...prevState,
            [`${dayKey}_${field}`]: !prevState[`${dayKey}_${field}`]
        }))
    }

    const toggleScheduleSettingStatus = (dayOfWeek) => {
        setScheduleSettings((prevScheduleSettings) => {
            const updatedScheduleSettings = prevScheduleSettings.map((setting) =>
                setting.day === dayOfWeek ? { ...setting, is_working_day: !setting.is_working_day } : setting
            )
            setModifiedSettings(updatedScheduleSettings)
            setIsModified(true)
            return updatedScheduleSettings
        })
    }

    const handleChangeHorario = (value, field, dayOfWeek) => {
        setScheduleSettings((prevScheduleSettings) => {
            const updatedScheduleSettings = prevScheduleSettings.map((setting) =>
                setting.day === dayOfWeek ? { ...setting, [field]: value } : setting
            )
            setModifiedSettings(updatedScheduleSettings)
            setIsModified(true)
            return updatedScheduleSettings
        })
    }

    const handleSelect = (field, value, dayOfWeek) => {
        setScheduleSettings((prevScheduleSettings) => {
            const updatedScheduleSettings = prevScheduleSettings.map((setting) =>
                setting.day === dayOfWeek ? { ...setting, [field]: value } : setting
            )
            setModifiedSettings(updatedScheduleSettings)
            setIsModified(true)
            return updatedScheduleSettings
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (step < 3) {
            handleNextStep()
        } else {
            setLoading(true)
            try {
                const userData = {
                    plan_id: selectedPlan,
                    modules: selectedModule,
                    fantasy_name: fantasyName,
                    username: username,
                    name: name,
                    email: email,
                    phone_number: phone,
                    password: password,
                    days: scheduleSettings
                }

                const output = await signup(userData)
                if (output?.data?.token) {
                    const decoded = jwt.decode(output?.data?.token)
                    const jsonDecoded = JSON.parse(decoded.sub)
                    localStorage.setItem('token', output.data.token)
                    localStorage.setItem('user_id', jsonDecoded.user_id)
                    localStorage.setItem('company_id', jsonDecoded.company_id)
                    localStorage.setItem('startSecion', new Date().toISOString())

                    await fetchUserPermissions(jsonDecoded.user_id, jsonDecoded.group_id)

                    if (jsonDecoded.end_trial) {
                        localStorage.setItem('end_trial', jsonDecoded.end_trial)
                    }

                    if (jsonDecoded.end_trial == undefined && jsonDecoded.subscription_status === null && jsonDecoded.user_id != 1) {
                        router.push('/assinatura')
                    }

                    router.push('/agenda')
                }
            } catch (error) {
                console.error('Erro no handleSubmit:', error)
            } finally {
                setLoading(false)
            }
        }
    }

    const daysOfWeek = [
        { label: 'Domingo', key: 'dom' },
        { label: 'Segunda-feira', key: 'seg' },
        { label: 'Terça-feira', key: 'ter' },
        { label: 'Quarta-feira', key: 'qua' },
        { label: 'Quinta-feira', key: 'qui' },
        { label: 'Sexta-feira', key: 'sex' },
        { label: 'Sábado', key: 'sab' }
    ]

    return (
        <div className={style.signupContainer}>
            {alert.message && <AlertMessage message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: '' })} />}
            <div className={style.imageContainer}>
                <img className={style.signupImage} src="/images/openart-image.jpg" />
            </div>
            <div className={style.formContainer}>
                <div className={style.contentContainer}>
                    <div className={style.logoContainer}>
                        <BrandLogo className={style.brand} title="Logo Marca" />
                    </div>
                    <div className={style.formContent}>
                        <h1 className={style.formTitle}>Crie sua conta e teste gratis nosso sistema</h1>
                        <div className={style.stepIndicators}>
                            {[1, 2, 3].map((s) => (
                                <div
                                    key={s}
                                    className={classNames(style.stepIndicator, { [style.active]: step === s })}
                                    onClick={() => handleStepClick(s)}
                                />
                            ))}
                        </div>
                        <form onSubmit={handleSubmit} className={style.signupForm}>
                            {step === 1 && (
                                <div className={style.stepContainer}>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Nome</span>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Nome completo"
                                            className={style.inputField}
                                            required
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>E-mail</span>
                                        <input
                                            type="text"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="E-mail"
                                            className={style.inputField}
                                            required
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Usuário</span>
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            placeholder="Escolha um nome de usuário"
                                            className={style.inputField}
                                            required
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Telefone</span>
                                        <input
                                            type="text"
                                            value={phone}
                                            onChange={handlePhoneChange}
                                            placeholder="(99) 99999-9999"
                                            className={style.inputField}
                                            required
                                        />
                                    </div>
                                </div>
                            )}
                            {step === 2 && (
                                <div className={style.stepContainer}>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Nome Fantasia</span>
                                        <input
                                            type="text"
                                            value={fantasyName}
                                            onChange={(e) => setFantasyName(e.target.value)}
                                            placeholder="Nome da empresa"
                                            className={style.inputField}
                                            required
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Senha</span>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Crie uma senha"
                                            className={style.inputField}
                                            required
                                        />
                                    </div>
                                </div>
                            )}
                            {step === 3 && (
                                <div className={style.scheduleContainer}>
                                    {daysOfWeek.map((day) => {
                                        const scheduleSetting = scheduleSettings.find((setting) => setting.day === day.key) || {}
                                        return (
                                            <div className={style.scheduleRow} key={day.key}>
                                                <div className={style.scheduleDayWrapper}>
                                                    <span className={classNames(style.rowItem, 'text')}>{day.label}</span>
                                                </div>
                                                <div className="flexCenter">
                                                    <div>
                                                        <span className={classNames(style.scheduleRowActive, 'text')}>
                                                            <label className="switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={scheduleSetting.is_working_day || false}
                                                                    onChange={() => toggleScheduleSettingStatus(day.key)}
                                                                />
                                                                <span className="slider round"></span>
                                                            </label>
                                                        </span>
                                                    </div>
                                                    <div className={style.scheduleRowEdit}>
                                                        <div className={style.categoryInputWrapper}>
                                                            <input
                                                                type="text"
                                                                className={classNames(style.scheduleTextInput, {
                                                                    [style.customSelectActive]: dropDownState[`${day.key}_start_time`]
                                                                })}
                                                                placeholder="Digite"
                                                                value={scheduleSetting.start_time || ''}
                                                                maxLength={5}
                                                                onClick={() => handleDropDown(day.key, 'start_time')}
                                                                onChange={(e) => handleChangeHorario(e.target.value, 'start_time', day.key)}
                                                            />
                                                            {dropDownState[`${day.key}_start_time`] && (
                                                                <div className={style.scheduleTimeContainer}>
                                                                    <div className={style.scheduleTimeSection}>
                                                                        <span className={style.scheduleTimeLabel}>Hh</span>
                                                                        {hours.map((hour) => (
                                                                            <div
                                                                                className={classNames(style.scheduleTimeValue, {
                                                                                    [style.scheduleTimeValueSelected]:
                                                                                        (scheduleSetting.start_time || '').split(':')[0] === hour
                                                                                })}
                                                                                key={hour}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'start_time',
                                                                                        hour + ':' + (scheduleSetting.start_time || '').split(':')[1],
                                                                                        day.key
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span>{hour}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                    <div className={style.scheduleTimeSection}>
                                                                        <span className={style.scheduleTimeLabel}>Mm</span>
                                                                        {minutes.map((minute) => (
                                                                            <div
                                                                                className={classNames(style.scheduleTimeValue, {
                                                                                    [style.scheduleTimeValueSelected]:
                                                                                        (scheduleSetting.start_time || '').split(':')[1] === minute
                                                                                })}
                                                                                key={minute}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'start_time',
                                                                                        (scheduleSetting.start_time || '').split(':')[0] +
                                                                                            ':' +
                                                                                            minute,
                                                                                        day.key
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span>{minute}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div className={style.categoryInputWrapper}>
                                                            <input
                                                                type="text"
                                                                className={classNames(style.scheduleTextInput, {
                                                                    [style.customSelectActive]: dropDownState[`${day.key}_end_time`]
                                                                })}
                                                                placeholder="Digite"
                                                                value={scheduleSetting.end_time || ''}
                                                                maxLength={5}
                                                                onClick={() => handleDropDown(day.key, 'end_time')}
                                                                onChange={(e) => handleChangeHorario(e.target.value, 'end_time', day.key)}
                                                            />
                                                            {dropDownState[`${day.key}_end_time`] && (
                                                                <div className={style.scheduleTimeContainer}>
                                                                    <div className={style.scheduleTimeSection}>
                                                                        <span className={style.scheduleTimeLabel}>Hh</span>
                                                                        {hours.map((hour) => (
                                                                            <div
                                                                                className={classNames(style.scheduleTimeValue, {
                                                                                    [style.scheduleTimeValueSelected]:
                                                                                        (scheduleSetting.end_time || '').split(':')[0] === hour
                                                                                })}
                                                                                key={hour}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'end_time',
                                                                                        hour + ':' + (scheduleSetting.end_time || '').split(':')[1],
                                                                                        day.key
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span>{hour}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                    <div className={style.scheduleTimeSection}>
                                                                        <span className={style.scheduleTimeLabel}>Mm</span>
                                                                        {minutes.map((minute) => (
                                                                            <div
                                                                                className={classNames(style.scheduleTimeValue, {
                                                                                    [style.scheduleTimeValueSelected]:
                                                                                        (scheduleSetting.end_time || '').split(':')[1] === minute
                                                                                })}
                                                                                key={minute}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'end_time',
                                                                                        (scheduleSetting.end_time || '').split(':')[0] + ':' + minute,
                                                                                        day.key
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span>{minute}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                            <div className={style.navigationButtons}>
                                <button type="submit" className={style.nextButton} disabled={loading}>
                                    {loading ? <div className={style.loader}></div> : step < 3 ? 'Próximo' : 'Cadastrar'}
                                </button>
                            </div>
                            {step === 1 && (
                                <span className={classNames('text', style.signupPrompt)}>
                                    Já possui uma conta?{' '}
                                    <Link className={classNames('textSemiBold', style.link)} href="/login">
                                        Entrar
                                    </Link>
                                </span>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
