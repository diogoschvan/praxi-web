import React, { useEffect, useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/GroupPermissionsModal.module.css'

import { getGroup, postGroup, updateGroup, getPermissionsGroup, assignPermissionsToGroup, updateGroupPermissions } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import CloseIcon from '@/assets/icons/CloseIcon'
import Loader from '@/components/Loader' // Import the Loader component
import AlertMessage from '@/components/utilities/AlertMessage' // Import the AlertMessage component

export default function GroupPermissionsModal({ onClose, groupId, onEventChange }) {
    const [group, setGroup] = useState({
        name: '',
        status: true
    })
    const [permissions, setPermissions] = useState({
        stock: [],
        scheduling: [],
        system: []
    })
    const [groupPermissions, setGroupPermissions] = useState([])
    const [loading, setLoading] = useState(true) // Add loading state
    const [alert, setAlert] = useState(null) // Add alert state

    const fetchListPermissions = async () => {
        try {
            const response = await listPermissions()
            setPermissions(response.data || [])
        } catch (error) {
            console.error('Error fetching products:', error)
        }
    }

    const fetchGetGroup = async (id) => {
        const response = await getGroup(id)
        setGroup(response.data)
    }

    const fetchgetPermissionsGroup = async (id) => {
        const response = await getPermissionsGroup(id)
        setGroupPermissions(response.data || [])
    }

    const handleToggle = () => {
        setGroup((prev) => ({ ...prev, status: !prev?.status }))
    }

    const handleTogglePermissions = (permissionId) => {
        setGroupPermissions((prev) => {
            if (prev.includes(permissionId)) {
                return prev.filter((id) => id !== permissionId)
            } else {
                return [...prev, permissionId]
            }
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault() // Prevent default form submission

        if ((groupId && !canEdit) || (!groupId && !canCreate)) {
            setAlert({ message: 'Você não tem permissão para realizar esta ação.', type: 'error' })
            return
        }

        if (!group.name) {
            setAlert({ message: 'O nome do grupo é obrigatório.', type: 'error' })
            return
        }

        const permissionsData = {
            permission_id: groupPermissions
        }

        if (groupId) {
            await updateGroup(groupId, group)
            await updateGroupPermissions(groupId, permissionsData)
        } else {
            const newGroup = await postGroup(group)
            await assignPermissionsToGroup(newGroup.data.id, permissionsData)
        }
        onEventChange()
        onClose()
    }

    useEffect(() => {
        if (groupId) {
            fetchGetGroup(groupId)
            fetchgetPermissionsGroup(groupId)
        }
        fetchListPermissions().then(() => setLoading(false)) // Set loading to false after fetching data
    }, [groupId])

    useEffect(() => {
        fetchListPermissions()
    }, [])

    const localPermissions = JSON.parse(localStorage.getItem('user_permissions'))
    const canEdit = localPermissions.includes('system.group.update')
    const canCreate = localPermissions.includes('system.group.store')

    const grandmasterId = 1 // Define the grandmaster user ID
    const userId = JSON.parse(localStorage.getItem('user_id')) // Get the current user ID

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                {loading && (
                    <div className={style.loaderContainer}>
                        <Loader />
                    </div>
                )}
                {!loading && (
                    <>
                        {alert && <AlertMessage message={alert.message} type={alert.type} onClose={() => setAlert(null)} />}
                        <div className={style.modalHeaderBar}>
                            <h2 className="textBoldTitle">{groupId ? 'Atualizar Grupo de Permissões' : 'Novo Grupo de Permissões'}</h2>
                            <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                                <CloseIcon />
                            </span>
                        </div>

                        <form onSubmit={handleSubmit} className={style.modalBody}>
                            <div className={style.formSection}>
                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Nome*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={group?.name}
                                        required
                                        onChange={(e) => setGroup((group) => ({ ...group, name: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <label className="textSemiBold">Ativo</label>
                                    <span className={style.toggleSwitchContainer}>
                                        <label className="switch">
                                            <input type="checkbox" checked={group?.status} onChange={handleToggle} />
                                            <span className="slider round"></span>
                                        </label>
                                    </span>
                                </div>
                            </div>
                            <div className={style.containerPermissions}>
                                {permissions.stock?.length > 0 && (
                                    <div className={style.formSectionPermissions}>
                                        <div className={style.permissionsGroup}>
                                            <summary className={classNames('textSemiBold', style.summary)}>Estoque</summary>
                                            <div className={style.permissionsContainer}>
                                                {permissions.stock.map((permission) => (
                                                    <div key={permission.id} className={style.permissionItem}>
                                                        <label className="textSemiBold">{permission.display_name}</label>
                                                        <span className={style.toggleSwitchContainer}>
                                                            <label className="switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={groupPermissions?.includes(permission.id)}
                                                                    onChange={() => handleTogglePermissions(permission.id)}
                                                                />
                                                                <span className="slider round"></span>
                                                            </label>
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {permissions.scheduling?.length > 0 && (
                                    <div className={style.formSectionPermissions}>
                                        <div className={style.permissionsGroup}>
                                            <summary className={classNames('textBoldTitle', style.summary)}>Agendamento</summary>
                                            <div className={style.permissionsContainer}>
                                                {permissions.scheduling.map((permission) => (
                                                    <div key={permission.id} className={style.permissionItem}>
                                                        <label className="textSemiBold">{permission.display_name}</label>
                                                        <span className={style.toggleSwitchContainer}>
                                                            <label className="switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={groupPermissions?.includes(permission.id)}
                                                                    onChange={() => handleTogglePermissions(permission.id)}
                                                                />
                                                                <span className="slider round"></span>
                                                            </label>
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {permissions.system?.length > 0 && (
                                    <div className={style.formSectionPermissions}>
                                        <div className={style.permissionsGroup}>
                                            <summary className={classNames('textBoldTitle', style.summary)}>Sistema</summary>
                                            <div className={style.permissionsContainer}>
                                                {permissions.system.map((permission) => {
                                                    if (
                                                        [
                                                            'system.plan.list',
                                                            'system.plan.store',
                                                            'system.plan.show',
                                                            'system.plan.update',
                                                            'system.plan.delete'
                                                        ].includes(permission.name) &&
                                                        userId !== grandmasterId
                                                    ) {
                                                        return null // Hide specific permissions unless the user is the grandmaster
                                                    }
                                                    return (
                                                        <div key={permission.id} className={style.permissionItem}>
                                                            <label className="textSemiBold">{permission.display_name}</label>
                                                            <span className={style.toggleSwitchContainer}>
                                                                <label className="switch">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={
                                                                            permission.name == 'system.user.show' ||
                                                                            permission.name == 'system.group.show' ||
                                                                            groupPermissions?.includes(permission.id)
                                                                        }
                                                                        onChange={() => handleTogglePermissions(permission.id)}
                                                                    />
                                                                    <span
                                                                        className={classNames('slider', 'round', {
                                                                            [style.disabledToggle]:
                                                                                permission.name == 'system.user.show' ||
                                                                                permission.name == 'system.group.show'
                                                                        })}
                                                                        title={
                                                                            permission.name == 'system.user.show' ||
                                                                            permission.name == 'system.group.show'
                                                                                ? 'Esta permissão é obrigatória para o funcionamento do sistema e não pode ser desativada.'
                                                                                : ''
                                                                        }
                                                                    ></span>
                                                                </label>
                                                            </span>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className={style.modalActionsBar}>
                                <button
                                    className={classNames(style.primaryActionButton, {
                                        [style.disabled]: (groupId && !canEdit) || (!canCreate && !groupId)
                                    })}
                                    type="submit"
                                    title={
                                        groupId && !canEdit
                                            ? 'Você não tem acesso para atualizar as informações'
                                            : !canCreate && !groupId
                                            ? 'Você não tem acesso para criar novos grupos'
                                            : ''
                                    }
                                    disabled={(groupId && !canEdit) || (!canCreate && !groupId)} // Disable button if no permissions
                                >
                                    {groupId ? 'Salvar' : 'Cadastrar'}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    )
}
