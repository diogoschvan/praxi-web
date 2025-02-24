import React, { useEffect, useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/EventProcedureModal.module.css'

import { getEventProcedure, postEventProcedure, updateEventProcedure } from '@/pages/api/Scheduling/eventProcedure'
import CloseIcon from '@/assets/icons/CloseIcon'
import AlertMessage from '@/components/utilities/AlertMessage'

export default function EventProcedureModal({ onClose, eventProcedureId, onEventChange }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [eventProcedure, setEventProcedure] = useState({
        name: '',
        status: true
    })
    const [alertMessage, setAlertMessage] = useState(null)

    const handleToggle = () => {
        setEventProcedure((prev) => ({ ...prev, status: !prev?.status }))
    }

    const fetchGetEventProcedure = async (id) => {
        const response = await getEventProcedure(id)
        setEventProcedure(response.data)
    }

    const handleSubmit = async (eventProcedure) => {
        if (!eventProcedure.name) {
            setAlertMessage({ message: 'O campo nome é obrigatório', type: 'error' })
            return
        }
        eventProcedureId ? await updateEventProcedure(eventProcedureId, eventProcedure) : await postEventProcedure(eventProcedure)
        onEventChange()
        onClose()
    }

    useEffect(() => {
        if (eventProcedureId) {
            fetchGetEventProcedure(eventProcedureId)
        }
    }, [eventProcedureId])

    const canEdit = permissions.includes('scheduling.eventProcedure.update')
    const canCreate = permissions.includes('scheduling.eventProcedure.store')

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{eventProcedureId ? 'Atualizar Procedimento' : 'Novo Procedimento'}</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.formSection}>
                    <div className={style.formFieldGroup}>
                        <label className="text">Nome*</label>
                        <input
                            type="text"
                            className={style.textInput}
                            placeholder="Digite"
                            value={eventProcedure?.name}
                            onChange={(e) => setEventProcedure((eventProcedure) => ({ ...eventProcedure, name: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label className="text">Ativo</label>
                        <span className={style.toggleSwitchContainer}>
                            <label className="switch">
                                <input type="checkbox" checked={eventProcedure?.status} onChange={handleToggle} />
                                <span className="slider round"></span>
                            </label>
                        </span>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button
                        className={classNames(style.primaryActionButton, {
                            [style.disabled]: (eventProcedureId && !canEdit) || (!canCreate && !eventProcedureId)
                        })}
                        onClick={
                            eventProcedureId ? (canEdit ? () => handleSubmit(eventProcedure) : null) : canCreate ? () => handleSubmit(eventProcedure) : null
                        }
                        title={
                            eventProcedureId && !canEdit
                                ? 'Você não tem acesso para atualizar as informações'
                                : !canCreate && !eventProcedureId
                                ? 'Você não tem acesso para criar novos procedimentos'
                                : ''
                        }
                    >
                        {eventProcedureId ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
            {alertMessage && <AlertMessage message={alertMessage.message} type={alertMessage.type} onClose={() => setAlertMessage(null)} />}
        </div>
    )
}
