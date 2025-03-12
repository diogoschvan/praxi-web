import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'

import style from '@/styles/register/eventProcedure/EventProcedureList.module.css'

import { listEventProcedures, updateEventProcedure, deleteEventProcedure } from '@/pages/api/Scheduling/eventProcedure'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import EventProcedureModal from '@/components/modais/EventProcedureModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'
import PlusButton from '@/components/utilities/PlusButton'
import useOutsideClick from '@/hooks/UseOutsideClick'
import Loader from '@/components/Loader'

export default function EventProcedureList({ filterState, setFilterState }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [modals, setModals] = useState({
        isRegisterEventProcedureOpen: false,
        isDeleteItemOpen: false
    })
    const [eventProcedures, setEventProcedures] = useState([])
    const [pagination, setPagination] = useState({ meta: {}, links: {} })
    const [isLoading, setIsLoading] = useState(true) // Estado para controlar o carregamento
    const [showLoader, setShowLoader] = useState(true)
    const [selectedEventProcedureId, setSelectedEventProcedureId] = useState(null)
    const [eventProcedureToEdit, setEventProcedureToEdit] = useState(null)
    const [eventProcedureToDelete, setEventProcedureToDelete] = useState(null)
    const optionsRef = useRef(null)

    useOutsideClick(optionsRef, () => setSelectedEventProcedureId(null))

    const fetchListEventProcedures = async (filterState) => {
        setIsLoading(true) // Ativa o estado de carregamento
        try {
            const response = await listEventProcedures(filterState)
            setEventProcedures(response.data.procedures || []) // Atualiza a lista de produtos
            setPagination({
                meta: response.data.meta || {},
                links: response.data.links || {}
            })
        } catch (error) {
            console.error('Error fetching products:', error)
        } finally {
            setIsLoading(false) // Desativa o estado de carregamento
        }
    }

    const toggleModal = (modalName, isOpen = null) => {
        setModals((prev) => ({
            ...prev,
            [modalName]: isOpen !== null ? isOpen : !prev[modalName]
        }))
    }

    const toggleEventProcedureStatus = (eventProcedureId) => {
        setEventProcedures((prevEventProcedures) =>
            prevEventProcedures.map((eventProcedure) => {
                if (eventProcedure.id === eventProcedureId) {
                    const updatedEventProcedure = { ...eventProcedure, status: !eventProcedure.status }
                    updateEventProcedure(eventProcedureId, updatedEventProcedure)
                    return updatedEventProcedure
                }
                return eventProcedure
            })
        )
    }

    const handlePagination = (perPage, url) => {
        setFilterState((prev) => ({
            ...prev,
            page: url ? null : pagination.meta.current_page,
            perPage: perPage,
            url: url
        }))
    }

    const handleEditEventProcedure = (eventProcedure) => {
        setEventProcedureToEdit(eventProcedure)
        toggleModal('isRegisterEventProcedureOpen', true)
    }

    const handleDeleteEventProcedure = (eventProcedureId) => {
        setEventProcedureToDelete(eventProcedureId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setEventProcedureToEdit(null)
        toggleModal('isRegisterEventProcedureOpen', false)
    }

    const confirmDeleteEventProcedure = async () => {
        try {
            await deleteEventProcedure(eventProcedureToDelete)
            fetchListEventProcedures()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        setFilterState((prev) => ({ ...prev, page: 1 }))
        fetchListEventProcedures({ ...filterState, page: 1 })
        setShowLoader(true)
        setTimeout(() => setShowLoader(false), 1000)
    }, [filterState.filter, filterState.searchQuery])

    useEffect(() => {
        fetchListEventProcedures(filterState)
    }, [filterState.page, filterState.perPage, filterState.url])

    useEffect(() => {
        setTimeout(() => setShowLoader(false), 1000)
    }, [])

    const isListEmpty = eventProcedures.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando
    const canEdit = permissions.includes('scheduling.eventProcedure.update')
    const canView = permissions.includes('scheduling.eventProcedure.show')
    const canDelete = permissions.includes('scheduling.eventProcedure.delete')

    return (
        <div className={classNames(style.wrapper, 'flexColumnCenterGap5')}>
            <div
                className={classNames(style.container, {
                    [style.containerLoading]: showLoader
                })}
            >
                {showLoader && <Loader />}
                {isListEmpty ? (
                    <EmptyListMessage
                        onAddItemClick={() => toggleModal('isRegisterEventProcedureOpen', true)}
                        text="Hmm, está vazio por aqui!"
                        subText="Nenhum registro encontrado"
                        hasButton
                    />
                ) : (
                    <>
                        <div className={style.header}>
                            <span className={classNames(style.headerItem, 'textSemiBold')}>Nome</span>
                            <div className="flexCenter">
                                <span className={classNames(style.headerActive, 'textSemiBold')}>Ativo</span>
                                <span className={style.headerEdit}>
                                    <GearIcon className="icon" />
                                </span>
                            </div>
                        </div>
                        {eventProcedures.map((eventProcedure) => (
                            <div key={eventProcedure.id} className={style.row}>
                                <span className={classNames(style.rowItem, 'text')}>{eventProcedure.name}</span>
                                <div className="flexCenter">
                                    <span className={classNames(style.rowActive, 'text')}>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={eventProcedure.status}
                                                onChange={() => toggleEventProcedureStatus(eventProcedure.id)}
                                                disabled={!canEdit}
                                            />
                                            <span
                                                className={classNames('slider', ' round', {
                                                    [style.disabledToggle]: !canEdit
                                                })}
                                                title={!canEdit ? 'Você não tem acesso para editar as informações' : ''}
                                            ></span>
                                        </label>
                                    </span>
                                    <div className={style.rowEdit}>
                                        <span
                                            onClick={() =>
                                                setSelectedEventProcedureId((prevId) => (prevId === eventProcedure.id ? null : eventProcedure.id))
                                            }
                                            className={classNames('containerIcon hoverBgCursorOnly', {
                                                [style.containerIconSelected]: selectedEventProcedureId === eventProcedure.id
                                            })}
                                        >
                                            <OptionIcon className={style.optionIcon} />
                                        </span>
                                        {selectedEventProcedureId === eventProcedure.id && (
                                            <div className={style.options} ref={optionsRef}>
                                                <div
                                                    className={classNames(style.optionsItem, {
                                                        [style.disabled]: !canView,
                                                        hoverBgCursorFill: canView
                                                    })}
                                                    onClick={canView ? () => handleEditEventProcedure(eventProcedure.id) : null}
                                                    title={!canView ? 'Você não tem acesso para visualizar as informações' : ''}
                                                >
                                                    <EditIcon className="icon colorIconDefault" />
                                                    <span className="text">Editar</span>
                                                </div>
                                                <div
                                                    className={classNames(style.optionsItem, {
                                                        [style.disabled]: !canDelete,
                                                        hoverBgCursorStroke: canDelete
                                                    })}
                                                    onClick={canDelete ? () => handleDeleteEventProcedure(eventProcedure.id) : null}
                                                    title={!canDelete ? 'Você não tem acesso para deletar as informações' : ''}
                                                >
                                                    <TrashIcon className="icon colorIconDefaultStroke" />
                                                    <span className="text">Deletar</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </>
                )}
            </div>

            {!isListEmpty && <PlusButton handleClick={() => toggleModal('isRegisterEventProcedureOpen', true)} />}

            {!isLoading && !isListEmpty && <Pagination pagination={pagination} handlePagination={handlePagination} />}

            {modals.isRegisterEventProcedureOpen && (
                <EventProcedureModal onClose={onClose} eventProcedureId={eventProcedureToEdit} onEventChange={fetchListEventProcedures} />
            )}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteEventProcedure}
                />
            )}
        </div>
    )
}
