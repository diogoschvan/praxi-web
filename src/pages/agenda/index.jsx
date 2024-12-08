import { useState, useRef } from 'react'
import style from '@/styles/scheduling/Scheduling.module.css'

import Schedule from '@/components/modules/Scheduling/Schedule'
import ScheduleSidebar from '@/components/modules/Scheduling/ScheduleSidebar'

export default function index() {
    const [selectedDate, setSelectedDate] = useState(null)

    return (
        <div className={style.scheduling}>
            <ScheduleSidebar selectedDate={selectedDate}/>
            <Schedule onSelectDate={setSelectedDate}/>
        </div>
    )
}
