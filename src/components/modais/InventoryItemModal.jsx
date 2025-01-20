import React, { useState, useEffect } from 'react'
import classNames from 'classnames'
import style from '@/styles/modais/InventoryItemModal.module.css'

import { getProductCategories, postProduct, updateProduct, getSuppliers } from '@/pages/api/Stock/stock'
import CloseIcon from '@/assets/icons/CloseIcon'
import DropDown from '@/components/utilities/DropDown'
import CadastroCategoryModal from '@/components/modais/CadastroCategoryModal'

export default function InventoryItemModal({ onClose, item, onEventChange }) {
    const [modal, setModalOpen] = useState({
        modalCategory: false
    })

    const [dropDownState, setDropDownState] = useState({
        isDropDownCategoryOpen: false,
        isDropDownSupplierOpen: false
    })

    const [imagePreview, setImagePreview] = useState(null)
    const [imageBase64, setImageBase64] = useState(null)
    const [categories, setCategories] = useState([])
    const [suppliers, setSuppliers] = useState([])

    const [product, setProduct] = useState({
        name: item ? item.name : '',
        category: item ? item.category : 'Selecione',
        sku_code: item ? item.sku_code : '',
        price: item ? item.price : '',
        path_image: item ? item.path_image : 'storage/images/default_product_image.png',
        status: item ? item.status : true,
        current_stock: item ? item.current_stock : 0,
        minimum_stock_level: item ? item.minimum_stock_level : 0,
        maximum_stock_level: item ? item.maximum_stock_level : 0,
        supplier: item ? item.supplier : 'Selecione'
    })

    const fetchGetProductCategories = async () => {
        const output = await getProductCategories()

        if (output.data) {
            output.data.names = output.data.map((category) => category.name)
        }

        setCategories(output.data ?? [])

        if (!item) {
            setProduct((prevState) => ({
                ...prevState,
                category: output.data && output.data.length > 0 ? 'Selecione' : 'Cliente não cadastrado'
            }))
        }
    }

    const fetchGetSupplier = async () => {
        const output = await getSuppliers()

        if (output.data) {
            output.data.names = output.data.map((supplier) => supplier.name)
        }

        setSuppliers(output.data ?? [])

        if (!item) {
            setProduct((prevState) => ({
                ...prevState,
                supplier: output.data && output.data.length > 0 ? 'Selecione' : 'Fornecedor não cadastrado'
            }))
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

    const handleModal = (modal) => {
        setModalOpen((prevState) => ({
            ...prevState,
            [modal]: !prevState[modal]
        }))
    }

    const handleDropDown = (key) => {
        setDropDownState((prevState) => {
            const newState = {
                isDropDownCategoryOpen: false
            }
            return {
                ...newState,
                [key]: !prevState[key]
            }
        })
    }

    const handleToggle = (field) => {
        setProduct((prevState) => ({
            ...prevState,
            [field]: !prevState[field]
        }))
    }

    const handleSelect = (field, value) => {
        setProduct((prevState) => ({
            ...prevState,
            [field]: value
        }))
        setDropDownState((prevState) => ({
            ...prevState,
            isDropDownCategoryOpen: false
        }))
    }

    const handleSubmit = async (product) => {
        const productData = {
            ...product,
            category_id: categories?.find((category) => category.name === product.category)?.id ?? null,
            supplier_id: suppliers?.find((supplier) => supplier.name === product.supplier)?.id ?? null,
            image_base_64: imageBase64
        }

        delete productData.category
        delete productData.path_image
        delete productData.supplier

        item ? await updateProduct(item.id, productData) : await postProduct(productData)

        onEventChange()

        onClose()
    }

    useEffect(() => {
        fetchGetProductCategories()
        fetchGetSupplier()
    }, [])

    return (
        <div className={style.overlayContainer}>
            <div className={style.modalBox}>
                <div className={style.modalHeaderBar}>
                    <h2 className="textBoldTitle">{item ? 'Editar item' : 'Cadastrar item padrão'}</h2>
                    <span className="containerIcon hoverBgCursorOnly" onClick={onClose}>
                        <CloseIcon />
                    </span>
                </div>

                <div className={style.modalBody}>
                    {/* Imagem */}
                    <div className={style.itemFormContainer}>
                        <div className={style.formRowLayout}>
                            <div className={style.imageFieldSection}>
                                <label className="text" htmlFor="imageInput">
                                    Imagem
                                </label>
                                <div className={classNames(style.imageUploadWrapper, 'flexCenter')}>
                                    <div className={style.imagePreviewBox}>
                                        <span className="flexCenter">
                                            {imagePreview ? (
                                                <img className={style.imagePreview} title="Produto" src={imagePreview} alt="Produto" />
                                            ) : (
                                                <img
                                                    className={style.imagePreview}
                                                    title="Produto"
                                                    src={process.env.NEXT_PUBLIC_API_URL + '/' + product.path_image}
                                                    alt="Produto"
                                                />
                                            )}
                                        </span>
                                    </div>
                                    <div className={style.uploadInstructionsContainer}>
                                        <span className="text">Selecione um arquivo JPG ou PNG do seu dispositivo</span>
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
                                    <label className="text">Nome*</label>
                                    <input
                                        type="text"
                                        className={style.textInput}
                                        placeholder="Digite"
                                        value={product.name}
                                        onChange={(e) => setProduct({ ...product, name: e.target.value })}
                                    />
                                </div>

                                <div className={style.formFieldGroup}>
                                    <DropDown
                                        customStyle={{
                                            text: 'textSemiBold',
                                            customSelectOptions: { width: '337px' },
                                            customContent: { gap: '5px', padding: '0' }
                                        }}
                                        label="Categoria"
                                        selected={product.category}
                                        options={categories.names}
                                        isOpen={dropDownState.isDropDownCategoryOpen}
                                        onToggle={categories.names ? () => handleDropDown('isDropDownCategoryOpen') : null}
                                        onSelect={(category) => handleSelect('category', category)}
                                        onRegister={() => handleModal('modalCategory')}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Código de barras e Ativo */}
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="text">Codigo Sku</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={product.sku_code}
                                    onChange={(e) => setProduct({ ...product, sku_code: e.target.value })}
                                />
                            </div>

                            <div className={style.formFieldGroup}>
                                <DropDown
                                    customStyle={{
                                        text: 'textSemiBold',
                                        customSelectOptions: { width: '337px' },
                                        customContent: { gap: '5px', padding: '0' }
                                    }}
                                    label="Fornecedor"
                                    selected={product.supplier}
                                    options={suppliers.names}
                                    isOpen={dropDownState.isDropDownSupplierOpen}
                                    onToggle={suppliers.names ? () => handleDropDown('isDropDownSupplierOpen') : null}
                                    onSelect={(supplier) => handleSelect('supplier', supplier)}
                                    onRegister={() => handleModal('modalCategory')}
                                />
                            </div>
                        </div>
                        <div className={style.formRowLayout}>
                            <div className={style.formFieldGroup}>
                                <label className="text">Preço</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="Digite"
                                    value={product.price}
                                    onChange={(e) => setProduct({ ...product, price: e.target.value })}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="text">Ativo</label>
                                <span className={style.toggleSwitchContainer}>
                                    <label className="switch">
                                        <input type="checkbox" checked={product.status} onChange={() => handleToggle('status')} />
                                        <span className="slider round"></span>
                                    </label>
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Estoque */}
                    <div className={style.stockInfoSection}>
                        <label className="textBoldTitle">Estoque</label>
                        <div className={style.stockFieldsRow}>
                            <div className={style.formFieldGroup}>
                                <label className="text">Disponível</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="0"
                                    value={product.current_stock}
                                    onChange={(e) => setProduct({ ...product, current_stock: e.target.value })}
                                />
                            </div>
                            <div className={style.formFieldGroup}>
                                <label className="text">Estoque mínimo</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="0"
                                    value={product.minimum_stock_level}
                                    onChange={(e) => setProduct({ ...product, minimum_stock_level: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className={style.stockFieldsRow}>
                            <div className={style.formFieldGroup}>
                                <label className="text">Estoque máximo</label>
                                <input
                                    type="text"
                                    className={style.textInput}
                                    placeholder="0"
                                    value={product.maximum_stock_level}
                                    onChange={(e) => setProduct({ ...product, maximum_stock_level: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className={style.modalActionsBar}>
                    <button className={style.primaryActionButton} onClick={() => handleSubmit(product)}>
                        {item ? 'Salvar' : 'Cadastrar'}
                    </button>
                </div>
            </div>
            {modal.modalCategory && <CadastroCategoryModal onClose={() => handleModal('modalCategory')} />}
        </div>
    )
}
