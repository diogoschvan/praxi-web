import { useState, useEffect } from 'react'
import React from 'react'
import classNames from 'classnames'

import { getConfigSchedule, getEventsSchedule } from '@/pages/api/schedule'
import ScheduleEventModal from '@/components/modais/ScheduleEventModal'
import style from '@/styles/scheduling/Week.module.css'

export default function Week({ dados }) {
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

    const fetchConfig = async () => {
        try {
            const output = await getConfigSchedule()
            setConfig(output.data)
        } catch (error) {
            console.error('Erro:', error)
        }
    }

    const fetchEvents = async () => {
        try {
            const output = await getEventsSchedule(dados.startDay, dados.endDay, dados.month, dados.year)
            setEventos(output.data)
        } catch (error) {
            console.error('Erro:', error)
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

    const handleMouseDown = (hourIndex, hora, dayIndex) => {
        setStartCell({ hourIndex, hora, dayIndex })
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
            day: startCell.dayIndex,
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

    const handleLoadCellContent = (style, hourIndex, hora, dayIndex, eventos, draggedCells, editEvent, dia) => {
        let cellContent = []
        let currentEventId = null

        // Filtra os eventos que ocorrem no mesmo dia e hora
        const overlappingEvents = eventos.filter((evento) => {
            const startHour = timeToHour(evento.start)
            const endHour = timeToHour(evento.end)
            const currentHour = timeToHour(hora)
            return dayIndex === evento.dayIndex && currentHour >= startHour && currentHour < endHour
        })

        eventos.forEach((evento, eventoIndex) => {
            const startHour = timeToHour(evento.start)
            const endHour = timeToHour(evento.end)
            const currentHour = timeToHour(hora)

            const isEventCell = dayIndex === evento.dayIndex && hora == evento.start
            const jaExibido = currentEventId === evento.id

            if (isEventCell && currentHour === startHour && !jaExibido) {
                const duration = (endHour - startHour) * 4 * 25
                const leftOffset = (overlappingEvents.findIndex((e) => e.id === evento.id) * 100) / overlappingEvents.length
                const width = overlappingEvents.length > 1 ? 75 / overlappingEvents.length : ''
                cellContent.push(
                    <div
                        key={eventoIndex}
                        onClick={() => editEvent(evento)}
                        className={style.event_block}
                        style={{
                            height: `${duration}px`,
                            backgroundColor: evento.color,
                            position: 'absolute',
                            left: `${leftOffset}%`,
                            width: `${width}%`
                        }}
                    >
                        <span className="textSemiBoldWhite">{evento.client}</span>
                        <span className="textWhite">{evento.start + ' - ' + evento.end}</span>
                    </div>
                )
                currentEventId = evento.id
            }
        })

        const isCellDragged = draggedCells.some((cell) => cell.hourIndex === hourIndex && cell.dayIndex === dayIndex)

        return {
            cellContent: cellContent.length > 0 ? <div style={{ position: 'relative', height: '100%' }}>{cellContent}</div> : null,
            isCellDragged
        }
    }

    const isHoliday = (day) => {
        if (holidays) {
            if ((weekIndex === 0 || weekIndex === 1) && days.includes(1)) {
                if (holidays.last_month && holidays.last_month.some((holiday) => holiday.day === day)) {
                    return true
                }
                return holidays.current_month && holidays.current_month.some((holiday) => holiday.day === day)
            } else if ((weekIndex === 4 || weekIndex === 5) && days[0] !== 1 && days[6] !== 30) {
                console.log(days, holidays)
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
        console.log(today.getDate(), today.getMonth(), today.getFullYear())
        return day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
    }

    const handleSelectDay = (day, index, weekIndex, direction) => {
        console.log(day, index, weekIndex, direction)
        return (
            isToday(day, month, year) ||
            (index === 0 && !isToday(day, month, year) && (direction === 'BACKWARD' || direction === 'FORWARD') && weekIndex !== 0 && weekIndex !== 1)
        )
    }

    useEffect(() => {
        if (dados) {
            setDays(dados.days)
            setMonth(dados.month)
            setYear(dados.year)
            setWeekIndex(dados.index)
            setDirection(dados.direction ?? null)
            fetchConfig()
            fetchEvents()
        }
    }, [dados])

    useEffect(() => {
        if (year && month !== null) {
            fetchHolidays()
        }
    }, [year, month])

    useEffect(() => {
        fetchConfig()
        fetchEvents()
    }, [])

    return (
        <div className={style.calendar}>
            <div className={style.calendar_header}>
                <div className={style.empty_header}></div>
                {days.map((day, index) => (
                    <div>
                        <div className={style.item_header} key={index}>
                            <div
                                className={classNames(style.containerDay, {
                                    [style.today]: handleSelectDay(day, index, weekIndex, direction),
                                    hoverBgCursorPink: day !== new Date().getDate()
                                })}
                            >
                                <span className={classNames(style.headerNumber, 'text')}>{day}</span>
                            </div>
                            <span className="text">{weekDays[index]}</span>
                        </div>
                        {isHoliday(day) && <div>Feriado</div>}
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
                                editEvent,
                                days[dayIndex]
                            )
                            const isWorkingDay = config?.workDays.includes(day)
                            const isWorkingHour = hour >= config?.startOfWorkday && hour <= config?.endOfWorkday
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
                <ScheduleEventModal onClose={() => setIsModalOpen(false)} newEvent={eventoNovo} eventToEdit={eventToEdit} workSchedule={config} />
            )}
        </div>
    )
}
