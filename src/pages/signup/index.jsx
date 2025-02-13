import { useState } from 'react'
import { useRouter } from 'next/router'
import jwt from 'jsonwebtoken'
import classNames from 'classnames'

import style from '@/styles/signup/Signup.module.css'
import { getUserPermissions } from '@/pages/api/Register/user'
import { getPermissionsGroup } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import BrandLogo from '@/assets/icons/logos/BrandLogo'
import Link from 'next/link'

export default function SignupForm() {
    const [step, setStep] = useState(1)
    const [username, setUsername] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [fantasyName, setFantasyName] = useState('')
    const [password, setPassword] = useState('')
    const [dropDownState, setDropDownState] = useState({})
    const [scheduleSettings, setScheduleSettings] = useState({
        dom: { isWorkingDay: false, startTime: '08:00', endTime: '18:00' },
        seg: { isWorkingDay: true, startTime: '08:00', endTime: '18:00' },
        ter: { isWorkingDay: true, startTime: '08:00', endTime: '18:00' },
        qua: { isWorkingDay: true, startTime: '08:00', endTime: '18:00' },
        qui: { isWorkingDay: true, startTime: '08:00', endTime: '18:00' },
        sex: { isWorkingDay: true, startTime: '08:00', endTime: '18:00' },
        sab: { isWorkingDay: false, startTime: '08:00', endTime: '18:00' }
    })
    const [modifiedSettings, setModifiedSettings] = useState({})
    const [isModified, setIsModified] = useState(false)
    const router = useRouter()

    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'))
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'))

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
        setStep(step + 1)
    }

    const handleStepClick = (targetStep) => {
        if (targetStep < step) {
            setStep(targetStep)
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

    const handleDropDown = (dayKey, field) => {
        setDropDownState((prevState) => ({
            ...prevState,
            [`${dayKey}_${field}`]: !prevState[`${dayKey}_${field}`]
        }))
    }

    const toggleScheduleSettingStatus = (dayOfWeek) => {
        setScheduleSettings((prevScheduleSettings) => {
            const updatedScheduleSetting = {
                ...prevScheduleSettings[dayOfWeek],
                isWorkingDay: !prevScheduleSettings[dayOfWeek].isWorkingDay
            }
            setModifiedSettings((prevModifiedSettings) => ({
                ...prevModifiedSettings,
                [dayOfWeek]: updatedScheduleSetting
            }))
            setIsModified(true)
            return {
                ...prevScheduleSettings,
                [dayOfWeek]: updatedScheduleSetting
            }
        })
    }

    const handleChangeHorario = (value, field, dayOfWeek) => {
        setScheduleSettings((prevScheduleSettings) => {
            const updatedScheduleSetting = {
                ...prevScheduleSettings[dayOfWeek],
                [field]: value
            }
            setModifiedSettings((prevModifiedSettings) => ({
                ...prevModifiedSettings,
                [dayOfWeek]: updatedScheduleSetting
            }))
            setIsModified(true)
            return {
                ...prevScheduleSettings,
                [dayOfWeek]: updatedScheduleSetting
            }
        })
    }

    const handleSelect = (field, value, dayOfWeek) => {
        setScheduleSettings((prevScheduleSettings) => {
            const updatedScheduleSetting = {
                ...prevScheduleSettings[dayOfWeek],
                [field]: value
            }
            setModifiedSettings((prevModifiedSettings) => ({
                ...prevModifiedSettings,
                [dayOfWeek]: updatedScheduleSetting
            }))
            setIsModified(true)
            return {
                ...prevScheduleSettings,
                [dayOfWeek]: updatedScheduleSetting
            }
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (step < 3) {
            handleNextStep()
        } else {
            try {
                const userData = {
                    username,
                    phone,
                    email,
                    fantasyName,
                    password,
                    scheduleSettings
                }
                console.log(userData)
                // const output = await signup(userData)
                // if (output?.data?.token) {
                //     // Decodifica o token para pegar user_id e group_id
                //     const decoded = jwt.decode(output?.data?.token)
                //     const jsonDecoded = JSON.parse(decoded.sub)

                //     // Salva os dados principais no localStorage
                //     localStorage.setItem('token', output.data.token)
                //     localStorage.setItem('user_id', jsonDecoded.user_id)
                //     localStorage.setItem('company_id', jsonDecoded.company_id)

                //     // ⚡ Busca permissões e depois redireciona
                //     await fetchUserPermissions(jsonDecoded.user_id, jsonDecoded.group_id)

                //     router.push('/agenda')
                // }
            } catch (error) {
                console.error('Erro no handleSubmit:', error)
            }
        }
    }

    return (
        <div className={style.signupContainer}>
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
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Usuario</span>
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            placeholder="Username"
                                            className={style.inputField}
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Telefone</span>
                                        <input
                                            type="text"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="Phone"
                                            className={style.inputField}
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>E-mail</span>
                                        <input
                                            type="text"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Email"
                                            className={style.inputField}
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
                                            placeholder="Fantasy Name"
                                            className={style.inputField}
                                        />
                                    </div>
                                    <div className={style.inputGroup}>
                                        <span className={classNames('textSemiBold', style.inputLabel)}>Senha</span>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Password"
                                            className={style.inputField}
                                        />
                                    </div>
                                </div>
                            )}
                            {step === 3 && (
                                <div className={style.scheduleContainer}>
                                    {daysOfWeek.map((day) => {
                                        const scheduleSetting = scheduleSettings[day.key] || {}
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
                                                                    checked={scheduleSetting.isWorkingDay || false}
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
                                                                value={scheduleSetting.startTime || ''}
                                                                maxLength={5}
                                                                onClick={() => handleDropDown(day.key, 'start_time')}
                                                                onChange={(e) => handleChangeHorario(e.target.value, 'startTime', day.key)}
                                                            />
                                                            {dropDownState[`${day.key}_start_time`] && (
                                                                <div className={style.scheduleTimeContainer}>
                                                                    <div className={style.scheduleTimeSection}>
                                                                        <span className={style.scheduleTimeLabel}>Hh</span>
                                                                        {hours.map((hour) => (
                                                                            <div
                                                                                className={classNames(style.scheduleTimeValue, {
                                                                                    [style.scheduleTimeValueSelected]:
                                                                                        (scheduleSetting.startTime || '').split(':')[0] === hour
                                                                                })}
                                                                                key={hour}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'startTime',
                                                                                        hour + ':' + (scheduleSetting.startTime || '').split(':')[1],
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
                                                                                        (scheduleSetting.startTime || '').split(':')[1] === minute
                                                                                })}
                                                                                key={minute}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'startTime',
                                                                                        (scheduleSetting.startTime || '').split(':')[0] +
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
                                                                value={scheduleSetting.endTime || ''}
                                                                maxLength={5}
                                                                onClick={() => handleDropDown(day.key, 'end_time')}
                                                                onChange={(e) => handleChangeHorario(e.target.value, 'endTime', day.key)}
                                                            />
                                                            {dropDownState[`${day.key}_end_time`] && (
                                                                <div className={style.scheduleTimeContainer}>
                                                                    <div className={style.scheduleTimeSection}>
                                                                        <span className={style.scheduleTimeLabel}>Hh</span>
                                                                        {hours.map((hour) => (
                                                                            <div
                                                                                className={classNames(style.scheduleTimeValue, {
                                                                                    [style.scheduleTimeValueSelected]:
                                                                                        (scheduleSetting.endTime || '').split(':')[0] === hour
                                                                                })}
                                                                                key={hour}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'endTime',
                                                                                        hour + ':' + (scheduleSetting.endTime || '').split(':')[1],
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
                                                                                        (scheduleSetting.endTime || '').split(':')[1] === minute
                                                                                })}
                                                                                key={minute}
                                                                                onClick={() =>
                                                                                    handleSelect(
                                                                                        'endTime',
                                                                                        (scheduleSetting.endTime || '').split(':')[0] +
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
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                            <div className={style.navigationButtons}>
                                <button type="submit" className={style.nextButton}>
                                    {step < 3 ? 'Próximo' : 'Cadastrar'}
                                </button>
                            </div>
                            {step === 1 && (
                                <span className={style.signupPrompt}>
                                    Já possui uma conta?{' '}
                                    <Link className={style.link} href="/login">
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
