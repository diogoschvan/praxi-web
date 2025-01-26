import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/stock/product/ProductList.module.css'

import { listProducts, updateProduct, deleteProduct } from '@/pages/api/Stock/stock'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import InventoryItemModal from '@/components/modais/InventoryItemModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'

export default function ProductList() {
    const [modals, setModals] = useState({
        isCadastroItemOpen: false,
        isDeleteItemOpen: false
    })
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(true) // Estado para controlar o carregamento
    const [selectedProductId, setSelectedProductId] = useState(null)
    const [productToEdit, setProductToEdit] = useState(null)
    const [productToDelete, setProductToDelete] = useState(null)

    const fetchListProducts = async () => {
        setIsLoading(true) // Ativa o estado de carregamento
        try {
            const response = await listProducts()
            setProducts(response.data || []) // Atualiza a lista de produtos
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

    const toggleProductStatus = (productId) => {
        setProducts((prevProducts) =>
            prevProducts.map((product) => {
                if (product.id === productId) {
                    const updatedProduct = { ...product, status: !product.status }
                    delete updatedProduct.category
                    delete updatedProduct.supplier
                    updateProduct(productId, updatedProduct)
                    return updatedProduct
                }
                return product
            })
        )
    }

    const handleEditProduct = (productId) => {
        setProductToEdit(productId)
        toggleModal('isCadastroItemOpen', true)
    }

    const handleDeleteProduct = (productId) => {
        setProductToDelete(productId)
        toggleModal('isDeleteItemOpen', true)
    }

    const onClose = () => {
        setProductToEdit(null) // Limpa o estado do produto em edição
        toggleModal('isCadastroItemOpen', false) // Fecha a modal
    }

    const confirmDeleteProduct = async () => {
        try {
            await deleteProduct(productToDelete)
            fetchListProducts()
            toggleModal('isDeleteItemOpen', false)
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    useEffect(() => {
        fetchListProducts()
    }, [])

    const isListEmpty = products.length === 0 && !isLoading // Verifica se a lista está vazia quando não está carregando

    return (
        <div className="flexColumnCenterGap5">
            <div>
                {isLoading ? (
                    <div className="loading-spinner" style={{ width: '1112px', height: '456px' }}>
                        Carregando...
                    </div>
                ) : isListEmpty ? (
                    <EmptyListMessage
                        onAddItemClick={() => toggleModal('isCadastroItemOpen', true)}
                        text="Hmm, está vazio por aqui!"
                        subText="Nenhum registro encontrado"
                        hasButton
                    />
                ) : (
                    <>
                        <div className={style.header}>
                            <span className={classNames(style.headerItem, 'textSemiBold')}>Item</span>
                            <span className={classNames(style.headerCategory, 'textSemiBold')}>Categoria</span>
                            <span className={classNames(style.headerAvailable, 'textSemiBold')}>Sku Code</span>
                            <span className={classNames(style.headerAverageCost, 'textSemiBold')}>Disponível</span>
                            <span className={classNames(style.headerPrice, 'textSemiBold')}>Preço (R$)</span>
                            <span className={classNames(style.headerActive, 'textSemiBold')}>Ativo</span>
                            <span className={style.headerEdit}>
                                <GearIcon className="icon" />
                            </span>
                        </div>
                        {products.map((product) => (
                            <div key={product.id} className={style.row}>
                                <span className={classNames(style.rowItem, 'text')}>{product.name}</span>
                                <span className={classNames(style.rowCategory, 'text')}>{product.category}</span>
                                <span className={classNames(style.rowAvailable, 'text')}>{product.sku_code}</span>
                                <span className={classNames(style.rowAverageCost, 'text')}>{product.current_stock}</span>
                                <span className={classNames(style.rowPrice, 'text')}>{product.price}</span>
                                <span className={classNames(style.rowActive, 'text')}>
                                    <label className="switch">
                                        <input type="checkbox" checked={product.status} onChange={() => toggleProductStatus(product.id)} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <div className={style.rowEdit}>
                                    <span
                                        onClick={() => setSelectedProductId((prevId) => (prevId === product.id ? null : product.id))}
                                        className={classNames('containerIcon hoverBgCursorOnly', {
                                            [style.containerIconSelected]: selectedProductId === product.id
                                        })}
                                    >
                                        <OptionIcon className={style.optionIcon} />
                                    </span>
                                    {selectedProductId === product.id && (
                                        <div className={style.options}>
                                            <div
                                                className={classNames(style.optionsItem, 'hoverBgCursorFill')}
                                                onClick={() => handleEditProduct(product.id)}
                                            >
                                                <EditIcon className="icon colorIconDefault" />
                                                <span className="text">Editar</span>
                                            </div>
                                            <div
                                                className={classNames(style.optionsItem, 'hoverBgCursorStroke')}
                                                onClick={() => handleDeleteProduct(product.id)}
                                            >
                                                <TrashIcon className="icon colorIconDefaultStroke" />
                                                <span className="text">Deletar</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </>
                )}
            </div>

            {!isLoading && !isListEmpty && <Pagination />}

            {modals.isCadastroItemOpen && <InventoryItemModal onClose={onClose} productId={productToEdit} onEventChange={fetchListProducts} />}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen', false)}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    onDelete={confirmDeleteProduct}
                />
            )}
        </div>
    )
}
