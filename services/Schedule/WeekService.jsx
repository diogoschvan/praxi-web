const timeToHour = (time) => {
    const [hours] = time.split(':').map(Number)
    return hours
}

export const generateTimeSlots = (interval) => {
    const slots = []
    for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += interval) {
            const formattedHour = String(hour).padStart(2, '0')
            const formattedMinute = String(minute).padStart(2, '0')
            slots.push(`${formattedHour}:${formattedMinute}`)
        }
    }
    return slots
}

export const handleLoadCellContent = (style, hourIndex, hora, dayIndex, eventos, draggedCells, editEvent) => {
    let cellContent = []
    let currentEventId = null

    // Filtra os eventos que ocorrem no mesmo dia e hora
    const overlappingEvents = eventos.filter((evento) => {
        const startHour = timeToHour(evento.start)
        const endHour = timeToHour(evento.end)
        const currentHour = timeToHour(hora)
        return dayIndex === evento.dayIndex && currentHour >= startHour && currentHour < endHour
    })

    eventos.forEach((evento, eventoIndex) => {
        const startHour = timeToHour(evento.start)
        const endHour = timeToHour(evento.end)
        const currentHour = timeToHour(hora)

        const isEventCell = dayIndex === evento.dayIndex && hora == evento.start
        const jaExibido = currentEventId === evento.id

        if (isEventCell && currentHour === startHour && !jaExibido) {
            const duration = (endHour - startHour) * 4 * 25
            const leftOffset = (overlappingEvents.findIndex((e) => e.id === evento.id) * 100) / overlappingEvents.length
            const width = overlappingEvents.length > 1 ? 75 / overlappingEvents.length : ''
            cellContent.push(
                <div
                    key={eventoIndex}
                    onClick={() => editEvent(evento)}
                    className={style.event_block}
                    style={{
                        height: `${duration}px`,
                        backgroundColor: evento.color,
                        position: 'absolute',
                        left: `${leftOffset}%`,
                        width: `${width}%`
                    }}
                >
                    <span className="textSemiBoldWhite">{evento.client}</span>
                    <span className="textWhite">{evento.start + ' - ' + evento.end}</span>
                </div>
            )
            currentEventId = evento.id
        }
    })

    const isCellDragged = draggedCells.some((cell) => cell.hourIndex === hourIndex && cell.dayIndex === dayIndex)

    return {
        cellContent: cellContent.length > 0 ? <div style={{ position: 'relative', height: '100%' }}>{cellContent}</div> : null,
        isCellDragged
    }
}
