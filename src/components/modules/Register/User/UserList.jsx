import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'

import style from '@/styles/register/user/UserList.module.css'

import { listUsers, updateUser, deleteUser } from '@/pages/api/Register/user'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import UserModal from '@/components/modais/UserModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'
import PlusButton from '@/components/utilities/PlusButton'
import useOutsideClick from '@/hooks/UseOutsideClick'
import Loader from '@/components/Loader'

export default function UserList({ filterState, setFilterState }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [modals, setModals] = useState({
        isRegisterUserOpen: false,
        isDeleteItemOpen: false
    })
    const [users, setUsers] = useState([])
    const [pagination, setPagination] = useState({ meta: {}, links: {} })
    const [isLoading, setIsLoading] = useState(true) // Estado para controlar o carregamento
    const [showLoader, setShowLoader] = useState(true)
    const [selectedUserId, setSelectedUserId] = useState(null)
    const [userToEdit, setUserToEdit] = useState(null)
    const [userToDelete, setUserToDelete] = useState(null)
    const optionsRef = useRef(null)

    useOutsideClick(optionsRef, () => setSelectedUserId(null))

    const fetchListUsers = async (filters) => {
        setIsLoading(true) // Ativa o estado de carregamento
        try {
            const response = await listUsers(filters)
            setUsers(response.data.users || []) // Atualiza a lista de produtos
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

    const toggleUserStatus = (userId) => {
        setUsers((prevUsers) =>
            prevUsers.map((user) => {
                if (user.id === userId) {
                    const updatedUser = { ...user, status: !user.status }
                    updateUser(userId, updatedUser)
                    return updatedUser
                }
                return user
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

    const handleEditUser = (user) => {
        setUserToEdit(user)
        toggleModal('isRegisterUserOpen', true)
    }

    const handleDeleteUser = (userId) => {
        setUserToDelete(userId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setUserToEdit(null)
        toggleModal('isRegisterUserOpen', false)
    }

    const confirmDeleteUser = async () => {
        try {
            await deleteUser(userToDelete)
            fetchListUsers()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        setFilterState((prev) => ({ ...prev, page: 1 }))
        fetchListUsers({ ...filterState, page: 1 })
        setShowLoader(true)
        setTimeout(() => setShowLoader(false), 1000)
    }, [filterState.filter, filterState.searchQuery])

    useEffect(() => {
        fetchListUsers(filterState)
    }, [filterState.page, filterState.perPage, filterState.url])

    useEffect(() => {
        setTimeout(() => setShowLoader(false), 1000)
    }, [])

    const isListEmpty = users.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando

    const canEdit = permissions.includes('system.user.update')
    const canShow = permissions.includes('system.user.show')
    const canDelete = permissions.includes('system.user.delete')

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
                        onAddItemClick={() => toggleModal('isRegisterUserOpen', true)}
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
                        {users.map((user) => (
                            <div key={user.id} className={style.row}>
                                <span className={classNames(style.inputItem, 'text')}>{user.name}</span>
                                <div className="flexCenter">
                                    <span className={classNames(style.input, 'text', style.email, 'truncate')} title={user.email}>{user.email}</span>
                                    <span className={classNames(style.input, 'text')}>{user.phone_number}</span>

                                    <span className={classNames(style.inputActive, 'text')}>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={user.status}
                                                onChange={() => toggleUserStatus(user.id)}
                                                disabled={!canEdit}
                                            />
                                            <span
                                                className={classNames('slider', ' round', {
                                                    [style.disabledToggle]: !canEdit,
                                                    sliderDisabled: user.id == localStorage.getItem('user_id')
                                                })}
                                                title={
                                                    !canEdit || user.id == localStorage.getItem('user_id')
                                                        ? 'Você não tem acesso para editar as informações'
                                                        : ''
                                                }
                                            ></span>
                                        </label>
                                    </span>

                                    <div className={style.rowEdit}>
                                        <span
                                            onClick={() => setSelectedUserId((prevId) => (prevId === user.id ? null : user.id))}
                                            className={classNames('containerIcon hoverBgCursorOnly', {
                                                [style.containerIconSelected]: selectedUserId === user.id
                                            })}
                                        >
                                            <OptionIcon className={style.optionIcon} />
                                        </span>
                                        {selectedUserId === user.id && (
                                            <div className={style.options} ref={optionsRef}>
                                                <div
                                                    className={classNames(style.optionsItem, {
                                                        [style.disabled]: !canShow,
                                                        hoverBgCursorFill: canShow
                                                    })}
                                                    onClick={canShow ? () => handleEditUser(user.id) : null}
                                                    title={!canShow ? 'Você não tem acesso para visualizar as informações' : ''}
                                                >
                                                    <EditIcon className="icon colorIconDefault" />
                                                    <span className="text">Editar</span>
                                                </div>
                                                <div
                                                    className={classNames(style.optionsItem, {
                                                        [style.disabled]: !canDelete || user.id == localStorage.getItem('user_id'),
                                                        hoverBgCursorStroke: canDelete && user.id != localStorage.getItem('user_id')
                                                    })}
                                                    onClick={
                                                        canDelete && user.id != localStorage.getItem('user_id')
                                                            ? () => handleDeleteUser(user.id)
                                                            : null
                                                    }
                                                    title={
                                                        !canDelete || user.id == localStorage.getItem('user_id')
                                                            ? 'Você não tem acesso para deletar as informações'
                                                            : ''
                                                    }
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

            {!isListEmpty && <PlusButton handleClick={() => toggleModal('isRegisterUserOpen', true)} />}

            {!isLoading && !isListEmpty && <Pagination pagination={pagination} handlePagination={handlePagination} />}

            {modals.isRegisterUserOpen && <UserModal onClose={onClose} userId={userToEdit} onEventChange={fetchListUsers} />}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteUser}
                />
            )}
        </div>
    )
}
