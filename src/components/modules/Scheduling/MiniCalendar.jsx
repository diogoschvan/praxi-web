import { useState, useEffect } from 'react'
import classNames from 'classnames'
import style from '@/styles/scheduling/MiniCalendar.module.css'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'

const BACKWARD = 'backward'
const FORWARD = 'forward'

export default function MiniCalendar() {
    const [days, setDays] = useState([])
    const [month, setMonth] = useState(new Date().getMonth())
    const [year, setYear] = useState(new Date().getFullYear())
    const [matrix, setMatrix] = useState(
        Array(6)
            .fill()
            .map(() => Array(7).fill(null))
    )
    const [daySelecionado, setDaySelecionado] = useState(null)
    const [monthSelecionado, setMonthSelecionado] = useState(null)

    useEffect(() => {
        setDays(generateDaysArrayForMonth(month, year))
        setMatrix(generateMatrix(month, year))
    }, [month, year])

    const getMonthName = (month) => {
        const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
        return months[month]
    }

    const calculateMonth = (initialMonth, offset) => {
        const newMonth = (initialMonth + offset) % 12
        return newMonth < 0 ? newMonth + 12 : newMonth
    }

    const generateDaysArrayForMonth = (month, year) => {
        const daysInPreviousMonth = new Date(year, month, 0).getDate()
        const daysInMonth = new Date(year, month + 1, 0).getDate()
        const firstDayOfWeek = new Date(year, month, 1).getDay()
        const days = []

        const previousMonthDaysToShow = firstDayOfWeek === 0 ? 7 : firstDayOfWeek

        for (let i = previousMonthDaysToShow; i > 0; i--) {
            const arrayPrev = []
            arrayPrev['prev'] = daysInPreviousMonth - i + 1

            days.push(arrayPrev)
        }

        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i)
        }

        const restoDias = 42 - days.length

        for (let i = 1; i <= restoDias; i++) {
            const arrayAfter = []
            arrayAfter['aft'] = i

            days.push(arrayAfter)
        }

        const weeks = []
        for (let i = 0; i < days.length; i += 7) {
            weeks.push(days.slice(i, i + 7))
        }

        return weeks
    }

    const handleHeaderClick = (direction) => {
        if (direction === BACKWARD) {
            const newMonth = calculateMonth(month, -1)
            if (newMonth === 11) {
                setYear(year - 1)
            }
            setMonth(newMonth)
        }
        if (direction === FORWARD) {
            const newMonth = calculateMonth(month, 1)
            if (newMonth === 0) {
                setYear(year + 1)
            }
            setMonth(newMonth)
        }
    }

    const generateMatrix = (month, year) => {
        const daysInMonth = new Date(year, month + 1, 0).getDate()
        const newMatrix = []
        let dayCounter = 1

        for (let i = 0; i < 6; i++) {
            const row = []
            for (let j = 0; j < 7; j++) {
                row.push(dayCounter <= daysInMonth ? dayCounter : null)
                dayCounter++
            }
            newMatrix.push(row)
        }

        return newMatrix
    }
    const handlestyle = (day, month) => {
        if (daySelecionado !== null && monthSelecionado !== null) {
            if (daySelecionado === day && monthSelecionado === month) {
                return style.today
            }

            if (daySelecionado != day && day === new Date().getDate() && month === new Date().getMonth()) {
                return style.sinalizarDiaAtual
            }
        } else {
            if (day === new Date().getDate() && month === new Date().getMonth()) {
                return style.today
            }
        }
    }

    const handleDaySelecionado = (day, month) => {
        console.log(day, month)
        setDaySelecionado(day)
        setMonthSelecionado(month)
    }

    const renderDayContent = (day, rowIndex, colIndex) => {
        const handleClick = () => {
            handleDaySelecionado(day, month)

            if (day.prev) {
                handleHeaderClick(BACKWARD)
                handleDaySelecionado(day.prev, month - 1)
            }
            if (day.aft) {
                handleHeaderClick(FORWARD)
                handleDaySelecionado(day.aft, month + 1)
            }
        }
        if (day.prev) {
            return (
                <td onClick={handleClick} className={style.calendarDayCell} key={`row-${rowIndex}-col-${colIndex}`}>
                    <div className={style.calendarDayContainerPrev}>{day.prev}</div>
                </td>
            )
        } else if (day.aft) {
            return (
                <td onClick={handleClick} className={style.calendarDayCell} key={`row-${rowIndex}-col-${colIndex}`}>
                    <div className={style.calendarDayContainerAft}>{day.aft}</div>
                </td>
            )
        } else {
            return (
                <td onClick={handleClick} className={handlestyle(day, month)} key={`row-${rowIndex}-col-${colIndex}`}>
                    <div className={style.calendarDayContainer}>{day}</div>
                </td>
            )
        }
    }

    return (
        <div className={classNames('naoSelecionavel', style.containerMiniCalendar)}>
            <div className={style.miniCalendarHeader}>
                <span onClick={() => handleHeaderClick(BACKWARD)} className={style.containerIcon}>
                    <ArrowBackIcon className={classNames(style.icon, 'colorIconDefault')} />
                </span>
                <div className="flexRow">
                    <span>{`${getMonthName(month)} ${year}`}</span>
                </div>
                <span onClick={() => handleHeaderClick(FORWARD)} className={style.containerIcon}>
                    <ArrowFowardIcon className={classNames(style.icon, 'colorIconDefault')} />
                </span>
            </div>
            <div className={style.miniCalendarBody}>
                <table className={style.calendarTable}>
                    <thead>
                        <tr className={style.dayNameRow}>
                            <th className={style.dayNameCell}>D</th>
                            <th className={style.dayNameCell}>S</th>
                            <th className={style.dayNameCell}>T</th>
                            <th className={style.dayNameCell}>Q</th>
                            <th className={style.dayNameCell}>Q</th>
                            <th className={style.dayNameCell}>S</th>
                            <th className={style.dayNameCell}>S</th>
                        </tr>
                    </thead>
                    <tbody>
                        {days.map((week, rowIndex) => (
                            <tr key={rowIndex}>{week.map((day, colIndex) => renderDayContent(day, rowIndex, colIndex))}</tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
