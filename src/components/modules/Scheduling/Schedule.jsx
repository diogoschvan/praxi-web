import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/scheduling/Schedule.module.css'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'
import CalendarWeeklyIcon from '@/assets/icons/CalendarWeeklyIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'
import Day from '@/components/modules/Scheduling/Day'
import Week from '@/components/modules/Scheduling/Week'
import Month from '@/components/modules/Scheduling/Month'

export default function Agenda({ onSelectDate }) {
    const [viewMode, setViewMode] = useState('week')
    const [days, setDays] = useState([])
    const today = new Date().getDate()
    const [month, setMonth] = useState(new Date().getMonth())
    const [year, setYear] = useState(new Date().getFullYear())
    const [selectedWeek, setSelectedWeek] = useState({ days: [] })

    const viewComponents = {
        // day: <Day />,
        week: selectedWeek.days.length > 0 ? <Week dados={selectedWeek} /> : null
        // month: <Month />
    }
    const monthNames = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

    const generateCalendarDays = (month, year) => {
        const daysInPreviousMonth = new Date(year, month, 0).getDate()
        const daysInMonth = new Date(year, month + 1, 0).getDate()
        const firstDayOfWeek = new Date(year, month, 1).getDay()
        const days = []

        const previousMonthDaysToShow = firstDayOfWeek === 0 ? 7 : firstDayOfWeek

        for (let i = previousMonthDaysToShow; i > 0; i--) {
            days.push(daysInPreviousMonth - i + 1)
        }

        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i)
        }

        const restoDias = 42 - days.length

        for (let i = 1; i <= restoDias; i++) {
            days.push(i)
        }

        const weeks = []
        for (let i = 0; i < days.length; i += 7) {
            weeks.push(days.slice(i, i + 7))
        }

        return weeks
    }

    const handleNavigation = (direction, index, initialDays, selectedMonth, selectedYear) => {
        const currentDayIndex = initialDays.findIndex(week => week.includes(today));
        let currentIndex = index != null ? (direction === 'BACKWARD' ? index - 1 : index + 1) : currentDayIndex
        let currentDays = initialDays ?? days
        let newDays = []
        let avanca = index != 5 && direction != 'BACKWARD' ? !currentDays[5].some((day) => [31, 30, 29].includes(day)) : true

        if (index != null && (currentIndex <= 0 || currentIndex >= currentDays.length - 1) && avanca) {
            const isBackward = direction === 'BACKWARD'
            selectedMonth = isBackward ? (selectedMonth - 1 + 12) % 12 : (selectedMonth + 1) % 12
            selectedYear =
                isBackward && selectedMonth === 11 ? selectedYear - 1 : !isBackward && selectedMonth === 0 ? selectedYear + 1 : selectedYear
            setMonth(selectedMonth)
            setYear(selectedYear)
            newDays = generateCalendarDays(selectedMonth, selectedYear)
            currentIndex = isBackward ? newDays.length - 1 : 0
        }

        if (newDays.length > 0) {
            const isBackward = direction === 'BACKWARD'
            if (isBackward && !newDays[currentIndex].some((day) => [31, 30, 29].includes(day))) {
                currentIndex -= 1
            } else if (!isBackward && newDays[0][0] !== 1 && avanca) {
                currentIndex += 1
            } else if (!isBackward && !avanca) {
                selectedMonth = (selectedMonth - 1 + 12) % 12
                selectedYear = selectedMonth === 11 ? selectedYear - 1 : selectedYear
            }
        }

        const selectedWeek = {
            index: currentIndex,
            days: newDays.length > 0 ? newDays[currentIndex] : currentDays[currentIndex],
            month: selectedMonth,
            year: selectedYear,
            startDay: (newDays.length > 0 ? newDays[currentIndex] : currentDays[currentIndex])[0],
            endDay: (newDays.length > 0 ? newDays[currentIndex] : currentDays[currentIndex]).slice(-1)[0],
            direction: direction
        }

        return selectedWeek
    }

    useEffect(() => {
        setDays(generateCalendarDays(month, year))
    }, [month, year])

    useEffect(() => {
        if (selectedWeek) {
            if (
                selectedWeek.days.includes(new Date().getDate()) &&
                month === new Date().getMonth() &&
                year === new Date().getFullYear() &&
                selectedWeek.index != 5
            ) {
                onSelectDate(new Date().getDate() + '/' + new Date().getMonth() + '/' + new Date().getFullYear())
            } else {
                onSelectDate(selectedWeek.startDay + '/' + selectedWeek.month + '/' + selectedWeek.year)
            }
        }
    }, [selectedWeek])

    useEffect(() => {
        const initialDays = generateCalendarDays(month, year)
        setDays(initialDays)
        setSelectedWeek(handleNavigation(null, null, initialDays, month, year))
    }, [])

    return (
        <div className={style.schedule}>
            <div className={style.scheduleHeader}>
                <div className="flexCenterGap5">
                    <div className={classNames(style.today, 'hoverBgCursorPink')}>
                        <span className="text">
                            <strong>Hoje</strong>
                        </span>
                    </div>
                    <div className="flexCenter">
                        <span
                            onClick={() => setSelectedWeek(handleNavigation('BACKWARD', selectedWeek.index, days, month, year))}
                            className="containerIcon hoverBgCursorPinkFill"
                        >
                            <ArrowBackIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                        </span>
                        <span className="textSemiBold">
                            {selectedWeek.startDay +
                                ' - ' +
                                selectedWeek.endDay +
                                ' de ' +
                                monthNames[selectedWeek.month] +
                                ' de ' +
                                selectedWeek.year}
                        </span>
                        <span
                            onClick={() => setSelectedWeek(handleNavigation('FORWARD', selectedWeek.index, days, month, year))}
                            className="containerIcon hoverBgCursorPinkFill"
                        >
                            <ArrowFowardIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                        </span>
                    </div>
                </div>
                <div className={classNames(style.containerDropdown, 'hoverBgCursorPinkFill')}>
                    <span className="containerIcon">
                        <CalendarWeeklyIcon className="icon colorIconDefault" />
                    </span>
                    <samp className="textSemiBold">Semana</samp>
                    {/* <span className="containerIcon">
                        <ArrowDownIcon className="icon colorIconDefault" />
                    </span> */}
                </div>
            </div>
            {viewComponents[viewMode]}
        </div>
    )
}
