import { useState, useRef } from 'react'
import style from '@/styles/scheduling/ScheduleSidebar.module.css'

import FilterDropDown from '@/components/utilities/DropDown'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

import MiniCalendar from '@/components/modules/Scheduling/MiniCalendar'

const filterOptions = ['Busca', 'Status', 'Categoria', 'Preço']

export default function ScheduleSidebar({selectedDate}) {
    const [dropDownState, setDropDownState] = useState({
        isStatusDropDownOpen: false,
        isProfissionalDropDownOpen: false,
        isPacientDropDownOpen: false,
        isProcedimentoDropDownOpen: false
    })

    const [selectedFilter, setSelectedFilter] = useState('Busca')
    const [selectedStatus, setSelectedStatus] = useState('')
    const [selectedCategory, setSelectedCategory] = useState([])
    const [selectedPrice, setSelectedPrice] = useState('')
    const [isOpenOpcoesAvancadas, setIsOpenOpcoesAvancadas] = useState(false)

    const dropDownRef = useRef(null)

    const handleCloseDropdown = () => {
        setDropDownState((prevState) => ({
            ...prevState,
            isStatusDropDownOpen: false,
            isProfissionalDropDownOpen: false,
            isPacientDropDownOpen: false,
            isProcedimentoDropDownOpen: false
        }))
    }

    const handleDropDown = (key) => {
        setDropDownState((prevState) => ({
            ...prevState,
            [key]: !prevState[key]
        }))
    }

    const handleOpcoesAvancadas = () => {
        setIsOpenOpcoesAvancadas(!isOpenOpcoesAvancadas)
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
                isStatusDropDownOpen: false,
                isProfissionalDropDownOpen: false,
                isPacientDropDownOpen: false,
                isProcedimentoDropDownOpen: false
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

    return (
        <div className={style.sidebar}>
            <div className={style.schedule}>
                <MiniCalendar data={selectedDate}/>
            </div>
            <div className={style.filters}>
                <div className={style.filtersHeader}>
                    <span className="textBoldTitle">Filtros</span>
                    <span className={style.pinkText}>
                        <strong>Limpar filtros</strong>
                    </span>
                </div>
                <div className={style.filtersOptions}>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            label="Status"
                            selected={''}
                            options={['Ativo', 'Inativo']}
                            isOpen={dropDownState.isStatusDropDownOpen}
                            onToggle={() => handleDropDown('isStatusDropDownOpen')}
                            onSelect={(status) => handleSelect(setSelectedStatus, status)}
                        />
                    </div>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            label="Profisional"
                            selected={''}
                            options={['Ativo', 'Inativo']}
                            isOpen={dropDownState.isProfissionalDropDownOpen}
                            onToggle={() => handleDropDown('isProfissionalDropDownOpen')}
                            onSelect={(status) => handleSelect(setSelectedStatus, status)}
                        />
                    </div>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            label="Paciente"
                            selected={''}
                            options={['Ativo', 'Inativo']}
                            isOpen={dropDownState.isPacientDropDownOpen}
                            onToggle={() => handleDropDown('isPacientDropDownOpen')}
                            onSelect={(status) => handleSelect(setSelectedStatus, status)}
                        />
                    </div>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            label="Procedimento"
                            selected={''}
                            options={['Ativo', 'Inativo']}
                            isOpen={dropDownState.isProcedimentoDropDownOpen}
                            onToggle={() => handleDropDown('isProcedimentoDropDownOpen')}
                            onSelect={(status) => handleSelect(setSelectedStatus, status)}
                        />
                    </div>
                    <div className={style.containerOptions}>
                        <div onClick={handleOpcoesAvancadas} className={style.containerAdvancedOptions}>
                            <span className={style.pinkText}>Opções avançadas</span>
                            <span className={style.containerIcon}>
                                <ArrowDownIcon className="icon colorIconDefault" />
                            </span>
                        </div>
                        {isOpenOpcoesAvancadas && (
                            <div className="marginTop15">
                                <div className={style.advancedOptions}>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                    <span className="text">Mostrar finais de semana</span>
                                </div>
                                <div className={style.advancedOptions}>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                    <span className="text">Mostrar lembretes</span>
                                </div>
                                <div className={style.advancedOptions}>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                    <span className="text">Mostrar feriados</span>
                                </div>
                                <div className={style.advancedOptions}>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                    <span className="text">Mostrar eventos do sistema</span>
                                </div>
                                <div className={style.advancedOptions}>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                    <span className="text">Mostrar eventos no mês</span>
                                </div>
                                <div className={style.advancedOptions}>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                    <span className="text">Sobrepor eventos</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
