import React, { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/UserModal.module.css'

import { getUser, getUserPermissions, postUser, updateUser, assignPermissionsToUser, updateUserPermissions } from '@/pages/api/Register/user'
import { getPermissionsGroup } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import CloseIcon from '@/assets/icons/CloseIcon'

export default function UserModal({ onClose, userId, onEventChange }) {
    const [user, setUser] = useState({
        username: '',
        name: '',
        email: '',
        phone_number: '',
        date_of_birth: '',
        cpf_number: '',
        gender: '',
        send_notification_email: false,
        send_notification_sms: false,
        send_notification_whatsapp: false,
        path_image: 'storage/images/default_user_image.png',
        password: '',
        is_professional: false,
        group_id: '',
        group: '',
        status: true
    })

    const [groupPermissions, setGroupPermissions] = useState([])
    const [userPermissions, setUserPermissions] = useState([])
    const [permissions, setPermissions] = useState({
        stock: [],
        scheduling: [],
        system: []
    })

    const [imagePreview, setImagePreview] = useState(null)
    const [imageBase64, setImageBase64] = useState(null)

    const fetchGetUser = async (userId) => {
        try {
            const response = await getUser(userId)

            if (response.data) {
                response.data.date_of_birth = response.data.date_of_birth?.split('-').reverse().join('/')
                setUser(response.data)
            } else {
                setUser([])
            }
        } catch (error) {
            console.error('Error fetching user:', error)
        }
    }

    const fetchGetUserPermissions = async (userId, groupId) => {
        try {
            const [responseUserPermission, responseGroupPermission] = await Promise.all([
                getUserPermissions(userId),
                groupId ? getPermissionsGroup(groupId) : Promise.resolve({ data: [] })
            ])

            console.log(responseUserPermission, responseGroupPermission)

            const individualPermissions = responseUserPermission.data || []
            const groupPermissions = responseGroupPermission.data || []

            setGroupPermissions(groupPermissions)
            setUserPermissions(individualPermissions)
        } catch (error) {
            console.error('Error fetching user permissions:', error)
        }
    }

    const fetchListPermissions = async () => {
        try {
            const response = await listPermissions()
            setPermissions(response.data || [])
        } catch (error) {
            console.error('Error fetching products:', error)
        }
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result)
                setImageBase64(reader.result.split(',')[1])
            }
            reader.readAsDataURL(file)
        }
    }

    const handleToggle = (field) => {
        setUser((prevState) => ({
            ...prevState,
            [field]: !prevState[field]
        }))
    }

    const handleTogglePermissions = (permissionId) => {
        if (groupPermissions.includes(permissionId)) {
            // Não permite alteração de permissões do grupo
            return
        }

        setUserPermissions(
            (prevPermissions) =>
                prevPermissions.includes(permissionId)
                    ? prevPermissions.filter((id) => id !== permissionId) // Remove a permissão
                    : [...prevPermissions, permissionId] // Adiciona a permissão
        )
    }

    const handleSubmit = async () => {
        const userData = {
            ...user,
            date_of_birth: user.date_of_birth?.split('/').reverse().join('-'),
            image_base_64: imageBase64
        }

        delete userData.path_image

        const permissionsData = {
            permission_id: userPermissions
        }

        try {
            if (userId) {
                await updateUser(userId, userData)
                await updateUserPermissions(userId, permissionsData)
            } else {
                const newUser = await postUser(userData)
                await assignPermissionsToUser(newUser.data.id, permissionsData)
            }

            onEventChange()
            onClose()
        } catch (error) {
            console.error('Error saving user or permissions:', error)
        }
    }

    useEffect(() => {
        if (userId) {
            fetchGetUser(userId)
        }
    }, [userId])

    useEffect(() => {
        if (user.id) {
            fetchGetUserPermissions(user.id, user.group_id)
        }
    }, [user.id])

    useEffect(() => {
        fetchListPermissions()
    }, [])

    const localPermissions = JSON.parse(localStorage.getItem('user_permissions'))
    const canEdit = localPermissions.includes('system.user.update')

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{userId ? 'Editar usuario' : 'Cadastrar usuario'}</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.modalBody}>
                    <div className={style.itemFormContainer}>
                        <div className={style.formRowLayout}>
                            <div className={style.imageFieldSection}>
                                <label className="textSemiBold" htmlFor="imageInput">
                                    Foto
                                </label>
                                <div className={classNames(style.imageUploadWrapper, 'flexCenter')}>
                                    <div className={style.imagePreviewBox}>
                                        <span className="flexCenter">
                                            {imagePreview ? (
                                                <img className={style.imagePreview} title="Usuario" src={imagePreview} alt="Usuario" />
                                            ) : (
                                                <img
                                                    className={style.imagePreview}
                                                    title="Usuario"
                                                    src={process.env.NEXT_PUBLIC_API_URL + '/' + user.path_image}
                                                    alt="Usuario"
                                                />
                                            )}
                                        </span>
                                    </div>
                                    <div className={style.uploadInstructionsContainer}>
                                        <span className="textSemiBold">Selecione um arquivo JPG ou PNG do seu dispositivo</span>
                                        <label className={classNames(style.imageUploadButton, 'text')} htmlFor="imageInput">
                                            Escolher imagem
                                        </label>
                                        <input
                                            id="imageInput"
                                            type="file"
                                            accept="image/*"
                                            style={{ display: 'none' }}
                                            onChange={handleImageChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className={style.formSection}>
                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Usuario*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={user.username}
                                        onChange={(e) => setUser({ ...user, username: e.target.value })}
                                    />
                                </div>

                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Nome*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={user.name}
                                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Código de barras e Ativo */}
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Email*</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.email}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Telefone</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.phone_number}
                                    onChange={(e) => setUser({ ...user, phone_number: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Data de nascimento</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.date_of_birth}
                                    onChange={(e) => setUser({ ...user, date_of_birth: e.target.value })}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">CPF</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.cpf_number}
                                    onChange={(e) => setUser({ ...user, cpf_number: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Sexo</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.gender}
                                    onChange={(e) => setUser({ ...user, gender: e.target.value })}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Profissional</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.is_professional}
                                    onChange={(e) => setUser({ ...user, is_professional: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Senha</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.password}
                                    onChange={(e) => setUser({ ...user, password: e.target.value })}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Ativo</label>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={user.status} onChange={() => handleToggle('status')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Permições */}
                    <div className={style.accessSection}>
                        <label className="textBoldTitle">Acessos</label>
                        <div className={style.accessFormRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Grupos</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.group}
                                    onChange={(e) => setUser({ ...user, group: e.target.value })}
                                />
                            </div>
                            {permissions.stock?.length > 0 && (
                                <details className={style.details}>
                                    <summary className={classNames('textSemiBold', style.summary)}>Estoque</summary>
                                    <div className={style.detailsContent}>
                                        {permissions.stock.map((permission) => (
                                            <div key={permission.id} className={style.formFieldGroup}>
                                                <label className="textSemiBold">{permission.display_name}</label>
                                                <span className={style.toggleSwitchContainer}>
                                                    <label className="switch">
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                groupPermissions.includes(permission.id) || // Exibe como ativo se vier do grupo
                                                                userPermissions.includes(permission.id) // Ou se for uma permissão individual
                                                            }
                                                            disabled={groupPermissions.includes(permission.id)} // Bloqueia se for do grupo
                                                            onChange={() => handleTogglePermissions(permission.id)}
                                                        />
                                                        <span className="slider round"></span>
                                                    </label>
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </details>
                            )}

                            {permissions.scheduling?.length > 0 && (
                                <details className={style.details}>
                                    <summary className={classNames('textSemiBold', style.summary)}>Agendamento</summary>
                                    <div className={style.detailsContent}>
                                        {permissions.scheduling.map((permission) => (
                                            <div key={permission.id} className={style.formFieldGroup}>
                                                <label className="textSemiBold">{permission.display_name}</label>
                                                <span className={style.toggleSwitchContainer}>
                                                    <label className="switch">
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                groupPermissions.includes(permission.id) || // Exibe como ativo se vier do grupo
                                                                userPermissions.includes(permission.id) // Ou se for uma permissão individual
                                                            }
                                                            disabled={groupPermissions.includes(permission.id)} // Bloqueia se for do grupo
                                                            onChange={() => handleTogglePermissions(permission.id)}
                                                        />
                                                        <span className="slider round"></span>
                                                    </label>
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </details>
                            )}

                            {permissions.system?.length > 0 && (
                                <details className={style.details}>
                                    <summary className={classNames('textSemiBold', style.summary)}>Sistema</summary>
                                    <div className={style.detailsContent}>
                                        {permissions.system.map((permission) => (
                                            <div key={permission.id} className={style.formFieldGroup}>
                                                <label className="textSemiBold">{permission.display_name}</label>
                                                <span className={style.toggleSwitchContainer}>
                                                    <label className="switch">
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                groupPermissions.includes(permission.id) || // Exibe como ativo se vier do grupo
                                                                userPermissions.includes(permission.id) // Ou se for uma permissão individual
                                                            }
                                                            disabled={groupPermissions.includes(permission.id)} // Bloqueia se for do grupo
                                                            onChange={() => handleTogglePermissions(permission.id)}
                                                        />
                                                        <span className="slider round"></span>
                                                    </label>
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </details>
                            )}
                        </div>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button
                        className={classNames(style.primaryActionButton, {
                            [style.disabled]: userId && !canEdit
                        })}
                        onClick={userId ? (canEdit ? handleSubmit : null) : handleSubmit}
                        title={userId && !canEdit ? 'Você não tem acesso para atualizar as informações' : ''}
                    >
                        {userId ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
        </div>
    )
}
