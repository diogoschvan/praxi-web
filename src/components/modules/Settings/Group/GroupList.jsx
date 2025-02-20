import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/settings/group/GroupList.module.css'

import { listGroups, updateGroup, deleteGroup, deleteGroupPermissions } from '@/pages/api/Settings/group'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import GroupPermissionsModal from '@/components/modais/GroupPermissionsModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'
import PlusButton from '@/components/utilities/PlusButton'

export default function GroupList({setFilterState }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [modals, setModals] = useState({
        isRegisterGroupOpen: false,
        isDeleteItemOpen: false
    })
    const [groups, setGroups] = useState([])
    const [pagination, setPagination] = useState({ meta: {}, links: {} })
    const [isLoading, setIsLoading] = useState(true) // Estado para controlar o carregamento
    const [selectedGroupId, setSelectedGroupId] = useState(null)
    const [groupToEdit, setGroupToEdit] = useState(null)
    const [groupToDelete, setGroupToDelete] = useState(null)

    const fetchListGroups = async () => {
        setIsLoading(true) // Ativa o estado de carregamento
        try {
            const response = await listGroups()
            setGroups(response.data.groups || []) // Atualiza a lista de produtos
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

    const toggleGroupStatus = (groupId) => {
        setGroups((prevGroups) =>
            prevGroups.map((group) => {
                if (group.id === groupId) {
                    const updatedGroup = { ...group, status: !group.status }
                    updateGroup(groupId, updatedGroup)
                    return updatedGroup
                }
                return group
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

    const handleEditGroup = (group) => {
        setGroupToEdit(group)
        toggleModal('isRegisterGroupOpen', true)
    }

    const handleDeleteGroup = (groupId) => {
        setGroupToDelete(groupId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setGroupToEdit(null)
        toggleModal('isRegisterGroupOpen', false)
    }

    const confirmDeleteGroup = async () => {
        try {
            await deleteGroupPermissions(groupToDelete)
            await deleteGroup(groupToDelete)
            fetchListGroups()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        fetchListGroups()
    }, [])

    const isListEmpty = groups.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando
    const canEdit = permissions.includes('system.group.update')
    const canView = permissions.includes('system.group.show')
    const canDelete = permissions.includes('system.group.delete')

    return (
        <div className={classNames(style.wrapper, 'flexColumnCenterGap5')}>
            <div className={style.container}>
                {isLoading ? (
                    <div className="loading-spinner" style={{ width: '1112px', height: '456px' }}>
                        Carregando...
                    </div>
                ) : isListEmpty ? (
                    <EmptyListMessage
                        onAddItemClick={() => toggleModal('isRegisterGroupOpen', true)}
                        text="Hmm, está vazio por aqui!"
                        subText="Nenhum registro encontrado"
                        hasButton
                    />
                ) : (
                    <>
                        <div className={style.header}>
                            <span className={classNames(style.headerItem, 'textSemiBold')}>Categorias</span>
                            <div className="flexCenter">
                                <span className={classNames(style.headerActive, 'textSemiBold')}>Ativo</span>
                                <span className={style.headerEdit}>
                                    <GearIcon className="icon" />
                                </span>
                            </div>
                        </div>
                        {groups.map((group) => (
                            <div key={group.id} className={style.row}>
                                <span className={classNames(style.rowItem, 'text')}>{group.name}</span>
                                <div className="flexCenter">
                                    <span className={classNames(style.rowActive, 'text')}>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={group.status}
                                                onChange={() => toggleGroupStatus(group.id)}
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
                                            onClick={() => setSelectedGroupId((prevId) => (prevId === group.id ? null : group.id))}
                                            className={classNames('containerIcon hoverBgCursorOnly', {
                                                [style.containerIconSelected]: selectedGroupId === group.id
                                            })}
                                        >
                                            <OptionIcon className={style.optionIcon} />
                                        </span>
                                        {selectedGroupId === group.id && (
                                            <div className={style.options}>
                                                <div
                                                    className={classNames(style.optionsItem, {
                                                        [style.disabled]: !canView,
                                                        hoverBgCursorFill: canView
                                                    })}
                                                    onClick={canView ? () => handleEditGroup(group.id) : null}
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
                                                    onClick={canDelete ? () => handleDeleteGroup(group.id) : null}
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

            {!isListEmpty && <PlusButton handleClick={() => toggleModal('isRegisterGroupOpen', true)} />}

            {!isLoading && !isListEmpty && <Pagination pagination={pagination} handlePagination={handlePagination} />}

            {modals.isRegisterGroupOpen && <GroupPermissionsModal onClose={onClose} groupId={groupToEdit} onEventChange={fetchListGroups} />}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteGroup}
                />
            )}
        </div>
    )
}
