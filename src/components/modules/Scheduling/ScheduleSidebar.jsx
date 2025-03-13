import { useState, useRef, useEffect } from 'react'
import style from '@/styles/scheduling/ScheduleSidebar.module.css'

import { listClients } from '@/pages/api/Register/client'
import { listProfessionals } from '@/pages/api/Register/user'
import { listEventProcedures } from '@/pages/api/Scheduling/eventProcedure'
import FilterDropDown from '@/components/utilities/DropDown'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

import MiniCalendar from '@/components/modules/Scheduling/MiniCalendar'

export default function ScheduleSidebar({ onSelectDate, onSelectViewMode, selectedDate, onFiltersChange }) {
    const [dropDownState, setDropDownState] = useState({
        isProfissionalDropDownOpen: false,
        isPacientDropDownOpen: false,
        isProcedimentoDropDownOpen: false
    })

    const [selectedItem, setSelectedItem] = useState({
        professional: 'Selecione',
        client: 'Selecione',
        procedure: 'Selecione'
    })

    const [professionals, setProfessionals] = useState([])
    const [clients, setClients] = useState([])
    const [procedures, setProcedures] = useState([])
    const [filters, setFilters] = useState({})
    const [isOpenOpcoesAvancadas, setIsOpenOpcoesAvancadas] = useState(false)

    const dropDownRef = useRef(null)
    const dropdownRefs = {
        professional: useRef(null),
        client: useRef(null),
        procedure: useRef(null)
    };

    const fetchFiltersOptions = async () => {
        try {
            const [clients, professionals, procedures] = await Promise.all([listClients(), listProfessionals(), listEventProcedures()])

            const mapNames = (data) => (data ? data.map((item) => item.name) : [])

            const clientsData = clients.data.clients || []
            const professionalsData = professionals.data || []
            const proceduresData = procedures.data.procedures || []

            if (clientsData.length === 0) {
                setSelectedItem((prevState) => ({ ...prevState, client: 'Nenhum paciente cadastrado' }))
            } else {
                clientsData.names = mapNames(clientsData)
            }

            if (proceduresData.length === 0) {
                setSelectedItem((prevState) => ({ ...prevState, procedure: 'Nenhum procedimento cadastrado' }))
            } else {
                proceduresData.names = mapNames(proceduresData)
            }

            if (professionalsData.length === 0) {
                setSelectedItem((prevState) => ({ ...prevState, professional: 'Nenhum profissional cadastrado' }))
            } else {
                professionalsData.names = mapNames(professionalsData)
            }

            setProfessionals(professionalsData)
            setClients(clientsData)
            setProcedures(proceduresData)
        } catch (error) {
            console.error('Erro ao buscar opções do formulário:', error)
        }
    }

    const findByName = (list, name) => {
        const item = list.find((item) => item.name === name)
        return item ? item.id : null
    }

    const handleFilterChange = (key, value) => {
        let filteredValue
        let filterKey

        switch (key) {
            case 'professional':
                filteredValue = findByName(professionals, value)
                filterKey = 'professional_id'
                break
            case 'client':
                filteredValue = findByName(clients, value)
                filterKey = 'client_id'
                break
            case 'procedure':
                filteredValue = findByName(procedures, value)
                filterKey = 'procedure_id'
                break
            default:
                filteredValue = value
                filterKey = key
        }

        setFilters((prevState) => {
            const newFilters = {
                ...prevState,
                [filterKey]: filteredValue
            }
            onFiltersChange(newFilters)
            return newFilters
        })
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

    const handleSelect = (key, value) => {
        handleFilterChange(key, value);
        setSelectedItem((prevState) => ({
            ...prevState,
            [key]: value
        }));
        setDropDownState((prevState) => ({
            ...prevState,
            [`is${key.charAt(0).toUpperCase() + key.slice(1)}DropDownOpen`]: false
        }));
    };

    const handleClearFilters = () => {
        setSelectedItem({
            professional: professionals.names && professionals.names.length > 0 ? 'Selecione' : 'Nenhum profissional cadastrado',
            client: clients.names && clients.names.length > 0 ? 'Selecione' : 'Nenhum paciente cadastrado',
            procedure: procedures.names && procedures.names.length > 0 ? 'Selecione' : 'Nenhum procedimento cadastrado'
        });
        setFilters({});
        onFiltersChange({});
        Object.keys(dropdownRefs).forEach((key) => {
            dropdownRefs[key].current.resetSearchTerm();
        });
    };

    useEffect(() => {
        fetchFiltersOptions()
    }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
            Object.keys(dropdownRefs).forEach((key) => {
                if (dropdownRefs[key].current && !dropdownRefs[key].current.contains(event.target) && dropDownState[`is${key.charAt(0).toUpperCase() + key.slice(1)}DropDownOpen`]) {
                    setDropDownState((prevState) => ({
                        ...prevState,
                        [`is${key.charAt(0).toUpperCase() + key.slice(1)}DropDownOpen`]: false
                    }));
                }
            });
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [dropdownRefs, dropDownState]);

    const handleDateSelection = (date) => {
        onSelectDate(date)
        onSelectViewMode('dia')
    }

    return (
        <div className={style.sidebar}>
            <div className={style.schedule}>
                <MiniCalendar data={selectedDate} onSelectDate={handleDateSelection} />
            </div>
            <div className={style.filters}>
                <div className={style.filtersHeader}>
                    <span className="textBoldTitle">Filtros</span>
                    <span onClick={handleClearFilters} className={style.pinkText}>
                        <strong>Limpar filtros</strong>
                    </span>
                </div>
                <div className={style.filtersOptions}>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            ref={dropdownRefs.professional}
                            label="Profisionais"
                            selected={selectedItem.professional}
                            options={professionals.names || []}
                            isOpen={dropDownState.isProfissionalDropDownOpen}
                            onToggle={() => handleDropDown('isProfissionalDropDownOpen')}
                            onSelect={(professional) => handleSelect('professional', professional)}
                        />
                    </div>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            ref={dropdownRefs.client}
                            label="Clientes"
                            selected={selectedItem.client}
                            options={clients.names || []}
                            isOpen={dropDownState.isPacientDropDownOpen}
                            onToggle={() => handleDropDown('isPacientDropDownOpen')}
                            onSelect={(client) => handleSelect('client', client)}
                        />
                    </div>
                    <div className={style.containerOptions}>
                        <FilterDropDown
                            ref={dropdownRefs.procedure}
                            label="Procedimentos"
                            selected={selectedItem.procedure}
                            options={procedures.names || []}
                            isOpen={dropDownState.isProcedimentoDropDownOpen}
                            onToggle={() => handleDropDown('isProcedimentoDropDownOpen')}
                            onSelect={(procedure) => handleSelect('procedure', procedure)}
                        />
                    </div>
                    {/* <div className={style.containerOptions}>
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
                                    <span className="text">Mostrar feriados</span>
                                </div>
                            </div>
                        )}
                    </div> */}
                </div>
            </div>
        </div>
    )
}
