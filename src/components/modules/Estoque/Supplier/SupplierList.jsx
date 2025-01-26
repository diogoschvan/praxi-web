import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/stock/supplier/SupplierList.module.css'

import { listSuppliers, updateSupplier, deleteSupplier } from '@/pages/api/Stock/stock'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import InventoryItemModal from '@/components/modais/InventoryItemModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'

export default function SupplierList() {
    const [modals, setModals] = useState({
        isRegisterSupplierOpen: false,
        isDeleteItemOpen: false
    })
    const [suppliers, setSuppliers] = useState([])
    const [isLoading, setIsLoading] = useState(true) // Estado para controlar o carregamento
    const [selectedSupplierId, setSelectedSupplierId] = useState(null)
    const [supplierToEdit, setSupplierToEdit] = useState(null)
    const [supplierToDelete, setSupplierToDelete] = useState(null)

    const fetchListSuppliers = async () => {
        setIsLoading(true) // Ativa o estado de carregamento
        try {
            const response = await listSuppliers()
            setSuppliers(response.data || []) // Atualiza a lista de produtos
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

    const toggleSupplierStatus = (supplierId) => {
        setSuppliers((prevSuppliers) =>
            prevSuppliers.map((supplier) => {
                if (supplier.id === supplierId) {
                    const updatedSupplier = { ...supplier, status: !supplier.status }
                    updateSupplier(supplierId, updatedSupplier)
                    return updatedSupplier
                }
                return supplier
            })
        )
    }

    const handleEditSupplier = (supplier) => {
        setSupplierToEdit(supplier)
        toggleModal('isRegisterSupplierOpen', true)
    }

    const handleDeleteSupplier = (supplierId) => {
        setSupplierToDelete(supplierId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setSupplierToEdit(null)
        toggleModal('isRegisterSupplierOpen', false)
    }

    const confirmDeleteSupplier = async () => {
        try {
            await deleteSupplier(supplierToDelete)
            fetchListSuppliers()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        fetchListSuppliers()
    }, [])

    const isListEmpty = suppliers.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando

    return (
        <div className="flexColumnCenterGap5">
            <div className={style.container}>
                {isLoading ? (
                    <div className="loading-spinner" style={{ width: '1112px', height: '456px' }}>
                        Carregando...
                    </div>
                ) : isListEmpty ? (
                    <EmptyListMessage
                        onAddItemClick={() => toggleModal('isRegisterSupplierOpen', true)}
                        text="Hmm, está vazio por aqui!"
                        subText="Nenhum registro encontrado"
                        hasButton
                    />
                ) : (
                    <>
                        <div className={style.header}>
                            <span className={classNames(style.inputItem, 'textSemiBold')}>Fornecedor</span>
                            <div className="flexCenter">
                                <span className={classNames(style.input, 'textSemiBold')}>Telefone</span>
                                <span className={classNames(style.input, 'textSemiBold')}>Cnpj</span>
                                <span className={classNames(style.inputActive, 'textSemiBold')}>Ativo</span>
                                <span className={style.headerEdit}>
                                    <GearIcon className="icon" />
                                </span>
                            </div>
                        </div>
                        {suppliers.map((supplier) => (
                            <div key={supplier.id} className={style.row}>
                                <span className={classNames(style.inputItem, 'text')}>{supplier.name}</span>
                                <div className="flexCenter">
                                    <span className={classNames(style.input, 'text')}>{supplier.phone_number}</span>
                                    <span className={classNames(style.input, 'text')}>{supplier.cnpj_number}</span>
                                    <span className={classNames(style.inputActive, 'text')}>
                                        <label className="switch">
                                            <input type="checkbox" checked={supplier.status} onChange={() => toggleSupplierStatus(supplier.id)} />
                                            <span className="slider round"></span>
                                        </label>
                                    </span>
                                    <div className={style.rowEdit}>
                                        <span
                                            onClick={() => setSelectedSupplierId((prevId) => (prevId === supplier.id ? null : supplier.id))}
                                            className={classNames('containerIcon hoverBgCursorOnly', {
                                                [style.containerIconSelected]: selectedSupplierId === supplier.id
                                            })}
                                        >
                                            <OptionIcon className={style.optionIcon} />
                                        </span>
                                        {selectedSupplierId === supplier.id && (
                                            <div className={style.options}>
                                                <div
                                                    className={classNames(style.optionsItem, 'hoverBgCursorFill')}
                                                    onClick={() => handleEditSupplier(supplier.id)}
                                                >
                                                    <EditIcon className="icon colorIconDefault" />
                                                    <span className="text">Editar</span>
                                                </div>
                                                <div
                                                    className={classNames(style.optionsItem, 'hoverBgCursorStroke')}
                                                    onClick={() => handleDeleteSupplier(supplier.id)}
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

            {!isLoading && !isListEmpty && <Pagination />}

            {modals.isRegisterSupplierOpen && <InventoryItemModal onClose={onClose} suppleirId={supplierToEdit} onEventChange={fetchListSuppliers} />}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteSupplier}
                />
            )}
        </div>
    )
}
