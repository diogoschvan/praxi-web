import { useState, useEffect, useRef } from 'react'

import classNames from 'classnames'

import style from '@/styles/scheduling/Schedule.module.css'
import ArrowBackIcon from '@/assets/icons/ArrowBackIcon'
import ArrowFowardIcon from '@/assets/icons/ArrowFowardIcon'
import CalendarWeeklyIcon from '@/assets/icons/CalendarWeeklyIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

import Day from '@/components/modules/Scheduling/Day'
import Week from '@/components/modules/Scheduling/Week'
import Month from '@/components/modules/Scheduling/Month'

export default function Agenda() {
    const [isDropDownOpen, setDropDownOpen] = useState(false)
    const viewComponents = {
        day: <Day />,
        week: <Week />,
        month: <Month />
    }
    const [viewMode, setViewMode] = useState('week')

    return (
        <div className={style.schedule}>
            <div className={style.scheduleHeader}>
                <div className="flexCenterGap5">
                    <div className={classNames(style.today, 'hoverBgCursorPink')}>
                        <span className="textSemiBold">Hoje</span>
                    </div>
                    <div className="flexCenter">
                        <span className="containerIcon hoverBgCursorPinkFill">
                            <ArrowBackIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                        </span>

                        <span className="textSemiBold">Outubro 2024 </span>

                        <span className="containerIcon hoverBgCursorPinkFill">
                            <ArrowFowardIcon className={classNames(style.arrowIcon, 'colorIconDefault')} />
                        </span>
                    </div>
                </div>
                <div className={classNames(style.containerDropdown, 'hoverBgCursorPinkFill')}>
                    <span className="containerIcon">
                        <CalendarWeeklyIcon className="icon colorIconDefault" />
                    </span>

                    <samp className="textSemiBold">Semana</samp>

                    <span className="containerIcon">
                        <ArrowDownIcon className="icon colorIconDefault" />
                    </span>
                </div>
            </div>
            <div>{viewComponents[viewMode]}</div>
        </div>
    )
}
