import { useState, useRef } from 'react'
import classNames from 'classnames'
import useOutsideClick from '@/hooks/UseOutsideClick'

import style from '@/styles/inventory/InventoryFilter.module.css'
import PlusIcon from '@/assets/icons/PlusIcon'
import CloseIcon from '@/assets/icons/CloseIcon'

import FilterDropDown from '@/components/utilities/DropDown'

const filterOptions = ['Busca', 'Status', 'Categoria', 'Preço']

export default function InventoryFilter() {
    const [dropDownState, setDropDownState] = useState({
        isDropDownOpen: false,
        isStatusDropDownOpen: false,
        isCategoryDropDownOpen: false,
        isPriceDropDownOpen: false
    })

    const [selectedFilter, setSelectedFilter] = useState('Busca')
    const [selectedStatus, setSelectedStatus] = useState('')
    const [selectedCategory, setSelectedCategory] = useState([])
    const [selectedPrice, setSelectedPrice] = useState('')

    const dropDownRef = useRef(null)

    const handleCloseDropdown = () => {
        setDropDownState((prevState) => ({
            ...prevState,
            isDropDownOpen: false,
            isStatusDropDownOpen: false,
            isCategoryDropDownOpen: false,
            isPriceDropDownOpen: false
        }))
    }

    const handleDropDown = (key) => {
        setDropDownState((prevState) => ({
            ...prevState,
            [key]: !prevState[key]
        }))
    }

    const handleSelect = (setSelected, value) => {
        if (selectedFilter === 'Categoria') {
            setSelected((prevSelected) => {
                if (prevSelected.includes(value)) {
                    return prevSelected.filter((item) => item !== value)
                } else {
                    return [...prevSelected, value]
                }
            })
        } else {
            setSelected(value)
            setDropDownState((prevState) => ({
                ...prevState,
                isDropDownOpen: false,
                isStatusDropDownOpen: false,
                isCategoryDropDownOpen: false,
                isPriceDropDownOpen: false
            }))
        }
    }

    const handleCloseFilter = (value) => {
        if (value === 'Status') {
            setSelectedStatus('')
        }
        if (value === 'Categoria') {
            setSelectedCategory([])
        }
        if (value === 'Preço') {
            setSelectedPrice('')
        }
    }

    useOutsideClick(dropDownRef, handleCloseDropdown)

    return (
        <div className={style.containerFilter}>
            <div className={style.container}>
                <div
                    className={classNames(style.containerButton, 'hoverBgCursorPink', {
                        [style.active]: dropDownState.isDropDownOpen
                    })}
                    onClick={() => handleDropDown('isDropDownOpen')}
                >
                    <span className="flexCenter">
                        <PlusIcon className={style.icon} />
                    </span>
                    <span className={classNames(style.addFilter, 'textSemiBold')}>Adicionar filtro</span>
                </div>

                {selectedFilter !== '' && (
                    <>
                        {selectedStatus !== '' && (
                            <div className={style.selectedFilter}>
                                <span>Status: {selectedStatus}</span>
                                <span onClick={() => handleCloseFilter('Status')} className={style.containerIcon}>
                                    <CloseIcon />
                                </span>
                            </div>
                        )}
                        {selectedCategory.length > 0 && (
                            <div className={style.selectedFilter}>
                                <span>Categoria: {selectedCategory.join(', ')}</span>
                                <span onClick={() => handleCloseFilter('Categoria')} className={style.containerIcon}>
                                    <CloseIcon />
                                </span>
                            </div>
                        )}
                        {selectedPrice !== '' && (
                            <div className={style.selectedFilter}>
                                <span>Preço: {selectedPrice}</span>
                                <span onClick={() => handleCloseFilter('Preço')} className={style.containerIcon}>
                                    <CloseIcon />
                                </span>
                            </div>
                        )}
                    </>
                )}

                {dropDownState.isDropDownOpen && (
                    <div className={style.dropDownContainer} ref={dropDownRef}>
                        <div className={style.dropDownOptionsContainer}>
                            {filterOptions.map((filter) => (
                                <div
                                    key={filter}
                                    className={classNames(
                                        style.options,
                                        { active: selectedFilter === filter },
                                        { hoverBgCursorPink: selectedFilter !== filter }
                                    )}
                                    onClick={() => setSelectedFilter(filter)}
                                >
                                    <span className="textSemiBold">{filter}</span>
                                </div>
                            ))}
                        </div>

                        <div className={style.contentContainer}>
                            {selectedFilter === 'Busca' && (
                                <div className={style.dropDown}>
                                    <div className={style.content}>
                                        <span className="textSemiBold">Busca</span>
                                        <input className={style.textInput} type="text" placeholder="Digite para buscar" name="busca" id="busca" />
                                    </div>
                                </div>
                            )}

                            {selectedFilter === 'Status' && (
                                <div className={style.dropDown}>
                                    <FilterDropDown
                                        label="Status"
                                        selected={selectedStatus}
                                        options={['Ativo', 'Inativo']}
                                        isOpen={dropDownState.isStatusDropDownOpen}
                                        onToggle={() => handleDropDown('isStatusDropDownOpen')}
                                        onSelect={(status) => handleSelect(setSelectedStatus, status)}
                                    />
                                </div>
                            )}

                            {selectedFilter === 'Categoria' && (
                                <div className={style.dropDown}>
                                    <FilterDropDown
                                        label="Categoria"
                                        selected={selectedCategory}
                                        options={['Categoria 1', 'Categoria 2', 'Categoria 3', 'Categoria 4']}
                                        isOpen={dropDownState.isCategoryDropDownOpen}
                                        onToggle={() => handleDropDown('isCategoryDropDownOpen')}
                                        onSelect={(category) => handleSelect(setSelectedCategory, category)}
                                    />
                                </div>
                            )}

                            {selectedFilter === 'Preço' && (
                                <div className={style.dropDown}>
                                    <FilterDropDown
                                        label="Preço"
                                        selected={selectedPrice}
                                        options={['Preço 1', 'Preço 2']}
                                        isOpen={dropDownState.isPriceDropDownOpen}
                                        onToggle={() => handleDropDown('isPriceDropDownOpen')}
                                        onSelect={(price) => handleSelect(setSelectedPrice, price)}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
