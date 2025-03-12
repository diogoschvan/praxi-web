import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'

import style from '@/styles/register/client/ClientList.module.css'

import { listClients, updateClient, deleteClient } from '@/pages/api/Register/client'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import ClientModal from '@/components/modais/ClientModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'
import PlusButton from '@/components/utilities/PlusButton'
import useOutsideClick from '@/hooks/UseOutsideClick'
import Loader from '@/components/Loader'

export default function ClientList({ filterState, setFilterState }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [modals, setModals] = useState({
        isRegisterClientOpen: false,
        isDeleteItemOpen: false
    })
    const [clients, setClients] = useState([])
    const [pagination, setPagination] = useState({ meta: {}, links: {} })
    const [isLoading, setIsLoading] = useState(true)
    const [showLoader, setShowLoader] = useState(true)
    const [selectedClientId, setSelectedClientId] = useState(null)
    const [clientToEdit, setClientToEdit] = useState(null)
    const [clientToDelete, setClientToDelete] = useState(null)
    const optionsRef = useRef(null)

    useOutsideClick(optionsRef, () => setSelectedClientId(null))

    const fetchListClient = async (filterState) => {
        setIsLoading(true)
        try {
            const response = await listClients(filterState)

            setClients(response.data.clients || [])
            setPagination({
                meta: response.data.meta || {},
                links: response.data.links || {}
            })
        } catch (error) {
            console.error('Error fetching products:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const toggleModal = (modalName, isOpen = null) => {
        setModals((prev) => ({
            ...prev,
            [modalName]: isOpen !== null ? isOpen : !prev[modalName]
        }))
    }

    const toggleClientStatus = (clientId) => {
        setClients((prevClients) =>
            prevClients.map((client) => {
                if (client.id === clientId) {
                    const updatedClient = { ...client, status: !client.status }
                    updateClient(clientId, updatedClient)
                    return updatedClient
                }
                return client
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

    const handleEditClient = (client) => {
        setClientToEdit(client)
        toggleModal('isRegisterClientOpen', true)
    }

    const handleDeleteClient = (clientId) => {
        setClientToDelete(clientId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setClientToEdit(null)
        toggleModal('isRegisterClientOpen', false)
    }

    const confirmDeleteClient = async () => {
        try {
            await deleteClient(clientToDelete)
            fetchListClient()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        setFilterState((prev) => ({ ...prev, page: 1 }))
        fetchListClient({ ...filterState, page: 1 })
        setShowLoader(true)
        setTimeout(() => setShowLoader(false), 1000)
    }, [filterState.filter, filterState.searchQuery])

    useEffect(() => {
        fetchListClient(filterState)
    }, [filterState.page, filterState.perPage, filterState.url])

    useEffect(() => {
        setTimeout(() => setShowLoader(false), 1000)
    }, [])

    const isListEmpty = clients.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando
    const canEdit = permissions.includes('scheduling.client.update')
    const canView = permissions.includes('scheduling.client.show')
    const canDelete = permissions.includes('scheduling.client.delete')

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
                        onAddItemClick={() => toggleModal('isRegisterClientOpen', true)}
                        text="Hmm, está vazio por aqui!"
                        subText="Nenhum registro encontrado"
                        hasButton
                    />
                ) : (
                    <>
                        <div className={style.header}>
                            <span className={classNames(style.inputItem, 'textSemiBold')}>Nome</span>
                            <div className="flexCenter">
                                <span className={classNames(style.input, 'textSemiBold')}>Email</span>
                                <span className={classNames(style.input, 'textSemiBold')}>Telefone</span>
                                <span className={classNames(style.inputActive, 'textSemiBold')}>Ativo</span>
                                <span className={style.headerEdit}>
                                    <GearIcon className="icon" />
                                </span>
                            </div>
                        </div>
                        {clients.map((client) => (
                            <div key={client.id} className={style.row}>
                                <span className={classNames(style.inputItem, 'text')}>{client.name}</span>
                                <div className="flexCenter">
                                    <span className={classNames(style.input, 'text')}>{client.email}</span>
                                    <span className={classNames(style.input, 'text')}>{client.phone_number}</span>
                                    <span className={classNames(style.inputActive, 'text')}>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={client.status}
                                                onChange={() => toggleClientStatus(client.id)}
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
                                    <div className={style.rowEdit} ref={optionsRef}>
                                        <span
                                            onClick={() => setSelectedClientId((prevId) => (prevId === client.id ? null : client.id))}
                                            className={classNames('containerIcon hoverBgCursorOnly', {
                                                [style.containerIconSelected]: selectedClientId === client.id
                                            })}
                                        >
                                            <OptionIcon className={style.optionIcon} />
                                        </span>
                                        {selectedClientId === client.id && (
                                            <div className={style.options}>
                                                <div
                                                    className={classNames(style.optionsItem, {
                                                        [style.disabled]: !canView,
                                                        hoverBgCursorFill: canView
                                                    })}
                                                    onClick={canView ? () => handleEditClient(client.id) : null}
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
                                                    onClick={canDelete ? () => handleDeleteClient(client.id) : null}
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

            {!isListEmpty && <PlusButton handleClick={() => toggleModal('isRegisterClientOpen', true)} />}

            {!isLoading && !isListEmpty && <Pagination pagination={pagination} handlePagination={handlePagination} />}

            {modals.isRegisterClientOpen && <ClientModal onClose={onClose} clientId={clientToEdit} onEventChange={fetchListClient} />}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteClient}
                />
            )}
        </div>
    )
}
