import { useState, useEffect } from 'react'
import classNames from 'classnames'

import style from '@/styles/scheduling/Schedule.module.css'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'
import CalendarWeeklyIcon from '@/assets/icons/CalendarWeeklyIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'
import Day from '@/components/modules/Scheduling/Day'
import Week from '@/components/modules/Scheduling/Week'

export default function Agenda({ onSelectDate, selectedDate, selectedViewMode, onSelectViewMode, filters }) {
    const viewOptions = ['dia', 'semana']
    const monthNames = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

    const [viewMode, setViewMode] = useState('semana')
    const [days, setDays] = useState([])
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const today = new Date().getDate()
    const [month, setMonth] = useState(new Date().getMonth())
    const [year, setYear] = useState(new Date().getFullYear())
    const [selectedDay, setSelectedDay] = useState({
        day: new Date().getDate(),
        month: new Date().getMonth(),
        year: new Date().getFullYear()
    })
    const [selectedWeek, setSelectedWeek] = useState({ days: [] })

    const handleSelectDay = (day, month, year) => {
        onSelectDate(day + '/' + month + '/' + year)
        onSelectViewMode('dia')
    }

    const handleToday = () => {
        if (viewMode === 'dia') {
            setSelectedDay({
                day: new Date().getDate(),
                month: new Date().getMonth(),
                year: new Date().getFullYear()
            })
            onSelectDate(new Date().getDate() + '/' + new Date().getMonth() + '/' + new Date().getFullYear())
        }

        if (viewMode === 'semana') {
            const initialDays = generateCalendarDays(new Date().getMonth(), new Date().getFullYear())
            setDays(initialDays)
            setSelectedWeek(handleWeekNavigation(null, null, initialDays, new Date().getMonth(), new Date().getFullYear()))
            onSelectDate(new Date().getDate() + '/' + new Date().getMonth() + '/' + new Date().getFullYear())
        }
    }

    const viewComponents = {
        dia: selectedDay ? <Day dados={selectedDay} filters={filters} /> : null,
        semana: selectedWeek.days.length > 0 ? <Week dados={selectedWeek} onSelectDay={handleSelectDay} filters={filters} /> : null
    }

    useEffect(() => {
        if (selectedViewMode) {
            setViewMode(selectedViewMode)
        }

        if (selectedDate) {
            const [day, month, year] = selectedDate.split('/')
            setSelectedDay({
                day: parseInt(day),
                month: parseInt(month),
                year: parseInt(year)
            })
        }
    }, [selectedViewMode, selectedDate])

    useEffect(() => {
        setDays(generateCalendarDays(month, year))
    }, [month, year])

    useEffect(() => {
        if (selectedWeek) {
            handleSelectDate()
        }
    }, [selectedWeek])

    useEffect(() => {
        if (viewMode === 'semana') {
            const initialDays = generateCalendarDays(month, year)
            setDays(initialDays)
            setSelectedWeek(handleWeekNavigation(null, null, initialDays, month, year))
        }
    }, [])

    const generateCalendarDays = (month, year) => {
        const daysInPreviousMonth = new Date(year, month, 0).getDate()
        const daysInMonth = new Date(year, month + 1, 0).getDate()
        const firstDayOfWeek = new Date(year, month, 1).getDay()
        const days = []

        const previousMonthDaysToShow = firstDayOfWeek === 0 ? 7 : firstDayOfWeek

        for (let i = previousMonthDaysToShow; i > 0; i--) {
            const arrayPrev = []
            arrayPrev['prev'] = daysInPreviousMonth - i + 1
            arrayPrev['month'] = month === 0 ? 11 : month - 1
            arrayPrev['year'] = month === 0 ? year - 1 : year

            days.push(arrayPrev)
        }

        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i)
        }

        const restoDias = 42 - days.length

        for (let i = 1; i <= restoDias; i++) {
            const arrayAfter = []
            arrayAfter['aft'] = i
            arrayAfter['month'] = month === 11 ? 0 : month + 1
            arrayAfter['year'] = month === 11 ? year + 1 : year

            days.push(arrayAfter)
        }

        const weeks = []
        for (let i = 0; i < days.length; i += 7) {
            weeks.push(days.slice(i, i + 7))
        }

        return weeks
    }

    const handleDayNavigation = (direction) => {
        let newDay = selectedDay.day
        let newMonth = selectedDay.month
        let newYear = selectedDay.year

        if (direction === 'BACKWARD') {
            newDay -= 1
            if (newDay < 1) {
                newMonth -= 1
                if (newMonth < 0) {
                    newMonth = 11
                    newYear -= 1
                }
                newDay = new Date(newYear, newMonth + 1, 0).getDate()
            }
        } else {
            newDay += 1
            const daysInMonth = new Date(newYear, newMonth + 1, 0).getDate()
            if (newDay > daysInMonth) {
                newDay = 1
                newMonth += 1
                if (newMonth > 11) {
                    newMonth = 0
                    newYear += 1
                }
            }
        }

        setSelectedDay({
            day: newDay,
            month: newMonth,
            year: newYear
        })
        onSelectDate(newDay + '/' + newMonth + '/' + newYear)
    }

    const handleWeekNavigation = (direction, weekIndex, initialWeeks, currentMonth, currentYear) => {
        const todayIndex = initialWeeks.findIndex((week) =>
            week.some((day) => day === today && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear())
        )

        let newIndex = weekIndex != null ? (direction === 'BACKWARD' ? weekIndex - 1 : weekIndex + 1) : todayIndex
        let weeks = initialWeeks ?? days
        let canAdvance = weekIndex != 5 && direction != 'BACKWARD' ? weeks[5].every((day) => Array.isArray(day)) : true

        let newWeeks = []
        if (weekIndex != null && (newIndex == 0 || newIndex >= weeks.length - 1) && canAdvance) {
            const isBackward = direction === 'BACKWARD'
            currentMonth = isBackward ? (currentMonth - 1 + 12) % 12 : (currentMonth + 1) % 12
            currentYear = isBackward && currentMonth === 11 ? currentYear - 1 : !isBackward && currentMonth === 0 ? currentYear + 1 : currentYear
            setMonth(currentMonth)
            setYear(currentYear)

            newWeeks = generateCalendarDays(currentMonth, currentYear)
            newIndex = isBackward ? newWeeks.length - 1 : 0
        }

        if (newWeeks.length) {
            const isBackward = direction === 'BACKWARD'
            if (isBackward && !newWeeks[newIndex].some((day) => [31, 30, 29].includes(day))) {
                newIndex -= 1
            }
            if (!isBackward && Array.isArray(newWeeks[newIndex])) {
                newIndex += 1
            }
        }

        const getStartDay = (day) => (day.prev ? day.prev : day)
        const getEndDay = (day) => (day.aft ? day.aft : day)

        const selectedWeek = {
            index: newIndex,
            days: newWeeks.length ? newWeeks[newIndex] : weeks[newIndex],
            month: currentMonth,
            year: currentYear,
            startDay: getStartDay((newWeeks.length ? newWeeks[newIndex] : weeks[newIndex])[0]),
            endDay: getEndDay((newWeeks.length ? newWeeks[newIndex] : weeks[newIndex]).slice(-1)[0]),
            direction: direction
        }

        return selectedWeek
    }

    const handleSelectDate = () => {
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

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen)
    }

    const handleViewModeChange = (mode) => {
        setViewMode(mode)
        setIsDropdownOpen(false)
        onSelectViewMode(mode)
    }

    return (
        <div className={style.schedule}>
            <div className={style.scheduleHeader}>
                <div className="flexCenterGap5">
                    <div className={classNames(style.today, 'hoverBgCursorPink')}>
                        <span className="text" onClick={handleToday}>
                            <strong>Hoje</strong>
                        </span>
                    </div>
                    <div className="flexCenter">
                        <span
                            onClick={() =>
                                viewMode === 'dia'
                                    ? handleDayNavigation('BACKWARD')
                                    : setSelectedWeek(handleWeekNavigation('BACKWARD', selectedWeek.index, days, month, year))
                            }
                            className="containerIcon hoverBgCursorPinkFill"
                        >
                            <ArrowBackIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                        </span>
                        {viewMode === 'dia' && (
                            <span className="textSemiBold">
                                {selectedDay.day + ' de ' + monthNames[selectedDay.month] + ' de ' + selectedDay.year}
                            </span>
                        )}
                        {viewMode === 'semana' && (
                            <span className="textSemiBold">
                                {selectedWeek.startDay +
                                    ' - ' +
                                    selectedWeek.endDay +
                                    ' de ' +
                                    monthNames[selectedWeek.month] +
                                    ' de ' +
                                    selectedWeek.year}
                            </span>
                        )}
                        <span
                            onClick={() =>
                                viewMode === 'dia'
                                    ? handleDayNavigation('FORWARD')
                                    : setSelectedWeek(handleWeekNavigation('FORWARD', selectedWeek.index, days, month, year))
                            }
                            className="containerIcon hoverBgCursorPinkFill"
                        >
                            <ArrowFowardIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                        </span>
                    </div>
                </div>
                <div className={classNames(style.containerDropdown)} onClick={toggleDropdown}>
                    <span className="containerIcon">
                        <CalendarWeeklyIcon className="icon colorIconDefault" />
                    </span>
                    <span className="textSemiBold">{viewMode}</span>
                    <span className="containerIcon">
                        <ArrowDownIcon className="icon colorIconDefault" />
                    </span>
                    {isDropdownOpen && (
                        <div className={style.dropdownMenu}>
                            {viewOptions.map((option, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleViewModeChange(option)}
                                    className={classNames(
                                        {
                                            active: viewMode == option,
                                            hoverBgCursorOnly: viewMode != option
                                        },
                                        style.dropdownItem
                                    )}
                                >
                                    <span className="textSemiBold">{option}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            {viewComponents[viewMode]}
        </div>
    )
}
