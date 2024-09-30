import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'
import useOutsideClick from '@/hooks/UseOutsideClick'


import style from '@/styles/utilities/Pagination.module.css'

import DoubleArrowFowardIcon from '@/assets/icons/DoubleArrowFowardIcon'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'
import DoubleArrowBackIcon from '@/assets/icons/DoubleArrowBackIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function Pagination() {
    const [isDropDownOpen, setDropDownOpen] = useState(false)
    const [itemsPerPage, setPaginationOption] = useState('25 por página')
    const [dropDirectionUp, setDropDirectionUp] = useState(false)
    const paginationRef = useRef(null)
    const dropDownRef = useRef(null)

    const perPaginaOptions = ['10 por página', '25 por página', '50 por página', '100 por página']

    function handlePerPagina(option) {
        setPaginationOption(option)
    }

    function handleDropDown() {
        setDropDownOpen((prevState) => !prevState)
    }

    const handleCloseDropdown = () => {
        setDropDownOpen(false)
    }

    useOutsideClick(dropDownRef, handleCloseDropdown)

    useEffect(() => {
        const updateDropdownDirection = () => {
            if (!paginationRef.current) return

            const dropdownRect = paginationRef.current.getBoundingClientRect()
            const spaceBelow = window.innerHeight - dropdownRect.bottom
            const dropdownHeight = 170 // Estimativa da altura do dropdown

            if (spaceBelow < dropdownHeight) {
                setDropDirectionUp(true) // Exibe para cima
            } else {
                setDropDirectionUp(false) // Exibe para baixo
            }
        }

        if (isDropDownOpen) {
            updateDropdownDirection()

            window.addEventListener('scroll', updateDropdownDirection)
            window.addEventListener('resize', updateDropdownDirection)
        }

        return () => {
            window.removeEventListener('scroll', updateDropdownDirection)
            window.removeEventListener('resize', updateDropdownDirection)
        }
    }, [isDropDownOpen])

    useEffect(() => {
        if (isDropDownOpen) {
            setDropDownOpen(false)
        }
    }, [itemsPerPage])

    return (
        <div className={classNames(style.containerPagination, 'naoSelecionavel')} ref={paginationRef}>
            <div onClick={handleDropDown} className={style.pagination}>
                <span className="text">{itemsPerPage}</span>
                {isDropDownOpen && (
                    <div
                        className={classNames(style.dropDown, {
                            [style.dropUp]: dropDirectionUp
                        })}
                    >
                        {perPaginaOptions.map((option, index) => (
                            <div
                                key={index}
                                onClick={() => handlePerPagina(option)}
                                className={classNames(
                                    {
                                        active: itemsPerPage == option,
                                        hoverBgCursorOnly: itemsPerPage != option
                                    },
                                    style.dropDownItem
                                )}
                                ref={dropDownRef}
                            >
                                <span className="text">{option}</span>
                            </div>
                        ))}
                    </div>
                )}
                <span className={style.containerIcon}>
                    <ArrowDownIcon className="icon colorIconDefault" />
                </span>
            </div>
            <div className="flexCenterGap10">
                <span className={style.containerIconArrow}>
                    <DoubleArrowBackIcon className="icon colorIconDefault" />
                </span>
                <span className={style.containerIconArrow}>
                    <ArrowBackIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                </span>
                <span className={style.containerIconArrow}>
                    <ArrowFowardIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                </span>
                <span className={style.containerIconArrow}>
                    <DoubleArrowFowardIcon className="icon colorIconDefault" />
                </span>
            </div>
        </div>
    )
}
