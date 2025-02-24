import { useState, useRef } from 'react'
import style from '@/styles/scheduling/Scheduling.module.css'

import Schedule from '@/components/modules/Scheduling/Schedule'
import ScheduleSidebar from '@/components/modules/Scheduling/ScheduleSidebar'

export default function index() {
    const [selectedDate, setSelectedDate] = useState(null)
    const [viewMode, setViewMode] = useState('semana')
    const [filters, setFilters] = useState({})
    const permissions = JSON.parse(localStorage.getItem('user_permissions')) || []

    return (
        <>
            {permissions.includes('scheduling.event.list') && (
                <div className={style.scheduling}>
                    <ScheduleSidebar
                        onSelectDate={setSelectedDate}
                        selectedDate={selectedDate}
                        onSelectViewMode={setViewMode}
                        onFiltersChange={setFilters}
                    />
                    <Schedule
                        onSelectDate={setSelectedDate}
                        selectedDate={selectedDate}
                        selectedViewMode={viewMode}
                        onSelectViewMode={setViewMode}
                        filters={filters}
                    />
                </div>
            )}
        </>
    )
}
