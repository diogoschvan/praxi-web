import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'
import useOutsideClick from '@/hooks/UseOutsideClick'

import style from '@/styles/inventory/InventoryList.module.css'
import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import InventoryItemModal from '@/components/modais/InventoryItemModal'
import DeleteItemModal from '@/components/modais/DeleteItemModal'
import CadastroCategoryModal from '@/components/modais/CadastroCategoryModal'
import GearIcon from '@/assets/icons/GearIcon'
import OptionIcon from '@/assets/icons/OptionIcon'
import EditIcon from '@/assets/icons/EditIcon'
import TrashIcon from '@/assets/icons/TrashIcon'

export default function InventoryList() {
    const [modals, setModals] = useState({
        isCadastroItemOpen: false,
        isDeleteItemOpen: false,
        isCadastroCategoryOpen: false
    })

    const [isListEmpty, setIsListEmpty] = useState(false)
    const [selectedItemId, setSelectedItemId] = useState(null)
    const [itemToEdit, setItemToEdit] = useState(null)
    const [itemToDelete, setItemToDelete] = useState(null)
    const [items, setItems] = useState([
        // {
        //     id: 1,
        //     nome: 'Produto 1',
        //     categoria: 'Categoria 1',
        //     quantidade: 10,
        //     valor: 100,
        //     preco: 100,
        //     ativo: true
        // },
        // {
        //     id: 2,
        //     nome: 'Produto 2',
        //     categoria: 'Categoria 2',
        //     quantidade: 20,
        //     valor: 200,
        //     preco: 100,
        //     ativo: false
        // },
        // {
        //     id: 3,
        //     nome: 'Produto 3',
        //     categoria: 'Categoria 3',
        //     quantidade: 30,
        //     valor: 300,
        //     preco: 100,
        //     ativo: true
        // }
    ])

    useEffect(() => {
        setIsListEmpty(items.length === 0)
    }, [items])

    const toggleModal = (modalName, value = null) => {
        setModals((prev) => ({
            ...prev,
            [modalName]: value !== null ? value : !prev[modalName]
        }))
    }

    const handleToggleItemStatus = (id) => {
        setItems((prevItems) => prevItems.map((item) => (item.id === id ? { ...item, ativo: !item.ativo } : item)))
    }

    const handleOptions = (id) => {
        setSelectedItemId((prevId) => (prevId === id ? null : id))
    }

    const handleEditItem = (item) => {
        setItemToEdit(item)
        toggleModal('isCadastroItemOpen', true)
    }

    const handleDeleteItem = (id) => {
        setItemToDelete(id)
        toggleModal('isDeleteItemOpen', true)
    }

    const dropDownRef = useRef(null)

    const handleCloseDropdown = () => {
        setSelectedItemId(null)
    }

    useOutsideClick(dropDownRef, handleCloseDropdown)

    return (
        <div className="flexColumnCenterGap5">
            <div>
                {isListEmpty ? (
                    <EmptyListMessage
                        onAddItemClick={() => toggleModal('isCadastroItemOpen')}
                        text="Hmm, está vazio por aqui!"
                        subText="Nenhum registro encontrado"
                        hasButton
                    />
                ) : (
                    <>
                        <div className={style.header}>
                            <span className={classNames(style.headerItem, 'textSemiBold')}>Item</span>
                            <span className={classNames(style.headerCategory, 'textSemiBold')}>Categoria</span>
                            <span className={classNames(style.headerAvailable, 'textSemiBold')}>Disponível</span>
                            <span className={classNames(style.headerAverageCost, 'textSemiBold')}>Custo médio (R$)</span>
                            <span className={classNames(style.headerPrice, 'textSemiBold')}>Preço (R$)</span>
                            <span className={classNames(style.headerActive, 'textSemiBold')}>Ativo</span>
                            <span className={style.headerEdit}>
                                <GearIcon className="icon" />
                            </span>
                        </div>
                        {items.map((item) => (
                            <div key={item.id} className={style.row}>
                                <span className={classNames(style.rowItem, 'text')}>{item.nome}</span>
                                <span className={classNames(style.rowCategory, 'text')}>{item.categoria}</span>
                                <span className={classNames(style.rowAvailable, 'text')}>{item.quantidade}</span>
                                <span className={classNames(style.rowAverageCost, 'text')}>{item.valor}</span>
                                <span className={classNames(style.rowPrice, 'text')}>{item.preco}</span>
                                <span className={classNames(style.rowActive, 'text')}>
                                    <label className="switch">
                                        <input type="checkbox" checked={item.ativo} onChange={() => handleToggleItemStatus(item.id)} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                                <div className={style.rowEdit}>
                                    <span
                                        onClick={() => handleOptions(item.id)}
                                        className={classNames('containerIcon hoverBgCursorOnly', {
                                            [style.containerIconSelected]: selectedItemId === item.id
                                        })}
                                    >
                                        <OptionIcon className={style.optionIcon} />
                                    </span>
                                    {selectedItemId === item.id && (
                                        <div className={style.options} ref={dropDownRef}>
                                            <div className={classNames(style.optionsItem, 'hoverBgCursorFill')} onClick={() => handleEditItem(item)}>
                                                <EditIcon className="icon colorIconDefault" />
                                                <span className="text">Editar</span>
                                            </div>
                                            <div
                                                className={classNames(style.optionsItem, 'hoverBgCursorStroke')}
                                                onClick={() => handleDeleteItem(item.id)}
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

            <Pagination />

            {modals.isCadastroItemOpen && (
                <InventoryItemModal
                    onClose={() => toggleModal('isCadastroItemOpen')}
                    onToggleCategory={() => toggleModal('isCadastroCategoryOpen')}
                    item={itemToEdit}
                />
            )}
            {modals.isDeleteItemOpen && (
                <DeleteItemModal
                    onClose={() => toggleModal('isDeleteItemOpen')}
                    text="Atenção"
                    subText="Deseja realmente excluir este item?"
                    type="data"
                    itemId={itemToDelete}
                />
            )}
            {modals.isCadastroCategoryOpen && <CadastroCategoryModal onClose={() => toggleModal('isCadastroCategoryOpen')} />}
        </div>
    )
}
