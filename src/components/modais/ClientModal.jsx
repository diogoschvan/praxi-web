import React, { useState, useEffect } from 'react'
import classNames from 'classnames'
import { postClient, updateClient } from '../../pages/api/Register/client'

import style from '@/styles/modais/ClientModal.module.css'

import { getClient } from '@/pages/api/Register/client'
import CloseIcon from '@/assets/icons/CloseIcon'
import DropDown from '@/components/utilities/DropDown'
import Loader from '@/components/Loader'
import AlertMessage from '@/components/utilities/AlertMessage'

export default function ClientModal({ onClose, clientId, onEventChange }) {
    const [showLoader, setShowLoader] = useState(true)
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))
    const [client, setClient] = useState({
        name: '',
        email: '',
        phone_number: '',
        date_of_birth: '',
        cpf_number: '',
        gender: '',
        send_notification_email: false,
        send_notification_sms: false,
        send_notification_whatsapp: false,
        path_image: 'storage/images/default_client_image.png',
        has_access_to_the_system: false,
        password: '',
        group_id: '',
        status: true
    })

    const [imagePreview, setImagePreview] = useState(null)
    const [imageBase64, setImageBase64] = useState(null)
    const [alertMessage, setAlertMessage] = useState(null)

    const [dropDownState, setDropDownState] = useState({
        isGenderDropDownOpen: false
    })

    const dropdownRefs = {
        gender: React.createRef()
    }

    const handleDropDown = (field) => {
        setDropDownState((prevState) => ({
            ...prevState,
            [field]: !prevState[field]
        }))
    }

    const handleSelect = (field, value) => {
        setClient((prevState) => ({
            ...prevState,
            [field]: value
        }))
    }

    const fetchGetClient = async (clientId) => {
        try {
            const response = await getClient(clientId)
            setClient(response.data || [])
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
        setClient((prevState) => ({
            ...prevState,
            [field]: !prevState[field]
        }))
    }

    const handleSubmit = async (client) => {
        if (!client.name) {
            setAlertMessage('Por favor, preencha o campo Nome.')
            return
        }
        if (!client.email) {
            setAlertMessage('Por favor, preencha o campo Email.')
            return
        }

        const clientData = {
            ...client,
            date_of_birth: client.date_of_birth?.split('/').reverse().join('-'),
            image_base_64: imageBase64
        }

        delete clientData.path_image
        delete clientData.group_id

        clientId ? await updateClient(clientId, clientData) : await postClient(clientData)

        onEventChange()

        onClose()
    }

    useEffect(() => {
        if (clientId) {
            fetchGetClient(clientId)
        }
    }, [clientId])

    useEffect(() => {
        setTimeout(() => setShowLoader(false), 1000)
    }, [])

    const canCreate = permissions.includes('scheduling.client.store')
    const canEdit = permissions.includes('scheduling.client.update')

    const genderOptions = ['Masculino', 'Feminino', 'Outro']

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                {showLoader && clientId && <Loader />}
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{clientId ? 'Editar item' : 'Cadastrar item padrão'}</h2>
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
                                                <img className={style.imagePreview} title="Cliente" src={imagePreview} alt="Cliente" />
                                            ) : (
                                                <img
                                                    className={style.imagePreview}
                                                    title="Cliente"
                                                    src={process.env.NEXT_PUBLIC_API_URL + '/' + client.path_image}
                                                    alt="Cliente"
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
                                    <label className="textSemiBold">Nome*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={client.name}
                                        onChange={(e) => setClient({ ...client, name: e.target.value })}
                                    />
                                </div>

                                <div className={style.formFieldGroup}>
                                    <label className="textSemiBold">Email*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={client.email}
                                        onChange={(e) => setClient({ ...client, email: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Código de barras e Ativo */}
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Telefone</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={client.phone_number}
                                    onChange={(e) => setClient({ ...client, phone_number: e.target.value })}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Data de nascimento</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={client.date_of_birth}
                                    onChange={(e) => setClient({ ...client, date_of_birth: e.target.value })}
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
                                    selected={client.gender}
                                    options={genderOptions}
                                    isOpen={dropDownState.isGenderDropDownOpen}
                                    onToggle={() => handleDropDown('isGenderDropDownOpen')}
                                    onSelect={(gender) => handleSelect('gender', gender)}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">CPF</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={client.cpf_number}
                                    onChange={(e) => setClient({ ...client, cpf_number: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className={style.formRowLayoutLast}>
                            <div className={style.formFieldGroup}>
                                <label className="textSemiBold">Ativo</label>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={client.status} onChange={() => handleToggle('status')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Estoque */}
                    {/* <div className={style.notificationSection}>
                        <label className="textBoldTitle">Notificações</label>
                        <div className={style.notificationformRowLayout}>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={client.send_notification_email}
                                            onChange={() => handleToggle('send_notification_email')}
                                        />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">E-mail</label>
                            </div>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={client.send_notification_sms}
                                            onChange={() => handleToggle('send_notification_sms')}
                                        />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">SMS</label>
                            </div>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={client.send_notification_whatsapp}
                                            onChange={() => handleToggle('send_notification_whatsapp')}
                                        />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">WhatsApp</label>
                            </div>
                        </div>
                    </div> */}

                    {/* Permições */}
                    {/* <div className={style.notificationSection}>
                        <label className="textBoldTitle">Acessos</label>
                        <div className={style.notificationformRowLayout}>
                            <div className={style.formFieldGroupNotifications}>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={client.has_access_to_the_system}
                                            onChange={() => handleToggle('has_access_to_the_system')}
                                        />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <label className="textSemiBold">Libera acesso ao sistema</label>
                            </div>
                            {client.has_access_to_the_system && (
                                <>
                                    <div className={style.formFieldGroup}>
                                        <label className="textSemiBold">Senha</label>
                                        <input
                                            type="text"
                                            className={style.textInput}
                                            placeholder="Digite"
                                            value={client.password}
                                            onChange={(e) => setClient({ ...client, password: e.target.value })}
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div> */}
                </div>

                <div className={style.modalActionsBar}>
                    <button
                        className={classNames(style.primaryActionButton, {
                            [style.disabled]: (clientId && !canEdit) || (!clientId && !canCreate)
                        })}
                        onClick={clientId ? (canEdit ? () => handleSubmit(client) : null) : canCreate ? () => handleSubmit(client) : null}
                        title={
                            clientId && !canEdit
                                ? 'Você não tem acesso para atualizar as informações'
                                : !clientId && !canCreate
                                ? 'Você não tem acesso para cadastrar um novo cliente'
                                : ''
                        }
                    >
                        {clientId ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>

                {alertMessage && <AlertMessage message={alertMessage} onClose={() => setAlertMessage(null)} />}
            </div>
        </div>
    )
}
