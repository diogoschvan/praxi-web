import { useState, useRef, useEffect } from 'react'
import classNames from 'classnames'
import useOutsideClick from '@/hooks/UseOutsideClick'

import style from '@/styles/stock/StockFilters.module.css'
import PlusIcon from '@/assets/icons/PlusIcon'
import CloseIcon from '@/assets/icons/CloseIcon'

import FilterDropDown from '@/components/utilities/DropDown'

const filterOptions = ['Status']

export default function UserFilter({ setFilterState }) {
    const [dropDownState, setDropDownState] = useState({
        isDropDownOpen: false,
        isStatusDropDownOpen: false
    })

    const [selectedFilter, setSelectedFilter] = useState('Status')
    const [selectedStatus, setSelectedStatus] = useState('')
    const [searchQuery, setSearchQuery] = useState('')
    const [justClosed, setJustClosed] = useState(false);

    const dropDownRef = useRef(null)

    const handleCloseDropdown = () => {
        setDropDownState({
            isDropDownOpen: false,
            isStatusDropDownOpen: false
        });
        setJustClosed(true);
        setTimeout(() => setJustClosed(false), 300); // Prevent reopening for 300ms
    };

    const handleDropDown = (key) => {
        if (!justClosed) {
            setDropDownState((prevState) => ({
                ...prevState,
                [key]: !prevState[key] // Toggle the dropdown state
            }));
        }
    }

    const handleSelect = (setSelected, key, value) => {
        setSelected(value)
        const formattedValue = value === 'Ativo' ? true : value === 'Inativo' ? false : value;
        setFilterState((prevState) => ({
            ...prevState,
            filter: {
                ...prevState.filter,
                [key]: formattedValue
            }
        }))
        setDropDownState((prevState) => ({
            ...prevState,
            isDropDownOpen: false,
            isStatusDropDownOpen: false
        }))
    }

    const handleCloseFilter = (key) => {
        setSelectedStatus('')
        setFilterState((prevState) => {
            const newFilter = { ...prevState.filter }
            delete newFilter[key]
            return {
                ...prevState,
                filter: newFilter
            }
        })
    }

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            setFilterState((prevState) => ({
                ...prevState,
                searchQuery: searchQuery
            }))
        }, 300)

        return () => clearTimeout(delayDebounceFn)
    }, [searchQuery, setFilterState])

    useOutsideClick(dropDownRef, () => {
        if (dropDownState.isDropDownOpen) {
            handleCloseDropdown();
        }
    });

    return (
        <div className={style.containerFilter}>
            <div className={style.container}>
                <div className={style.innerContainer}>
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
                                    <span onClick={() => handleCloseFilter('status')} className={style.containerIcon}>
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
                                {selectedFilter === 'Status' && (
                                    <div className={style.dropDown}>
                                        <FilterDropDown
                                            label="Status"
                                            selected={selectedStatus}
                                            options={['Ativo', 'Inativo']}
                                            isOpen={dropDownState.isStatusDropDownOpen}
                                            onToggle={() => handleDropDown('isStatusDropDownOpen')}
                                            onSelect={(status) => handleSelect(setSelectedStatus, 'status', status)}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
                <div className={style.dropDown}>
                    <div className={style.content}>
                        <input
                            className={style.textInput}
                            type="text"
                            placeholder="Digite para buscar"
                            name="busca"
                            id="busca"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}