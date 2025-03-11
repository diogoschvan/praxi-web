import React, { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'
import style from '@/styles/modais/ScheduleEventModal.module.css'

import { postEvent, updateEvent } from '../../pages/api/Scheduling/event'
import { listClients } from '@/pages/api/Register/client'
import CloseIcon from '@/assets/icons/CloseIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'
import DropDown from '@/components/utilities/DropDown'
import MiniCalendar from '../modules/Scheduling/MiniCalendar'
import ModalClient from './ClientModal'
import AlertModal from './AlertModal'
import AlertMessage from '@/components/utilities/AlertMessage'

export default function ScheduleEventModal({ onClose, newEvent, eventToEdit, onEventChange, formOptions }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    const canListClient = permissions.includes('scheduling.client.list')
    const canListProfessional = permissions.includes('system.user.list')
    const canListProcedure = permissions.includes('scheduling.eventProcedure.list')

    const canEditEvent = permissions.includes('scheduling.event.update')
    const canCreateEvent = permissions.includes('scheduling.event.store')

    const [modal, setModalOpen] = useState({
        modalClient: false,
        modalAlert: false,
        modalDeleteItem: false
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

    const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'))
    const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'))

    const types = ['Agendamento']
    const [clients, setClients] = useState([])
    const [professionals, setProfessionals] = useState([])
    const [procedures, setProcedures] = useState([])
    const [status, setEventStatus] = useState([])
    const [colors, setEventColors] = useState([])
    const [recurrences, setEventRecurrences] = useState([])

    const [eventData, setEventData] = useState({
        type: 'Agendamento',
        client: 'Selecione',
        professional: !canListProfessional ? 'Sem  permissao de listar profissionais' : 'Selecione',
        procedure: 'Selecione',
        status: 'Agendado',
        color: '#c2c4d6',
        observations: '',
        selectedDayIndex: null,
        date: null,
        startTime: null,
        endTime: null,
        recurrence: 'Não se repete'
    })

    const dropdownRefs = {
        client: useRef(null),
        professional: useRef(null),
        procedures: useRef(null),
        status: useRef(null),
        color: useRef(null),
        day: useRef(null),
        dateBegin: useRef(null),
        dateEnd: useRef(null),
        recurrence: useRef(null)
    };

    const [alert, setAlert] = useState({ message: '', type: 'error', visible: false });

    useEffect(() => {
        const handleClickOutside = (event) => {
            Object.keys(dropdownRefs).forEach((key) => {
                if (dropdownRefs[key].current && !dropdownRefs[key].current.contains(event.target) && dropDownState[`isDropDown${key.charAt(0).toUpperCase() + key.slice(1)}Open`]) {
                    setDropDownState((prevState) => ({
                        ...prevState,
                        [`isDropDown${key.charAt(0).toUpperCase() + key.slice(1)}Open`]: false
                    }));
                }
            });
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [dropdownRefs, dropDownState]);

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

    const fetchListClients = async () => {
        const response = await listClients()
    
        response.data.names = response.data.clients.map((client) => client.name)
    
        setClients(response.data)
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

    const hadleChangeClient = () => {
        fetchListClients()
    }

    useEffect(() => {
        if (eventToEdit) {
            setEventData({
                type: eventToEdit.type,
                client: eventToEdit.client,
                professional: eventToEdit.professional,
                procedure: eventToEdit.procedure,
                status: eventToEdit.status,
                color: eventToEdit.color,
                observations: eventToEdit.observations,
                selectedDayIndex: eventToEdit.selected_day_index,
                date: eventToEdit.date.split('/').map(part => part.padStart(2, '0')).join('/'),
                startTime: eventToEdit.start_time,
                endTime: eventToEdit.end_time,
                recurrence: eventToEdit.recurrence
            })
            const [day, month, year] = eventToEdit.date.split('/')
            setDateMiniCalendar(day + '/' + (month - 1) + '/' + year)
        } else {
            setEventData((prevState) => ({
                ...prevState,
                client: !canListClient ? 'Sem permissao de listar cliente' : formOptions.clients.length > 0 ? 'Selecione' : 'Cliente não cadastrado',
                procedure: !canListProcedure
                    ? 'Sem permissao de listar procedimentos'
                    : formOptions.procedures.length > 0
                    ? 'Selecione'
                    : 'Procedimento não cadastrado',
                date: newEvent.date.split('/').map(part => part.padStart(2, '0')).join('/'),
                startTime: newEvent.start,
                endTime: newEvent.end
            }))
            const [day, month, year] = newEvent.date.split('/')
            setDateMiniCalendar(day + '/' + (month - 1) + '/' + year)
        }
    }, [eventToEdit])

    useEffect(() => {
        if (formOptions) {
            setClients(formOptions.clients)
            setProfessionals(formOptions.professionals)
            setProcedures(formOptions.procedures)
            setEventStatus(formOptions.status)
            setEventColors(formOptions.colors)
            setEventRecurrences(formOptions.recurrences)
        }
    }, [])

    const handleSubmit = async (event) => {
        try {
            const clientId = clients?.find((client) => client.name === event.client)?.id;
            const professionalId = professionals?.find((professional) => professional.name === event.professional)?.id;
            const procedureId = procedures?.find((procedure) => procedure.name === event.procedure)?.id;
            const statusId = status?.find((status) => status.name === event.status)?.id;
            const colorId = colors?.find((color) => color.hash === event.color)?.id;
            const recurrenceId = recurrences?.find((recurrence) => recurrence.name === event.recurrence)?.id;

            if (!clientId) {
                setAlert({ message: 'Erro: Cliente precisa ser preenchido.', type: 'error', visible: true });
                return;
            }
            if (!professionalId) {
                setAlert({ message: 'Erro: Profissional precisa ser preenchido.', type: 'error', visible: true });
                return;
            }
            if (!procedureId) {
                setAlert({ message: 'Erro: Procedimento precisa ser preenchido.', type: 'error', visible: true });
                return;
            }
            if (!event.observations) {
                setAlert({ message: 'Erro: Observações precisam ser preenchidas.', type: 'error', visible: true });
                return;
            }
            if (!event.date) {
                setAlert({ message: 'Erro: Data precisa ser preenchida.', type: 'error', visible: true });
                return;
            }
            if (!event.startTime) {
                setAlert({ message: 'Erro: Hora de início precisa ser preenchida.', type: 'error', visible: true });
                return;
            }
            if (!event.endTime) {
                setAlert({ message: 'Erro: Hora de fim precisa ser preenchida.', type: 'error', visible: true });
                return;
            }

            const [day, month, year] = event.date.split('/').map(Number);
            const date = new Date(year, month - 1, day); // month - 1 porque os meses começam em 0

            const data = {
                event_type: event.type,
                client_id: clientId,
                professional_id: professionalId,
                event_procedure_id: procedureId,
                event_status_id: statusId,
                event_color_id: colorId,
                observations: event.observations,
                selected_day_index: date.getDay(),
                date: event.date.split('/').reverse().join('-'),
                start_event: event.startTime,
                end_event: event.endTime,
                event_recurrence_id: recurrenceId
            };

            const output = eventToEdit ? await updateEvent(eventToEdit.id, data) : await postEvent(data);

            onEventChange();
            onClose();
        } catch (error) {
            setAlert({ message: 'Erro ao salvar evento: ' + error.message, type: 'error', visible: true });
            console.error('Erro ao salvar evento:', error);
        }
    }

    return (
        <div className={style.overlayContainer}>
            {alert.visible && <AlertMessage message={alert.message} type={alert.type} onClose={() => setAlert({ ...alert, visible: false })} />}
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
                                {types.map((type, index) => (
                                    <span
                                        key={index}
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
                                    ref={dropdownRefs.client}
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Cliente*"
                                    selected={eventData.client}
                                    options={clients.names}
                                    isOpen={dropDownState.isDropDownClientOpen}
                                    onToggle={canListClient && clients.names ? () => handleDropDown('isDropDownClientOpen') : null}
                                    onSelect={(client) => handleSelect('client', client)}
                                    onRegister={() => handleModal('modalClient')}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    ref={dropdownRefs.professional}
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Profissional*"
                                    selected={eventData.professional}
                                    options={professionals.map(professional => professional.name)}
                                    isOpen={dropDownState.isDropDownProfessionalOpen}
                                    onToggle={canListProfessional && professionals.length > 0 ? () => handleDropDown('isDropDownProfessionalOpen') : null}
                                    onSelect={(professional) => handleSelect('professional', professional)}
                                />
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    ref={dropdownRefs.procedures}
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Procedimentos*"
                                    selected={eventData.procedure}
                                    options={procedures.names}
                                    isOpen={dropDownState.isDropDownProceduresOpen}
                                    onToggle={procedures.names ? () => handleDropDown('isDropDownProceduresOpen') : null}
                                    onSelect={(procedure) => handleSelect('procedure', procedure)}
                                />
                            </div>
                            <div className={style.formFieldGroupStatus}>
                                <label className="textSemiBold">Status*</label>
                                <div ref={dropdownRefs.status} onClick={() => handleDropDown('isDropDownStatusOpen')} className={style.categoryInputWrapper}>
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
                                            {status.map((status, index) => (
                                                <div
                                                    key={index}
                                                    className={classNames('text', style.itemDropDown, {
                                                        active: eventData.status === status.name,
                                                        hoverBgCursorPink: eventData.status !== status.name
                                                    })}
                                                    onClick={() => handleSelect('status', status.name)}
                                                >
                                                    <span>{status.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={style.formFieldGroupColor}>
                                <label className="textSemiBold">Cor*</label>
                                <div ref={dropdownRefs.color} onClick={() => handleDropDown('isDropDownColorOpen')} className={style.categoryInputWrapper}>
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
                                            {colors.map((color, index) => (
                                                <div
                                                    key={index}
                                                    className={classNames('text', style.itemDropDown, {
                                                        active: eventData.color === color.hash,
                                                        hoverBgCursorPink: eventData.color !== color.hash
                                                    })}
                                                    onClick={() => handleSelect('color', color.hash)}
                                                >
                                                    <span
                                                        className={style.colorItem}
                                                        value={color.hash}
                                                        style={{ backgroundColor: color.hash }}
                                                    ></span>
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
                                    placeholder='Digite'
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
                                <div ref={dropdownRefs.day} className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={style.textInputDay}
                                        placeholder="Digite"
                                        value={eventData.date || ''}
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
                                <div ref={dropdownRefs.dateBegin} className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={classNames(style.textInput, {
                                            [style.customSelectActive]: dropDownState.isDropDownDateBeginOpen
                                        })}
                                        placeholder="Digite"
                                        value={eventData.startTime || ''}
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
                                <div ref={dropdownRefs.dateEnd} className={style.categoryInputWrapper}>
                                    <input
                                        type="text"
                                        className={classNames(style.textInput, {
                                            [style.customSelectActive]: dropDownState.isDropDownDateEndOpen
                                        })}
                                        placeholder="Digite"
                                        value={eventData.endTime || ''}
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
                        {/* <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    ref={dropdownRefs.recurrence}
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelect: { width: '337px' },
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Recorrência"
                                    selected={eventData.recurrence}
                                    options={recurrences.names}
                                    isOpen={dropDownState.isDropDownRecurrenceOpen}
                                    onToggle={() => handleDropDown('isDropDownRecurrenceOpen')}
                                    onSelect={(recurrences) => handleSelect('recurrence', recurrences)}
                                />
                            </div>
                        </div> */}
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button
                        className={classNames(style.primaryActionButton, {
                            [style.disabled]: eventToEdit ? !canEditEvent : !canCreateEvent
                        })}
                        disabled={eventToEdit ? !canEditEvent : !canCreateEvent}
                        onClick={() => handleSubmit(eventData)}
                        title={
                            eventToEdit
                                ? !canEditEvent
                                    ? 'Você não tem acesso para editar este evento'
                                    : ''
                                : !canCreateEvent
                                ? 'Você não tem acesso para registrar este evento'
                                : ''
                        }
                    >
                        {eventToEdit ? 'Salvar' : 'Registrar'}
                    </button>
                </div>
            </div>

            {modal.modalClient && <ModalClient onClose={() => handleModal('modalClient')} onEventChange={hadleChangeClient} />}
            {modal.modalAlert && (
                <AlertModal
                    onClose={() => handleModal('modalAlert')}
                    text=""
                    subText="Esta ação não poderá ser desfeita."
                    type="item"
                    proceed={setProceed}
                />
            )}
            {modal.modalDeleteItem && (
                <DeleteItemModal onClose={() => handleModal('modalDeleteItem')} text="" subText="Esta ação não poderá ser desfeita." type="item" />
            )}
        </div>
    )
}
