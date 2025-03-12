import React, { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/modais/UserModal.module.css'

import { getUser, getUserPermissions, postUser, updateUser, assignPermissionsToUser, updateUserPermissions } from '@/pages/api/Register/user'
import { getPermissionsGroup, listGroups } from '@/pages/api/Settings/group'
import { listPermissions } from '@/pages/api/Core/core'
import CloseIcon from '@/assets/icons/CloseIcon'
import DropDown from '@/components/utilities/DropDown'
import Loader from '@/components/Loader'

export default function UserModal({ onClose, userId, onEventChange }) {
    const [showLoader, setShowLoader] = useState(true)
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
        group: '',
        status: true
    })
    const [groups, setGroups] = useState([])
    const [groupPermissions, setGroupPermissions] = useState([])
    const [userPermissions, setUserPermissions] = useState([])
    const [permissions, setPermissions] = useState({
        stock: [],
        scheduling: [],
        system: []
    })

    const [imagePreview, setImagePreview] = useState(null)
    const [imageBase64, setImageBase64] = useState(null)

    const genderOptions = ['Masculino', 'Feminino', 'Outro']

    const fetchGetUser = async (userId) => {
        try {
            const response = await getUser(userId)

            if (response.data) {
                console.log('response.data:', response.data)
                response.data.date_of_birth = response.data.date_of_birth?.split('-').reverse().join('/')
                setUser(response.data)
            } else {
                setUser([])
            }
        } catch (error) {
            console.error('Error fetching user:', error)
        }
    }

    const fetchGetGroups = async () => {
        try {
            const response = await listGroups()
            if (response.data) {
                response.data.groups.names = response.data.groups.map((group) => group.name)
            }
            setGroups(response.data.groups || [])
        } catch (error) {
            console.error('Error fetching groups:', error)
        }
    }

    const fetchGetUserPermissions = async (userId, groupId) => {
        try {
            const [responseUserPermission, responseGroupPermission] = await Promise.all([
                userId ? getUserPermissions(userId) : Promise.resolve({ data: [] }),
                groupId ? getPermissionsGroup(groupId) : Promise.resolve({ data: [] })
            ])

            const individualPermissions = responseUserPermission.data || []
            const groupPermissionsData = responseGroupPermission.data || []

            setGroupPermissions(groupPermissionsData)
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
            return
        }
        setUserPermissions((prevPermissions) =>
            prevPermissions.includes(permissionId) ? prevPermissions.filter((id) => id !== permissionId) : [...prevPermissions, permissionId]
        )
    }

    const handleSubmit = async () => {
        try {
            let dateOfBirth = user.date_of_birth ?? null
            if (dateOfBirth) {
                const [day, month, year] = dateOfBirth.split('/').map(Number)
                const date = new Date(year, month - 1, day)
                dateOfBirth = date.toISOString().split('T')[0]
            }

            const userData = {
                username: user.username,
                name: user.name,
                email: user.email,
                phone_number: user.phone_number,
                date_of_birth: dateOfBirth,
                cpf_number: user.cpf_number,
                gender: user.gender,
                is_professional: user.is_professional,
                group_id: groups?.find((group) => group.name === user.group)?.id,
                status: user.status,
                image_base_64: imageBase64
            }

            const permissionsData = {
                permission_id: userPermissions
            }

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

    const [dropDownState, setDropDownState] = useState({
        isGenderDropDownOpen: false,
        isGroupDropDownOpen: false
    })

    const dropdownRefs = {
        gender: React.createRef(),
        group: React.createRef()
    }

    const handleDropDown = (field) => {
        setDropDownState((prevState) => ({
            ...prevState,
            [field]: !prevState[field]
        }))
    }

    const handleSelect = (field, value) => {
        setUser((prevState) => ({
            ...prevState,
            [field]: value
        }))
    }

    useEffect(() => {
        const groupId = groups.find((group) => group.name === user.group)?.id

        if (user.id && groupId) {
            fetchGetUserPermissions(user.id, groupId)
        }
    }, [user.id, user.group, groups])

    useEffect(() => {
        const loadData = async () => {
            await fetchGetGroups()
            if (userId) {
                await fetchGetUser(userId)
            }
        }
        loadData()
    }, [userId])

    useEffect(() => {
        fetchGetGroups()
        fetchListPermissions()
        setTimeout(() => setShowLoader(false), 1000)
    }, [])

    const localPermissions = JSON.parse(localStorage.getItem('user_permissions'))
    const canEdit = localPermissions.includes('system.user.update')
    const canCreate = localPermissions.includes('system.user.store')

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                {showLoader && userId && <Loader />}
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
                                        value={user.username || ''}
                                        onChange={(e) => setUser({ ...user, username: e.target.value })}
                                    />
                                </div>

                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Nome*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={user.name || ''}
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
                                    value={user.email || ''}
                                    onChange={(e) => setUser({ ...user, email: e.target.value })}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Telefone</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.phone_number || ''}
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
                                    value={user.date_of_birth || ''}
                                    onChange={(e) => setUser({ ...user, date_of_birth: e.target.value })}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">CPF</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={user.cpf_number || ''}
                                    onChange={(e) => setUser({ ...user, cpf_number: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <DropDown
                                    ref={dropdownRefs.gender}
                                    customStyle={{
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Sexo"
                                    selected={user.gender}
                                    options={genderOptions}
                                    isOpen={dropDownState.isGenderDropDownOpen}
                                    onToggle={() => handleDropDown('isGenderDropDownOpen')}
                                    onSelect={(gender) => handleSelect('gender', gender)}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Profissional</label>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={user.is_professional} onChange={() => handleToggle('is_professional')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                            </div>
                        </div>

                        <div className={style.formRowLastLayout}>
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
                                <DropDown
                                    ref={dropdownRefs.group}
                                    customStyle={{
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Grupos"
                                    selected={user.group}
                                    options={groups.names}
                                    isOpen={dropDownState.isGroupDropDownOpen}
                                    onToggle={() => handleDropDown('isGroupDropDownOpen')}
                                    onSelect={(group) => handleSelect('group', group)}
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
                                                    <label
                                                        className={classNames('switch', {
                                                            [style.disabledActiveCheckbox]: groupPermissions.includes(permission.id)
                                                        })}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                groupPermissions.includes(permission.id) || userPermissions.includes(permission.id)
                                                            }
                                                            disabled={groupPermissions.includes(permission.id)}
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
                                                    <label
                                                        className={classNames('switch', {
                                                            [style.disabledActiveCheckbox]: groupPermissions.includes(permission.id)
                                                        })}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                groupPermissions.includes(permission.id) || userPermissions.includes(permission.id)
                                                            }
                                                            disabled={groupPermissions.includes(permission.id)}
                                                            onChange={() => handleTogglePermissions(permission.id)}
                                                        />
                                                        <span
                                                            className={classNames('round', {
                                                                slider: !groupPermissions.includes(permission.id),
                                                                sliderDisabled: groupPermissions.includes(permission.id)
                                                            })}
                                                        ></span>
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
                                        {permissions.system.map((permission) => {
                                            if (
                                                [
                                                    'system.plan.list',
                                                    'system.plan.store',
                                                    'system.plan.show',
                                                    'system.plan.update',
                                                    'system.plan.delete'
                                                ].includes(permission.name)
                                            ) {
                                                return null // Hide specific permissions unless the user is the grandmaster
                                            }
                                            return (
                                                <div key={permission.id} className={style.formFieldGroup}>
                                                    <label className="textSemiBold">{permission.display_name}</label>
                                                    <span className={style.toggleSwitchContainer}>
                                                        {' '}
                                                        <label
                                                            className={classNames('switch', {
                                                                [style.disabledActiveCheckbox]: groupPermissions.includes(permission.id)
                                                            })}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={
                                                                    groupPermissions.includes(permission.id) ||
                                                                    userPermissions.includes(permission.id)
                                                                }
                                                                disabled={groupPermissions.includes(permission.id)}
                                                                onChange={() => handleTogglePermissions(permission.id)}
                                                            />
                                                            <span
                                                                className={classNames('round', 'slider', {
                                                                    [style.disabledToggle]: groupPermissions.includes(permission.id)
                                                                })}
                                                                title={
                                                                    groupPermissions.includes(permission.id)
                                                                        ? 'Você não pode desabilitar permissões do grupo selecionado'
                                                                        : ''
                                                                }
                                                            ></span>
                                                        </label>
                                                    </span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </details>
                            )}
                        </div>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button
                        className={classNames(style.primaryActionButton, {
                            [style.disabled]: (userId && !canEdit) || (!canCreate && !userId)
                        })}
                        onClick={userId ? (canEdit ? handleSubmit : null) : canCreate ? handleSubmit : null}
                        title={
                            userId && !canEdit
                                ? 'Você não tem acesso para atualizar as informações'
                                : !canCreate && !userId
                                ? 'Você não tem acesso para criar novos usuarios'
                                : ''
                        }
                    >
                        {userId ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
        </div>
    )
}
