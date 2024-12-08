export async function getConfigSchedule() {
    try {
        // Aqui você faz a comunicação com o backend real
        // const backendResponse = await fetch('https://backend.com/api/events', {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     }
        // })
        // const data = await backendResponse.json()
        const data = {
            id: 1,
            workDays: ['seg', 'ter', 'qua', 'qui', 'sex'],
            startOfWorkday: '06:30',
            endOfWorkday: '18:00'
        }

        const output = { success: true, data }

        return output
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}

export async function getEventsSchedule(startDay, endDay, month, year) {
    try {
        // Aqui você faz a comunicação com o backend real
        // const backendResponse = await fetch('https://backend.com/api/events', {
        //     method: 'GET',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     }
        // })
        // const data = await backendResponse.json()

        let data = []
        if (month === 11) {
            data = [
                {
                    id: 1,
                    type: 'Agendamento',
                    client: 'Dugg',
                    professional: 'Dugg_ofc',
                    procedures: 'Estrela',
                    status: 'Cancelado',
                    color: '#b0aaff',
                    observations: 'teste',
                    dayIndex: 1,
                    date: '01/11/2024',
                    start: '00:00',
                    end: '03:00',
                    recurrence: 'Não se repete'
                },
                {
                    id: 2,
                    type: 'Agendamento',
                    client: 'Dugg',
                    professional: 'Dugg_ofc',
                    procedures: 'Estrela',
                    status: 'Cancelado',
                    color: '#b0aaff',
                    observations: 'teste',
                    dayIndex: 1,
                    date: '01/11/2024',
                    start: '00:30',
                    end: '03:00',
                    recurrence: 'Não se repete'
                },
                {
                    id: 3,
                    type: 'Bloqueio de Tempo',
                    client: 'Diogo',
                    professional: 'Gepeto',
                    procedures: 'Estrela',
                    status: 'Agendado',
                    color: '#fbcfa3',
                    observations: 'teste',
                    dayIndex: 1,
                    date: '01/11/2024',
                    start: '00:30',
                    end: '03:00',
                    recurrence: 'Todo ano'
                },
                {
                    id: 4,
                    type: 'Lembrete',
                    client: 'Dugg',
                    professional: 'Dugg_ofc',
                    procedures: 'Estrela',
                    status: 'Agendado',
                    color: '#b0aaff',
                    observations: 'teste',
                    dayIndex: 3,
                    date: '03/11/2024',
                    start: '05:00',
                    end: '08:00',
                    recurrence: 'Não se repete'
                }
            ]
        }

        const output = { success: true, data }

        return output
    } catch (error) {
        console.error('Error fetching events:', error)
        return { success: false, error: 'Error fetching events' }
    }
}
