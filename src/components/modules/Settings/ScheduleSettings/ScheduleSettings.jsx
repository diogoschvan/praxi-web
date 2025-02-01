import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/settings/scheduleSettings/ScheduleSettings.module.css'

import { listConfigSchedule, updateConfigSchedule } from '@/pages/api/Settings/scheduleSettings'

export default function ScheduleSettings() {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [dropDownState, setDropDownState] = useState({})
    const [scheduleSettings, setScheduleSettings] = useState({})
    const [modifiedSettings, setModifiedSettings] = useState({})
    const [isLoading, setIsLoading] = useState(true)
    const [isModified, setIsModified] = useState(false)

    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'))
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'))

    const fetchlistConfigSchedule = async () => {
        setIsLoading(true)
        try {
            const response = await listConfigSchedule()
            const settings = response.data.reduce((acc, setting) => {
                acc[setting.day_of_week] = setting
                return acc
            }, {})
            setScheduleSettings(settings)
        } catch (error) {
            console.error('Error fetching schedule settings:', error)
        } finally {
            setIsLoading(false)
        }
    }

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
                is_working_day: !prevScheduleSettings[dayOfWeek].is_working_day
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

    const handleSave = async () => {
        try {
            await Promise.all(Object.values(modifiedSettings).map((setting) => updateConfigSchedule(setting.id, setting)))
            setIsModified(false)
            setModifiedSettings({})
            fetchlistConfigSchedule()
        } catch (error) {
            console.error('Error updating schedule settings:', error)
        }
    }

    useEffect(() => {
        fetchlistConfigSchedule()
    }, [])

    const isListEmpty = Object.keys(scheduleSettings).length === 0 && !isLoading
    const canEdit = permissions.includes('scheduling.scheduleSettings.update')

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
        <div className="flexColumnCenterGap5">
            <div className={style.container}>
                {isLoading ? (
                    <div className="loading-spinner" style={{ width: '1112px', height: '456px' }}>
                        Carregando...
                    </div>
                ) : (
                    <>
                        {daysOfWeek.map((day) => {
                            const scheduleSetting = scheduleSettings[day.key] || {}
                            return (
                                <div className={style.row} key={day.key}>
                                    <span className={classNames(style.rowItem, 'text')}>{day.label}</span>
                                    <div className="flexCenter">
                                        <span className={classNames(style.rowActive, 'text')}>
                                            <label className="switch">
                                                <input
                                                    type="checkbox"
                                                    checked={scheduleSetting.is_working_day || false}
                                                    onChange={() => toggleScheduleSettingStatus(day.key)}
                                                />
                                                <span className="slider round"></span>
                                            </label>
                                        </span>
                                        <div className={style.rowEdit}>
                                            <div className={style.categoryInputWrapper}>
                                                <input
                                                    type="text"
                                                    className={classNames(style.textInput, {
                                                        [style.customSelectActive]: dropDownState[`${day.key}_start_time`]
                                                    })}
                                                    placeholder="Digite"
                                                    value={scheduleSetting.start_time || ''}
                                                    maxLength={5}
                                                    onClick={() => handleDropDown(day.key, 'start_time')}
                                                    onChange={(e) => handleChangeHorario(e.target.value, 'start_time', day.key)}
                                                />
                                                {dropDownState[`${day.key}_start_time`] && (
                                                    <div className={style.timeContainer}>
                                                        <div className={style.timeSection}>
                                                            <span className={style.timeLabel}>Hh</span>
                                                            {hours.map((hour) => (
                                                                <div
                                                                    className={classNames(style.timeValue, {
                                                                        active: (scheduleSetting.start_time || '').split(':')[0] === hour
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
                                                        <div className={style.timeSection}>
                                                            <span className={style.timeLabel}>Mm</span>
                                                            {minutes.map((minute) => (
                                                                <div
                                                                    className={classNames(style.timeValue, {
                                                                        active: (scheduleSetting.start_time || '').split(':')[1] === minute
                                                                    })}
                                                                    key={minute}
                                                                    onClick={() =>
                                                                        handleSelect(
                                                                            'start_time',
                                                                            (scheduleSetting.start_time || '').split(':')[0] + ':' + minute,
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
                                                    className={classNames(style.textInput, {
                                                        [style.customSelectActive]: dropDownState[`${day.key}_end_time`]
                                                    })}
                                                    placeholder="Digite"
                                                    value={scheduleSetting.end_time || ''}
                                                    maxLength={5}
                                                    onClick={() => handleDropDown(day.key, 'end_time')}
                                                    onChange={(e) => handleChangeHorario(e.target.value, 'end_time', day.key)}
                                                />
                                                {dropDownState[`${day.key}_end_time`] && (
                                                    <div className={style.timeContainer}>
                                                        <div className={style.timeSection}>
                                                            <span className={style.timeLabel}>Hh</span>
                                                            {hours.map((hour) => (
                                                                <div
                                                                    className={classNames(style.timeValue, {
                                                                        active: (scheduleSetting.end_time || '').split(':')[0] === hour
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
                                                        <div className={style.timeSection}>
                                                            <span className={style.timeLabel}>Mm</span>
                                                            {minutes.map((minute) => (
                                                                <div
                                                                    className={classNames(style.timeValue, {
                                                                        active: (scheduleSetting.end_time || '').split(':')[1] === minute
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
                    </>
                )}
            </div>

             <div className={style.modalActionsBar}>
                <button
                    className={classNames(style.primaryActionButton, {
                        [style.disabled]: !canEdit || !isModified
                    })}
                    onClick={canEdit && isModified ? handleSave : null}
                    disabled={!canEdit || !isModified}
                    title={!canEdit ? 'Você não tem acesso para atualizar as informações' : ''}
                >
                    Salvar
                </button>
                <button className={style.primaryActionButton} onClick={fetchlistConfigSchedule}>
                    Cancelar
                </button>
            </div>
        </div>
    )
}
