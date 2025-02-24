import { useState, useEffect, use } from 'react'
import classNames from 'classnames'
import style from '@/styles/scheduling/MiniCalendar.module.css'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'

const BACKWARD = 'backward'
const FORWARD = 'forward'

export default function MiniCalendar({ onSelectDate, data, setSelectDate }) {
    const [days, setDays] = useState([])
    const [month, setMonth] = useState(new Date().getMonth())
    const [year, setYear] = useState(new Date().getFullYear())
    const [daySelecionado, setDaySelecionado] = useState(null)
    const [monthSelecionado, setMonthSelecionado] = useState(null)
    const [yearSelecionado, setYearSelecionado] = useState(null)

    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

    const generateCalendarDays = (month, year) => {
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

    const handleNavigation = (direction) => {
        if (direction === BACKWARD) {
            setMonth((prev) => (prev - 1 < 0 ? 11 : prev - 1))
            if (month === 0) setYear((prev) => prev - 1)
        } else {
            setMonth((prev) => (prev + 1 > 11 ? 0 : prev + 1))
            if (month === 11) setYear((prev) => prev + 1)
        }
    }

    const handleDayClick = (day, month, year) => {
        onSelectDate(`${day}/${month}/${year}`)
        setDaySelecionado(day)
        setMonthSelecionado(month)
        setYearSelecionado(year)
        if (setSelectDate) {
            setSelectDate('date', day, month, year)
        }
    }

    const getDayStyle = (day, month) => {
        if (daySelecionado !== null && monthSelecionado !== null && yearSelecionado !== null) {
            if (daySelecionado === day && monthSelecionado === month && yearSelecionado === year) {
                return style.today
            }

            if (daySelecionado != day && day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()) {
                return style.sinalizarDiaAtual
            }
        } else {
            if (day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()) {
                return style.today
            }
        }
    }

    const renderDayContent = (day, rowIndex, colIndex) => {
        const handleClick = () => {
            handleDayClick(day, month, year)

            if (day.prev) {
                handleNavigation(BACKWARD)
                handleDayClick(day.prev, month - 1, year)
            }
            if (day.aft) {
                handleNavigation(FORWARD)
                handleDayClick(day.aft, month + 1, year)
            }
        }
        if (day.prev) {
            return (
                <td onClick={() => handleClick()} className={style.calendarDayCell} key={`row-${rowIndex}-col-${colIndex}`}>
                    <div className={style.calendarDayContainerPrev}>{day.prev}</div>
                </td>
            )
        } else if (day.aft) {
            return (
                <td onClick={() => handleClick()} className={style.calendarDayCell} key={`row-${rowIndex}-col-${colIndex}`}>
                    <div className={style.calendarDayContainerAft}>{day.aft}</div>
                </td>
            )
        } else {
            return (
                <td onClick={() => handleClick()} className={getDayStyle(day, month)} key={`row-${rowIndex}-col-${colIndex}`}>
                    <div className={style.calendarDayContainer}>{day}</div>
                </td>
            )
        }
    }

    useEffect(() => {
        setDays(generateCalendarDays(month, year))
    }, [month, year])

    useEffect(() => {
        if (data) {
            const [dia, mes, ano] = data.split('/').map((part) => parseInt(part, 10))
            setMonth(mes)
            setYear(ano)
            setDaySelecionado(dia)
            setMonthSelecionado(mes)
            setYearSelecionado(ano)
        } else {
            setMonth(new Date().getMonth())
            setYear(new Date().getFullYear())
        }
    }, [data])

    return (
        <div className={style.containerMiniCalendar}>
            <div className={style.miniCalendarHeader}>
                <span onClick={() => handleNavigation(BACKWARD)} className={style.containerIcon}>
                    <ArrowBackIcon className={classNames(style.icon, 'colorIconDefault')} />
                </span>
                <div className="flexRow">
                    <span className='textSemiBold'>{`${monthNames[month]} ${year}`}</span>
                </div>
                <span onClick={() => handleNavigation(FORWARD)} className={style.containerIcon}>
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
