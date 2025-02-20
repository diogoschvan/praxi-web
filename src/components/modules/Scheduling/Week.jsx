import { useState, useEffect } from 'react'
import React from 'react'
import classNames from 'classnames'

import { listConfigSchedule } from '@/pages/api/Settings/scheduleSettings'
import { getEvents } from '@/pages/api/Scheduling/event'
import { listClients } from '@/pages/api/Register/client'
import { listProfessionals } from '@/pages/api/Register/user'
import { listEventProcedures } from '@/pages/api/Scheduling/eventProcedure'
import { getEventStatus } from '@/pages/api/Scheduling/eventStatus'
import { getEventColors } from '@/pages/api/Scheduling/eventColor'
import { getEventRecurrences } from '@/pages/api/Scheduling/eventRecurrence'
import ScheduleEventModal from '@/components/modais/ScheduleEventModal'
import style from '@/styles/scheduling/Week.module.css'

export default function Week({ dados, onSelectDay, filters }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    const [config, setConfig] = useState(null)
    const [days, setDays] = useState([])
    const [month, setMonth] = useState(null)
    const [year, setYear] = useState(null)
    const [weekIndex, setWeekIndex] = useState(0)
    const [direction, setDirection] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [startCell, setStartCell] = useState(null)
    const [draggedCells, setDraggedCells] = useState([])
    const [eventos, setEventos] = useState([])
    const [eventoNovo, setEventoNovo] = useState([])
    const [eventToEdit, setEventToEdit] = useState([])
    const [holidays, setHolidays] = useState([])
    const [formOptions, setFormOptions] = useState({
        clients: [],
        professionals: [],
        procedures: [],
        status: [],
        colors: [],
        recurrences: []
    })

    const generateTimeSlots = (interval) => {
        const slots = []
        for (let hour = 0; hour < 24; hour++) {
            for (let minute = 0; minute < 60; minute += interval) {
                const formattedHour = String(hour).padStart(2, '0')
                const formattedMinute = String(minute).padStart(2, '0')
                slots.push(`${formattedHour}:${formattedMinute}`)
            }
        }
        return slots
    }

    const hours = generateTimeSlots(30) // Gerando os horários
    const dataTime = generateTimeSlots(15) // Gerando os horários menores
    const weekDays = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']

    const fetchGetConfig = async () => {
        try {
            const output = await listConfigSchedule()
            setConfig(output.data)
        } catch (error) {
            console.error('Erro:', error)
        }
    }

    const fetchGetEvents = async () => {
        try {
            const adjustedMonth = dados.month + 1 // Ajusta o mês para ficar no formato correto (1-12)

            // Se a semana está cruzando o mês (ex: de dezembro para janeiro), verificamos se ainda estamos no mesmo mês
            const isSameMonth = dados.startDay < dados.endDay
            const nextMonth = isSameMonth ? adjustedMonth : adjustedMonth === 12 ? 1 : adjustedMonth + 1
            const nextYear = isSameMonth ? dados.year : adjustedMonth === 12 ? dados.year + 1 : dados.year

            const startDay = `${dados.year}-${String(adjustedMonth).padStart(2, '0')}-${String(dados.startDay).padStart(2, '0')}`
            const endDay = `${nextYear}-${String(nextMonth).padStart(2, '0')}-${String(dados.endDay).padStart(2, '0')}`

            const output = await getEvents(startDay, endDay, filters)

            setEventos(output.data)
        } catch (error) {
            console.error('Erro ao carregar eventos:', error)
        }
    }

    const fetchHolidays = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/proxy/feriados/${month + 1}/${year}`)
            if (!response.ok) {
                throw new Error('Erro ao buscar feriados')
            }
            const data = await response.json()
            setHolidays(data.data)
        } catch (error) {
            console.error('Erro ao buscar feriados:', error)
        }
    }

    const fetchFormOptions = async () => {
        try {
            const [clientsResponse, professionalsResponse, proceduresResponse, statusResponse, colorsResponse, recurrencesResponse] =
                await Promise.all([
                    listClients(),
                    listProfessionals(),
                    listEventProcedures(),
                    getEventStatus(),
                    getEventColors(),
                    getEventRecurrences()
                ])

            if (clientsResponse.data) {
                clientsResponse.data.clients.names = clientsResponse.data.clients.map((client) => client.name)
            }
            if (proceduresResponse.data) {
                proceduresResponse.data.procedures.names = proceduresResponse.data.procedures.map((procedure) => procedure.name)
            }
            if (recurrencesResponse.data) {
                recurrencesResponse.data.names = recurrencesResponse.data.map((recurrence) => recurrence.name)
            }

            setFormOptions({
                clients: clientsResponse.data.clients || [],
                professionals: professionalsResponse.data || [],
                procedures: proceduresResponse.data.procedures || [],
                status: statusResponse.data || [],
                colors: colorsResponse.data || [],
                recurrences: recurrencesResponse.data || []
            })
        } catch (error) {
            console.error('Erro ao buscar opções do formulário:', error)
        }
    }

    const handleMouseDown = (hourIndex, hora, dayIndex) => {
        setStartCell({ hourIndex, hora })
        setDraggedCells([{ hourIndex, dayIndex }])
    }

    const handleMouseEnter = (hourIndex, dayIndex) => {
        if (startCell) {
            const newDraggedCells = []
            const start = startCell.hourIndex < hourIndex ? startCell.hourIndex : hourIndex
            const end = hourIndex > startCell.hourIndex ? hourIndex : startCell.hourIndex

            for (let i = start; i <= end; i++) {
                newDraggedCells.push({ hourIndex: i, dayIndex })
            }

            setDraggedCells(newDraggedCells)
        }
    }

    const handleMouseUp = (date, hora) => {
        setEventoNovo({
            date: date + '/' + (month + 1) + '/' + year,
            start: startCell.hora < hora ? startCell.hora : hora,
            end: hora < startCell.hora ? startCell.hora : hora
        })

        setIsModalOpen(true)
        setStartCell(null)
        setDraggedCells([])
        setEventToEdit(null)
    }

    const editEvent = (event) => {
        setEventToEdit(event)
    }

    const timeToHour = (time) => {
        const [hours] = time.split(':').map(Number)
        return hours
    }

    const handleLoadCellContent = (style, hourIndex, hora, dayIndex, eventos, draggedCells, editEvent) => {
        let cellContent = []
        let currentEventId = null
        if (eventos && eventos.length > 0) {
            // Filtra os eventos que ocorrem no mesmo dia e hora
            const overlappingEvents = eventos.filter((evento) => {
                const startHour = timeToHour(evento.start_time)
                const endHour = timeToHour(evento.end_time)
                const currentHour = timeToHour(hora)
                return dayIndex === evento.selected_day_index && currentHour >= startHour && currentHour < endHour
            })

            eventos.forEach((evento, eventoIndex) => {
                const startHour = timeToHour(evento.start_time)
                const endHour = timeToHour(evento.end_time)
                const currentHour = timeToHour(hora)

                const isEventCell = dayIndex === evento.selected_day_index && hora == evento.start_time
                const jaExibido = currentEventId === evento.id

                if (isEventCell && currentHour === startHour && !jaExibido) {
                    const duration = (endHour - startHour) * 4 * 25
                    const leftOffset = (overlappingEvents.findIndex((e) => e.id === evento.id) * 100) / overlappingEvents.length
                    const width = overlappingEvents.length > 1 ? 75 / overlappingEvents.length : ''
                    cellContent.push(
                        <div
                            key={eventoIndex}
                            onClick={canEdit ? () => editEvent(evento) : null}
                            className={classNames(style.event_block, {
                                [style.disabled]: !canEdit
                            })}
                            style={{
                                height: `${duration}px`,
                                backgroundColor: evento.color,
                                position: 'absolute',
                                left: `${leftOffset}%`,
                                width: `${width}%`
                            }}
                            title={!canEdit ? 'Você não tem acesso para visualizar este evento' : ''}
                        >
                            <span className="textSemiBoldWhite">{evento.client}</span>
                            <span className="textWhite">{evento.start_time + ' - ' + evento.end_time}</span>
                        </div>
                    )
                    currentEventId = evento.id
                }
            })
        }

        const isCellDragged = draggedCells.some((cell) => cell.hourIndex === hourIndex && cell.dayIndex === dayIndex)

        return {
            cellContent: cellContent.length > 0 ? <div style={{ position: 'relative', height: '100%' }}>{cellContent}</div> : null,
            isCellDragged
        }
    }

    const hasHolidayThisWeek = dados.nextMonth != null ?  holidays.next_month?.some((holiday) => days.includes(holiday.day)) : holidays.current_month?.some((holiday) => days.includes(holiday.day))

    const isHoliday = (day) => {
        if (holidays) {
            if ((weekIndex === 0 || weekIndex === 1) && days.includes(1)) {
                if (holidays.last_month && holidays.last_month.some((holiday) => holiday.day === day)) {
                    return true
                }
                return holidays.current_month && holidays.current_month.some((holiday) => holiday.day === day)
            } else if ((weekIndex === 4 || weekIndex === 5) && days[0] !== 1 && days[6] !== 30) {
                if (holidays.next_month && holidays.next_month.some((holiday) => holiday.day === day)) {
                    return true
                }
                if (day !== 1 && day <= 30) {
                    return holidays.current_month && holidays.current_month.some((holiday) => holiday.day === day)
                }
            } else {
                return holidays.current_month && holidays.current_month.some((holiday) => holiday.day === day)
            }
        }
    }

    const isToday = (day, month, year) => {
        const today = new Date()
        return day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
    }

    const handleSelectDay = (day, index, weekIndex, direction) => {
        return (
            isToday(day, month, year) ||
            (index === 0 && !isToday(day, month, year) && (direction === 'BACKWARD' || direction === 'FORWARD') && weekIndex !== 0 && weekIndex !== 1)
        )
    }

    const handleEventChange = () => {
        fetchGetEvents()
    }

    useEffect(() => {
        if (dados) {
            setDays(dados.days)
            setMonth(dados.month)
            setYear(dados.year)
            setWeekIndex(dados.index)
            setDirection(dados.direction ?? null)

            fetchGetEvents()
        }
    }, [dados])

    useEffect(() => {
        if (filters) {
            fetchGetEvents()
        }
    }, [filters])

    useEffect(() => {
        if (year && month !== null) {
            fetchHolidays()
        }
    }, [year, month])

    useEffect(() => {
        fetchGetConfig()
        fetchFormOptions()
    }, [])

    const canEdit = permissions.includes('scheduling.event.show')

    return (
        <div className={style.calendar}>
            <div className={style.calendar_header}>
                <div className={style.empty_header}></div>
                {days.map((day, index) => (
                    <div key={index}>
                        <div className={style.item_header}>
                            <div
                                className={classNames(style.containerDay, {
                                    [style.today]: handleSelectDay(day, index, weekIndex, direction),
                                    hoverBgCursorPink: day !== new Date().getDate()
                                })}
                                onClick={() => onSelectDay(day, month, year)}
                            >
                                <span className={classNames(style.headerNumber, 'text')}>{day}</span>
                            </div>
                            <span className="text">{weekDays[index]}</span>
                        </div>
                        {hasHolidayThisWeek &&
                            holidays.current_month?.map((holiday, index) => (
                                <div
                                    key={index}
                                    className={classNames('textSemiBold', {
                                        [style.holidayContainer]: !isHoliday(day),
                                        [style.holiday]: isHoliday(day),
                                        [style.firstHoliday]: index === 0,
                                        [style.lastHoliday]: index === holidays.current_month.length - 1
                                    })}
                                >
                                    {isHoliday(day) && holiday.name}
                                </div>
                            ))}
                    </div>
                ))}
            </div>
            <div className={style.calendar_body}>
                {dataTime.map((hour, hourIndex) => (
                    <React.Fragment key={hour}>
                        <div className={classNames(style.calendar_hour, 'text')}>{hour.endsWith('0') ? hour : ''}</div>
                        {weekDays.map((day, dayIndex) => {
                            const { cellContent, isCellDragged } = handleLoadCellContent(
                                style,
                                hourIndex,
                                hour,
                                dayIndex,
                                eventos,
                                draggedCells,
                                editEvent
                            )
                            const isWorkingDay = config?.some((item) => {
                                return item.day_of_week === day && item.is_working_day
                            })

                            const isWorkingHour = config?.some((item) => {
                                return hour >= item.start_time && hour <= item.end_time
                            })
                            const isHalfHour = !String(hour).endsWith('0')
                            return (
                                <div
                                    className={classNames({
                                        [style.event_cell]: cellContent,
                                        [style.draggedCells]: isCellDragged,
                                        [style.calendar_cell]: isWorkingDay && isWorkingHour,
                                        [style.calendar_cell_non_working_hour]: !isWorkingDay || !isWorkingHour,
                                        [style.calendar_cell_half]: isWorkingDay && isWorkingHour && isHalfHour,
                                        [style.calendar_cell_half_non_working_hour]: (!isWorkingDay || !isWorkingHour) && isHalfHour
                                    })}
                                    key={`${hourIndex}-${dayIndex}`}
                                    data-time={hour}
                                    onMouseDown={() => handleMouseDown(hourIndex, hour, dayIndex)}
                                    onMouseEnter={() => handleMouseEnter(hourIndex, dayIndex)}
                                    onMouseUp={() => handleMouseUp(days[dayIndex], hour)}
                                >
                                    {cellContent}
                                </div>
                            )
                        })}
                    </React.Fragment>
                ))}
            </div>

            {isModalOpen && (
                <ScheduleEventModal
                    onClose={() => setIsModalOpen(false)}
                    newEvent={eventoNovo}
                    eventToEdit={eventToEdit}
                    onEventChange={handleEventChange}
                    formOptions={formOptions}
                />
            )}
        </div>
    )
}
