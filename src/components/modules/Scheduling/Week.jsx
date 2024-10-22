import style from '@/styles/scheduling/Week.module.css'

export default function Week() {
    const hours = [
        '00:00',
        '01:00',
        '02:00',
        '03:00',
        '04:00',
        '05:00',
        '06:00',
        '07:00',
        '08:00',
        '09:00',
        '10:00',
        '11:00',
        '12:00',
        '13:00',
        '14:00',
        '15:00',
        '16:00',
        '17:00',
        '18:00',
        '19:00',
        '20:00',
        '21:00',
        '22:00',
        '23:00'
    ]

    return (
        <div className={style.calendar}>
            <div className={style.calendar_header}>
                <div className={style.item_header}>1</div>
                <div className={style.item_header}>2</div>
                <div className={style.item_header}>3</div>
                <div className={style.item_header}>4</div>
                <div className={style.item_header}>5</div>
                <div className={style.item_header}>6</div>
                <div className={style.item_header}>7</div>
            </div>
            <div className={style.calendar_body}>
                {hours.map((hour) => (
                    <div className={style.calendar_hour} key={hour}>
                        {hour}
                    </div>
                ))}
            </div>
        </div>
    )
}
