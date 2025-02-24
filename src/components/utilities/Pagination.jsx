import { useState, useEffect, useRef } from 'react'
import classNames from 'classnames'
import useOutsideClick from '@/hooks/UseOutsideClick'

import style from '@/styles/utilities/Pagination.module.css'

import DoubleArrowFowardIcon from '@/assets/icons/DoubleArrowFowardIcon'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'
import DoubleArrowBackIcon from '@/assets/icons/DoubleArrowBackIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function Pagination({ pagination, handlePagination }) {
    const [isDropDownOpen, setDropDownOpen] = useState(false)
    const [itemsPerPage, setPaginationOption] = useState('25 por página')
    const [dropDirectionUp, setDropDirectionUp] = useState(false)
    const paginationRef = useRef(null)
    const dropDownRef = useRef(null)
    const [pages, setPages] = useState([])
    const [firstPage, setFistPage] = useState(null)
    const [prevPage, setPrevPage] = useState(null)
    const [nextPage, setNextPage] = useState(null)
    const [lastPage, setLastPage] = useState(null)
    const optionsRef = useRef(null)

    useOutsideClick(optionsRef, () => setDropDownOpen(false))

    const perPaginaOptions = ['10 por página', '25 por página', '50 por página', '100 por página']

    function handleDropDown() {
        setDropDownOpen((prevState) => !prevState)
    }

    function handlePerPageChange(option) {
        const items = parseInt(option.split(' ')[0], 10)
        setPaginationOption(option)
        setDropDownOpen(false)
        handlePagination(items, null)
    }

    function handleNavigation(url) {
        const items = parseInt(itemsPerPage.split(' ')[0], 10)
        handlePagination(items, url)
    }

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
        if (pagination.meta) {
            setPaginationOption(`${pagination.meta.per_page} por página`)
            setFistPage(pagination.meta.first_page_url)
            setNextPage(pagination.meta.next_page_url)
            setPrevPage(pagination.meta.prev_page_url)
            setLastPage(pagination.meta.last_page_url)
            setPages(pagination.links)
        }
    }, [pagination])

    useEffect(() => {
        if (isDropDownOpen) {
            setDropDownOpen(false)
        }
    }, [itemsPerPage])

    return (
        <div className={style.containerPagination} ref={paginationRef}>
            <div onClick={handleDropDown} className={style.pagination} ref={optionsRef}>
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
                                onClick={() => handlePerPageChange(option)}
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
                <span
                    className={classNames(style.containerIconArrow, { [style.disabled]: !prevPage })}
                    onClick={() => firstPage && handleNavigation(firstPage)}
                >
                    <DoubleArrowBackIcon className="icon colorIconDefault" />
                </span>
                <span
                    className={classNames(style.containerIconArrow, { [style.disabled]: !prevPage })}
                    onClick={() => prevPage && handleNavigation(prevPage)}
                >
                    <ArrowBackIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                </span>
                {pages.map(
                    (page, index) =>
                        page.url &&
                        !isNaN(page.label) && (
                            <span
                                key={index}
                                className={classNames('text', style.containerPageNumber, { [style.activePage]: page.active })}
                                onClick={!page.active ? () => handleNavigation(page.url) : undefined}
                            >
                                {page.label}
                            </span>
                        )
                )}
                <span
                    className={classNames(style.containerIconArrow, { [style.disabled]: !nextPage })}
                    onClick={() => nextPage && handleNavigation(nextPage)}
                >
                    <ArrowFowardIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                </span>
                <span
                    className={classNames(style.containerIconArrow, { [style.disabled]: !nextPage })}
                    onClick={() => lastPage && handleNavigation(lastPage)}
                >
                    <DoubleArrowFowardIcon className="icon colorIconDefault" />
                </span>
            </div>
        </div>
    )
}
