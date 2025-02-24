import { useState, useEffect } from 'react'
import React from 'react'
import classNames from 'classnames'

import { getEvents } from '@/pages/api/Scheduling/event'
import { listClients } from '@/pages/api/Register/client'
import { listProfessionals } from '@/pages/api/Register/user'
import { listEventProcedures } from '@/pages/api/Scheduling/eventProcedure'
import { getEventStatus } from '@/pages/api/Scheduling/eventStatus'
import { getEventColors } from '@/pages/api/Scheduling/eventColor'
import { getEventRecurrences } from '@/pages/api/Scheduling/eventRecurrence'
import ScheduleEventModal from '@/components/modais/ScheduleEventModal'
import style from '@/styles/scheduling/Day.module.css'
import Loader from '@/components/Loader' // Import the Loader component

export default function Day({ dados, filters }) {
    const permissions = JSON.parse(localStorage.getItem('user_permissions'))

    const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

    const [day, setDay] = useState(null)
    const [month, setMonth] = useState(null)
    const [year, setYear] = useState(null)
    const [dayOfWeek, setDayOfWeek] = useState(null)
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
    const [loading, setLoading] = useState(true) // Add loading state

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

    const fetchGetEvents = async () => {
        try {
            setLoading(true) // Set loading to true before fetching
            const adjustedMonth = dados.month + 1 // Ajusta o mês para ficar no formato correto (1-12)
            const startDay = `${dados.year}-${String(adjustedMonth).padStart(2, '0')}-${String(dados.day).padStart(2, '0')}`
            const endDay = startDay

            const output = await getEvents(startDay, endDay, filters)

            setEventos(output.data)
        } catch (error) {
            console.error('Erro ao carregar eventos:', error)
        } finally {
            setTimeout(() => setLoading(false), 50) // Delay setting loading to false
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

            if (clientsResponse.data && clientsResponse.data.clients) {
                clientsResponse.data.clients.names = clientsResponse.data.clients.map((client) => client.name)
            }
            if (proceduresResponse.data && proceduresResponse.data.procedures) {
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

    const handleMouseDown = (hourIndex, hora) => {
        setStartCell({ hourIndex, hora })
        setDraggedCells([{ hourIndex }])
    }

    const handleMouseEnter = (hourIndex) => {
        if (startCell) {
            const newDraggedCells = []
            const start = startCell.hourIndex < hourIndex ? startCell.hourIndex : hourIndex
            const end = hourIndex > startCell.hourIndex ? hourIndex : startCell.hourIndex

            for (let i = start; i <= end; i++) {
                newDraggedCells.push({ hourIndex: i })
            }

            setDraggedCells(newDraggedCells)
        }
    }

    const handleMouseUp = (hora) => {
        setEventoNovo({
            date: `${day}/${month + 1}/${year}`,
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

    const handleLoadCellContent = (style, hourIndex, hora, eventos, draggedCells, editEvent) => {
        let cellContent = []
        let currentEventId = null
        if (eventos && eventos.length > 0) {
            // Filtra os eventos que ocorrem no mesmo dia e hora
            const overlappingEvents = eventos.filter((evento) => {
                const startHour = timeToHour(evento.start_time)
                const endHour = timeToHour(evento.end_time)
                const currentHour = timeToHour(hora)
                return currentHour >= startHour && currentHour < endHour
            })

            eventos.forEach((evento, eventoIndex) => {
                const startHour = timeToHour(evento.start_time)
                const endHour = timeToHour(evento.end_time)
                const currentHour = timeToHour(hora)

                const isEventCell = hora == evento.start_time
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

        const isCellDragged = draggedCells.some((cell) => cell.hourIndex === hourIndex)

        return {
            cellContent: cellContent.length > 0 ? <div style={{ position: 'relative', height: '100%' }}>{cellContent}</div> : null,
            isCellDragged
        }
    }

    const isHoliday = (day, month, year) => {
        return holidays.some((holiday) => holiday.day === day && holiday.month === month + 1 && holiday.year === year)
    }

    const isToday = (day, month, year) => {
        const today = new Date()
        return day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
    }

    const handleEventChange = () => {
        fetchGetEvents()
    }

    useEffect(() => {
        if (dados) {
            setDay(dados.day)
            setMonth(dados.month)
            setYear(dados.year)
            setDayOfWeek(dayNames[new Date(dados.year, dados.month, dados.day).getDay()])

            fetchGetEvents()
        }
    }, [dados]) // Only depend on 'dados' to avoid multiple re-renders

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
        fetchFormOptions()
    }, []) // Only run once on mount

    const canEdit = permissions.includes('scheduling.event.show')
    

    return (
        <div className={style.calendarContainer}>
            {loading && <Loader />}
            <div className={style.calendar}>
                <div className={style.calendar_header}>
                    <div></div>
                    <div className={style.item_header}>
                        <div className={style.dayDetailsContainer}>
                            <div
                                className={classNames(style.containerDay, {
                                    [style.today]: isToday(day, month, year),
                                    hoverBgCursorPink: day !== new Date().getDate()
                                })}
                            >
                                <span className={classNames(style.headerNumber, 'text')}>{day}</span>
                            </div>
                            <div>
                                <span className="textSemiBold">{dayOfWeek}</span>
                            </div>
                        </div>
                        {isHoliday(day, month, year) && (
                            <div className={style.holidayContainer}>
                                {holidays
                                    .filter((holiday) => holiday.day === day && holiday.month === month + 1 && holiday.year === year)
                                    .map((holiday, index) => (
                                        <div key={index} className={classNames('textSemiBold', style.holiday)}>
                                            {holiday.name}
                                        </div>
                                    ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className={style.calendar_body}>
                    {dataTime.map((hour, hourIndex) => (
                        <React.Fragment key={hour}>
                            <div className={classNames(style.calendar_hour, 'text')}>{hour.endsWith('0') ? hour : ''}</div>
                            <div
                                className={classNames({
                                    [style.event_cell]: handleLoadCellContent(style, hourIndex, hour, eventos, draggedCells, editEvent).cellContent,
                                    [style.draggedCells]: handleLoadCellContent(style, hourIndex, hour, eventos, draggedCells, editEvent)
                                        .isCellDragged,
                                    [style.calendar_cell]: true
                                })}
                                key={`${hourIndex}`}
                                data-time={hour}
                                onMouseDown={() => handleMouseDown(hourIndex, hour)}
                                onMouseEnter={() => handleMouseEnter(hourIndex)}
                                onMouseUp={() => handleMouseUp(hour)}
                            >
                                {handleLoadCellContent(style, hourIndex, hour, eventos, draggedCells, editEvent).cellContent}
                            </div>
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
        </div>
    )
}
