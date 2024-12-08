import React, { useState, useEffect, use } from 'react'
import classNames from 'classnames'
import style from '@/styles/modais/ScheduleEventModal.module.css'

import CloseIcon from '@/assets/icons/CloseIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'
import DropDown from '@/components/utilities/DropDown'
import MiniCalendar from '../modules/Scheduling/MiniCalendar'
import ModalClient from './ClientModal'
import AlertModal from './AlertModal'

export default function ScheduleEventModal({ onClose, newEvent, eventToEdit, workSchedule }) {
    const [modal, setModalOpen] = useState({
        modalClient: false,
        modalAlert: false,
        modalDeleteItem: false
    })
    const [eventData, setEventData] = useState({
        type: 'Agendamento',
        client: 'Selecione',
        professional: '',
        procedures: 'Selecione',
        status: 'Agendado',
        color: '#c2c4d6',
        observations: 'Digite',
        date: null,
        startTime: null,
        endTime: null,
        recurrence: 'Não se repete'
    })
    const [dateMiniCalendar, setDateMiniCalendar] = useState(null)
    const [refresh, setRefresh] = useState(false)
    const [dropDownState, setDropDownState] = useState({
        isDropDownOpen: false,
        isDropDownClientOpen: false,
        isDropDownProfessionalOpen: false,
        isDropDownProceduresOpen: false,
        isDropDownStatusOpen: false,
        isDropDownColorOpen: false,
        isDropDownDayOpen: false,
        isDropDownDateBeginOpen: false,
        isDropDownDateEndOpen: false,
        isDropDownRecurrenceOpen: false
    })

    const [proceed, setProceed] = useState(false);
    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'))
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'))

    const types = ['Agendamento', 'Bloqueio de Tempo', 'Lembrete']
    const clients = ['Cliente 1', 'Cliente 2', 'Cliente 3']
    const professionals = ['Profissional 1', 'Profissional 2', 'Profissional 3']
    const procedures = ['Local 1', 'Local 2', 'Local 3']
    const statuses = ['Agendado', 'Confirmado', 'Reagendado', 'Cancelado', 'Não Compareceu', 'Aguardando', 'Finalizado']
    const colors = [
        '#c2c4d6',
        '#fbcfa3',
        '#ffdb8a',
        '#e1ff7a',
        '#baff8a',
        '#8affb3',
        '#8ff2f4',
        '#8fcaff',
        '#b0aaff',
        '#d1a3ff',
        '#ff9ffb',
        '#ff9fba',
        '#ff9f9a'
    ]
    const recurrences = [
        'Não se repete',
        'Todos os dias',
        'Toda semana',
        'Todo mês',
        'A cada dois meses',
        'A cada trimestre',
        'A cada seis meses',
        'Todo ano'
    ]

    const handleToggleEventData = (field, value) => {
        setEventData((prevState) => ({
            ...prevState,
            [field]: value !== undefined ? value : !prevState[field]
        }))
    }

    const handleModal = (modal) => {
        setModalOpen((prevState) => ({
            ...prevState,
            [modal]: !prevState[modal]
        }))
    }

    const handleDropDown = (key) => {
        setDropDownState((prevState) => {
            const newState = {
                isDropDownOpen: false,
                isDropDownClientOpen: false,
                isDropDownProfessionalOpen: false,
                isDropDownProceduresOpen: false,
                isDropDownStatusOpen: false,
                isDropDownColorOpen: false,
                isDropDownDayOpen: false,
                isDropDownDateBeginOpen: false,
                isDropDownDateEndOpen: false,
                isDropDownRecurrenceOpen: false
            }
            return {
                ...newState,
                [key]: !prevState[key]
            }
        })
    }

    const handleSelect = (field, value) => {
        handleToggleEventData(field, value)
        setDropDownState((prevState) => ({
            ...prevState,
            isDropDownOpen: false,
            isDropDownClientOpen: false,
            isDropDownProfessionalOpen: false,
            isDropDownProceduresOpen: false,
            isDropDownStatusOpen: false,
            isDropDownColorOpen: false,
            isDropDownDayOpen: false,
            isDropDownDateBeginOpen: false,
            isDropDownDateEndOpen: false,
            isDropDownRecurrenceOpen: false
        }))
    }

    const handleChangeData = (targuet, field) => {
        if (targuet) {
            let value = targuet.replace(/\D/g, '') // Remove todos os caracteres não numéricos
            let day = value.slice(0, 2)
            let month = value.slice(2, 4) ? value.slice(2, 4) : (new Date().getMonth() + 1).toString()
            let year = value.slice(4, 8) ? value.slice(4, 8) : new Date().getFullYear().toString()

            day = Math.min(parseInt(day, 10), 31).toString().padStart(2, '0')
            month = Math.min(parseInt(month, 10), 12).toString().padStart(2, '0')
            year = year.padEnd(4, '0')

            if (value.length >= 8) {
                value = `${day}/${month}/${year}`
                setRefresh((prev) => !prev)
            }

            setDateMiniCalendar(day + '/' + (month - 1) + '/' + year)

            handleToggleEventData(field, value)
        } else {
            setDateMiniCalendar(null)
            handleToggleEventData(field, '')
        }
    }

    const handleChangeHorario = (targuet, field) => {
        let value = targuet.replace(/\D/g, '')
        let hours = value.slice(0, 2)
        let minutes = value.slice(2, 4)

        hours = Math.min(hours, 23)
        minutes = Math.min(minutes, 59)

        if (value.length > 2) {
            value = hours + ':' + minutes
        }
        handleToggleEventData(field, value)
    }

    const handleMiniCalendar = (field, day, month, year) => {
        handleToggleEventData(field, `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`)
        setDropDownState((prevState) => ({
            ...prevState,
            isDropDownDayOpen: false
        }))
    }

    useEffect(() => {
        if (eventToEdit) {
            setEventData({
                type: eventToEdit.type,
                client: eventToEdit.client,
                professional: eventToEdit.professional,
                procedures: eventToEdit.procedures,
                status: eventToEdit.status,
                color: eventToEdit.color,
                observations: eventToEdit.observations,
                date: eventToEdit.date,
                startTime: eventToEdit.start,
                endTime: eventToEdit.end,
                recurrence: eventToEdit.recurrence
            })
            const [day, month, year] = eventToEdit.date.split('/')
            setDateMiniCalendar(day + '/' + (month - 1) + '/' + year)
        } else {
            setEventData((prevState) => ({
                ...prevState,
                professional: professionals[0],
                date: newEvent.date,
                startTime: newEvent.start,
                endTime: newEvent.end
            }))
            const [day, month, year] = newEvent.date.split('/')
            setDateMiniCalendar(day + '/' + (month - 1) + '/' + year)
        }
    }, [eventToEdit])

    const handleSubmit = (event) => {
        const daysOfWeek = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab']

        const [day, month, year] = event.date.split('/')
        const date = new Date(year, month - 1, day)

        const indexOfDay = date.getDay()

        // Obtenha o nome do dia da semana
        const dayOfWeek = daysOfWeek[indexOfDay]

        const isDayAllowed = workSchedule.workDays.includes(dayOfWeek)
        const isTimeAllowed = event.startTime >= workSchedule.startOfWorkday && event.endTime <= workSchedule.endOfWorkday

        if (!isDayAllowed || !isTimeAllowed) {
            if(!proceed){
                handleModal('modalAlert')
            }
        }
    }

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{eventToEdit ? 'Editar Agendamento' : 'Novo Agendamento'}</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.modalBody}>
                    <div className={style.itemFormContainer}>
                        <div className={style.typeContainer}>
                            <span className="text">Tipo*</span>
                            <div className={style.typeContainerButton}>
                                {types.map((type) => (
                                    <span
                                        onClick={() => handleSelect('type', type)}
                                        className={eventData.type === type ? style.typeButtonActive : style.typeButton}
                                    >
                                        {type}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={style.itemFormContainer}>
                        <span className="textBoldTitle">Dados Básicos</span>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Cliente"
                                    selected={eventData.client}
                                    options={clients}
                                    isOpen={dropDownState.isDropDownClientOpen}
                                    onToggle={() => handleDropDown('isDropDownClientOpen')}
                                    onSelect={(client) => handleSelect('client', client)}
                                    onRegister={() => handleModal('modalClient')}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Profissional*</label>
                                <div onClick={() => handleDropDown('isDropDownProfessionalOpen')} className={style.categoryInputWrapper}>
                                    <div
                                        className={classNames(style.customSelect, {
                                            [style.customSelectActive]: dropDownState.isDropDownProfessionalOpen
                                        })}
                                    >
                                        <span className="text">{eventData.professional}</span>
                                        <span className={style.inputDropdownIcon}>
                                            <ArrowDownIcon className="icon colorIconDefault" />
                                        </span>
                                    </div>
                                    {dropDownState.isDropDownProfessionalOpen && (
                                        <div className={style.itemsDropDown}>
                                            {professionals.map((professional) => (
                                                <div
                                                    className={classNames('text', style.itemDropDown, {
                                                        active: eventData.professional === professional,
                                                        hoverBgCursorPink: eventData.professional !== professional
                                                    })}
                                                    onClick={() => handleSelect('professional', professional)}
                                                >
                                                    <span>{professional}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Procedimentos"
                                    selected={eventData.procedures}
                                    options={procedures}
                                    isOpen={dropDownState.isDropDownProceduresOpen}
                                    onToggle={() => handleDropDown('isDropDownProceduresOpen')}
                                    onSelect={(procedures) => handleSelect('procedures', procedures)}
                                />
                            </div>
                            <div className={style.formFieldGroupStatus}>
                                <label className="textSemiBold">Status*</label>
                                <div onClick={() => handleDropDown('isDropDownStatusOpen')} className={style.categoryInputWrapper}>
                                    <div
                                        className={classNames(style.customSelectStatus, {
                                            [style.customSelectActive]: dropDownState.isDropDownStatusOpen
                                        })}
                                    >
                                        <span className="text">{eventData.status}</span>
                                        <span className={style.inputDropdownIcon}>
                                            <ArrowDownIcon className="icon colorIconDefault" />
                                        </span>
                                    </div>
                                    {dropDownState.isDropDownStatusOpen && (
                                        <div className={style.itemsDropDown}>
                                            {statuses.map((status) => (
                                                <div
                                                    className={classNames('text', style.itemDropDown, {
                                                        active: eventData.status === status,
                                                        hoverBgCursorPink: eventData.status !== status
                                                    })}
                                                    onClick={() => handleSelect('status', status)}
                                                >
                                                    <span>{status}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={style.formFieldGroupColor}>
                                <label className="textSemiBold">Cor*</label>
                                <div onClick={() => handleDropDown('isDropDownColorOpen')} className={style.categoryInputWrapper}>
                                    <div
                                        className={classNames(style.customSelectColor, {
                                            [style.customSelectActive]: dropDownState.isDropDownColorOpen
                                        })}
                                    >
                                        <span className={style.colorItem} style={{ backgroundColor: eventData.color }}></span>
                                        <span className={style.inputDropdownIcon}>
                                            <ArrowDownIcon className="icon colorIconDefault" />
                                        </span>
                                    </div>
                                    {dropDownState.isDropDownColorOpen && (
                                        <div className={style.itemsDropDownColor}>
                                            {colors.map((color) => (
                                                <div
                                                    className={classNames('text', style.itemDropDown, {
                                                        active: eventData.color === color,
                                                        hoverBgCursorPink: eventData.color !== color
                                                    })}
                                                    onClick={() => handleSelect('color', color)}
                                                >
                                                    <span className={style.colorItem} value={color} style={{ backgroundColor: color }}></span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Observações*</label>
                                <textarea
                                    className={classNames('text', style.textInputObservation)}
                                    value={eventData.observations}
                                    onChange={(e) => handleSelect('observations', e.target.value)}
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    <div className={style.itemFormContainer}>
                        <span className="textBoldTitle">Data</span>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Dia*</label>
                                <div className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={style.textInputDay}
                                        placeholder="Digite"
                                        value={eventData.date}
                                        maxLength={10}
                                        onClick={() => handleDropDown('isDropDownDayOpen')}
                                        onChange={(e) => handleChangeData(e.target.value, 'date')}
                                    />
                                    <span className={style.inputDropdownIcon}>
                                        <ArrowDownIcon className="icon colorIconDefault" />
                                    </span>

                                    {dropDownState.isDropDownDayOpen && (
                                        <div className={style.containerMiniCalendar}>
                                            <MiniCalendar key={refresh} data={dateMiniCalendar} setSelectDate={handleMiniCalendar} />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Início*</label>
                                <div className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={classNames(style.textInput, {
                                            [style.customSelectActive]: dropDownState.isDropDownDateBeginOpen
                                        })}
                                        placeholder="Digite"
                                        value={eventData.startTime}
                                        maxLength={5}
                                        onClick={() => handleDropDown('isDropDownDateBeginOpen')}
                                        onChange={(e) => handleChangeHorario(e.target.value, 'startTime')}
                                    />
                                    {dropDownState.isDropDownDateBeginOpen && (
                                        <div className={style.timeContainer}>
                                            <div className={style.timeSection}>
                                                <span className={style.timeLabel}>Hh</span>
                                                {hours.map((hour) => (
                                                    <div
                                                        className={classNames(style.timeValue, {
                                                            active: eventData.startTime.split(':')[0] === hour
                                                        })}
                                                        key={hour}
                                                        onClick={() => handleSelect('startTime', hour + ':' + eventData.startTime.split(':')[1])}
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
                                                            active: eventData.startTime.split(':')[1] === minute
                                                        })}
                                                        key={minute}
                                                        onClick={() => handleSelect('startTime', eventData.startTime.split(':')[0] + ':' + minute)}
                                                    >
                                                        <span>{minute}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Fim*</label>
                                <div className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={classNames(style.textInput, {
                                            [style.customSelectActive]: dropDownState.isDropDownDateEndOpen
                                        })}
                                        placeholder="Digite"
                                        value={eventData.endTime}
                                        maxLength={5}
                                        onClick={() => handleDropDown('isDropDownDateEndOpen')}
                                        onChange={(e) => handleChangeHorario(e.target.value, 'endTime')}
                                    />
                                    {dropDownState.isDropDownDateEndOpen && (
                                        <div className={style.timeContainer}>
                                            <div className={style.timeSection}>
                                                <span className={style.timeLabel}>Hh</span>
                                                {hours.map((hour) => (
                                                    <div
                                                        className={classNames(style.timeValue, {
                                                            active: eventData.endTime.split(':')[0] === hour
                                                        })}
                                                        key={hour}
                                                        onClick={() => handleSelect('endTime', hour + ':' + eventData.endTime.split(':')[1])}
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
                                                            active: eventData.endTime.split(':')[1] === minute
                                                        })}
                                                        key={minute}
                                                        onClick={() => handleSelect('endTime', eventData.endTime.split(':')[0] + ':' + minute)}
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
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelect: { width: '337px' },
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Recorrência"
                                    selected={eventData.recurrence}
                                    options={recurrences}
                                    isOpen={dropDownState.isDropDownRecurrenceOpen}
                                    onToggle={() => handleDropDown('isDropDownRecurrenceOpen')}
                                    onSelect={(recurrences) => handleSelect('recurrence', recurrences)}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton} onClick={() => handleSubmit(eventData)}>
                        {eventToEdit ? 'Salvar' : 'Registrar'}
                    </button>
                </div>
            </div>
            {modal.modalClient && <ModalClient onClose={() => handleModal('modalClient')} />}
            {modal.modalAlert && (
                <AlertModal onClose={() => handleModal('modalAlert')} text="" subText="Esta ação não poderá ser desfeita." type="item" proceed={setProceed} />
            )}
            {modal.modalDeleteItem && (
                <DeleteItemModal onClose={() => handleModal('modalDeleteItem')} text="" subText="Esta ação não poderá ser desfeita." type="item" />
            )}
        </div>
    )
}
