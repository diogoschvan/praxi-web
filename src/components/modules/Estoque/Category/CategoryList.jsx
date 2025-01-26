import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/stock/category/CategoryList.module.css'

import { listProductCategories, updateProductCategory, deleteProductCategory } from '@/pages/api/Stock/stock'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import CadastroCategoryModal from '@/components/modais/CadastroCategoryModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'

export default function CategoryList() {
    const [modals, setModals] = useState({
        isRegisterCategoryOpen: false,
        isDeleteItemOpen: false
    })
    const [categories, setCategories] = useState([])
    const [isLoading, setIsLoading] = useState(true) // Estado para controlar o carregamento
    const [selectedCategoryId, setSelectedCategoryId] = useState(null)
    const [categoryToEdit, setCategoryToEdit] = useState(null)
    const [categoryToDelete, setCategoryToDelete] = useState(null)

    const fetchListProductCategories = async () => {
        setIsLoading(true) // Ativa o estado de carregamento
        try {
            const response = await listProductCategories()
            setCategories(response.data || []) // Atualiza a lista de produtos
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

    const toggleCategoryStatus = (categoryId) => {
        setCategories((prevCategories) =>
            prevCategories.map((category) => {
                if (category.id === categoryId) {
                    const updatedCategory = { ...category, status: !category.status }
                    updateProductCategory(categoryId, updatedCategory)
                    return updatedCategory
                }
                return category
            })
        )
    }

    const handleEditCategory = (category) => {
        setCategoryToEdit(category)
        toggleModal('isRegisterCategoryOpen', true)
    }

    const handleDeleteCategory = (categoryId) => {
        setCategoryToDelete(categoryId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setCategoryToEdit(null)
        toggleModal('isRegisterCategoryOpen', false)
    }

    const confirmDeleteCategory = async () => {
        try {
            await deleteProductCategory(categoryToDelete)
            fetchListProductCategories()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        fetchListProductCategories()
    }, [])

    const isListEmpty = categories.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando

    return (
        <div className="flexColumnCenterGap5">
            <div className={style.container}>
                {isLoading ? (
                    <div className="loading-spinner" style={{ width: '1112px', height: '456px' }}>
                        Carregando...
                    </div>
                ) : isListEmpty ? (
                    <EmptyListMessage
                        onAddItemClick={() => toggleModal('isRegisterCategoryOpen', true)}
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
                        {categories.map((category) => (
                            <div key={category.id} className={style.row}>
                                <span className={classNames(style.rowItem, 'text')}>{category.name}</span>
                                <div className="flexCenter">
                                    <span className={classNames(style.rowActive, 'text')}>
                                        <label className="switch">
                                            <input type="checkbox" checked={category.status} onChange={() => toggleCategoryStatus(category.id)} />
                                            <span className="slider round"></span>
                                        </label>
                                    </span>
                                    <div className={style.rowEdit}>
                                        <span
                                            onClick={() => setSelectedCategoryId((prevId) => (prevId === category.id ? null : category.id))}
                                            className={classNames('containerIcon hoverBgCursorOnly', {
                                                [style.containerIconSelected]: selectedCategoryId === category.id
                                            })}
                                        >
                                            <OptionIcon className={style.optionIcon} />
                                        </span>
                                        {selectedCategoryId === category.id && (
                                            <div className={style.options}>
                                                <div
                                                    className={classNames(style.optionsItem, 'hoverBgCursorFill')}
                                                    onClick={() => handleEditCategory(category.id)}
                                                >
                                                    <EditIcon className="icon colorIconDefault" />
                                                    <span className="text">Editar</span>
                                                </div>
                                                <div
                                                    className={classNames(style.optionsItem, 'hoverBgCursorStroke')}
                                                    onClick={() => handleDeleteCategory(category.id)}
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

            {modals.isRegisterCategoryOpen && (
                <CadastroCategoryModal onClose={onClose} categoryId={categoryToEdit} onEventChange={fetchListProductCategories} />
            )}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteCategory}
                />
            )}
        </div>
    )
}
