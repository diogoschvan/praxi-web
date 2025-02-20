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

    const handleWeekNavigation = (direction, index, initialDays, selectedMonth, selectedYear) => {
        const currentDayIndex = initialDays.findIndex((week) =>
            week.some((day) => day === today && selectedMonth === new Date().getMonth() && selectedYear === new Date().getFullYear())
        )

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
            nextMonth : currentIndex == 5 ? (selectedMonth + 1) : null,
            year: selectedYear,
            startDay: (newDays.length > 0 ? newDays[currentIndex] : currentDays[currentIndex])[0],
            endDay: (newDays.length > 0 ? newDays[currentIndex] : currentDays[currentIndex]).slice(-1)[0],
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
                                    <span className="text">{option}</span>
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
