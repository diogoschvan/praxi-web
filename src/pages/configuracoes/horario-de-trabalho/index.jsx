import classNames from 'classnames'

import style from '@/styles/List.module.css'

import ScheduleSettings from '@/components/modules/Settings/ScheduleSettings/ScheduleSettings'

export default function index() {
    return (
        <div className={classNames(style.container, 'flexColumnCenter')}>
            <div className="flexColumnCenter">
                <div className={style.containerHeader}>
                    <span className="textBoldTitle">Horario de trabalho</span>
                </div>
                <ScheduleSettings />
            </div>
        </div>
    )
}
