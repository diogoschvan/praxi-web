import React, { useEffect, useState } from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/GroupPermissionsModal.module.css'

import { getGroup, postGroup, updateGroup, getPermissionsGroup, assignPermissionsToGroup, updateGroupPermissions } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import CloseIcon from '@/assets/icons/CloseIcon'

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

    const handleSubmit = async (group) => {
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
    }, [groupId])

    useEffect(() => {
        fetchListPermissions()
    }, [])

    const localPermissions = JSON.parse(localStorage.getItem('user_permissions'))
    const canEdit = localPermissions.includes('system.group.update')

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{groupId ? 'Atualizar Grupo de Permissões' : 'Novo Grupo de Permissões'}</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.modalBody}>
                    <div className={style.formSection}>
                        <div className={style.formFieldGroup}>
                            <label className="text">Nome*</label>
                            <input
                                type="text"
                                className={style.textInput}
                                placeholder="Digite"
                                value={group?.name}
                                onChange={(e) => setGroup((group) => ({ ...group, name: e.target.value }))}
                            />
                        </div>
                        <div>
                            <label className="text">Ativo</label>
                            <span className={style.toggleSwitchContainer}>
                                <label className="switch">
                                    <input type="checkbox" checked={group?.status} onChange={handleToggle} />
                                    <span className="slider round"></span>
                                </label>
                            </span>
                        </div>
                    </div>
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
                                <summary className={classNames('textSemiBold', style.summary)}>Agendamento</summary>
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
                                <summary className={classNames('textSemiBold', style.summary)}>Sistema</summary>
                                <div className={style.permissionsContainer}>
                                    {permissions.system.map((permission) => (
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
                </div>

                <div className={style.modalActionsBar}>
                    <button
                        className={classNames(style.primaryActionButton, {
                            [style.disabled]: groupId && !canEdit
                        })}
                        onClick={groupId ? (canEdit ? () => handleSubmit(group) : null) : () => handleSubmit(eventProcedure)}
                        title={groupId && !canEdit ? 'Você não tem acesso para atualizar as informações' : ''}
                    >
                        {groupId ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
        </div>
    )
}
