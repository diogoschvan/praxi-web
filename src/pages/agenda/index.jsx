import style from '@/styles/scheduling/Scheduling.module.css'

import Schedule from '@/components/modules/Scheduling/Schedule'
import ScheduleSidebar from '@/components/modules/Scheduling/ScheduleSidebar'

export default function index() {
    return (
        <div className={style.scheduling}>
            <ScheduleSidebar />
            <Schedule />
        </div>
    )
}
