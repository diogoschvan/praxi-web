import { useState } from 'react'

import style from '@/styles/inventory/InventoryList.module.css'

import EmptyListMessage from '@/components/utilities/EmptyListMessage'
import Pagination from '@/components/utilities/Pagination'
import ModalCadastroItem from '@/components/modais/ModalCadastroItem'
import ModalCadastroCategory from '@/components/modais/ModalCadastroCategory'
import { list } from 'postcss'

export default function InventoryList() {
    const [popUpCadastroItens, setPopUpCadastroItens] = useState(false)
    const [popUpCadastroCategory, setPopUpCadastroCategory] = useState(false)
    const [isListEmpty, setIsListEmpty] = useState(true)

    const lista = [
        {
            nome: 'Produto 1',
            categoria: 'Categoria 1',
            quantidade: 10,
            valor: 100,
            ativo: true
        },
        {
            nome: 'Produto 2',
            categoria: 'Categoria 2',
            quantidade: 20,
            valor: 200,
            ativo: false
        },
        {
            nome: 'Produto 3',
            categoria: 'Categoria 3',
            quantidade: 30,
            valor: 300,
            ativo: true
        }
    ]

    const handleTogglePopUp = () => {
        setPopUpCadastroItens(!popUpCadastroItens)
    }

    const handleTogglePopUpCategory = () => {
        setPopUpCadastroCategory(!popUpCadastroCategory)
    }

    return (
        <div>
            {isListEmpty && (
                <EmptyListMessage
                    onAddItemClick={handleTogglePopUp}
                    text={'Hmm, está vazio por aqui!'}
                    subText={'Nenhum registro encontrado'}
                    hasButton={true}
                />
            )}

            <Pagination />

            {popUpCadastroItens && (
                <ModalCadastroItem
                    onClose={handleTogglePopUp}
                    onToggleCategory={handleTogglePopUpCategory}
                />
            )}
            {popUpCadastroCategory && <ModalCadastroCategory onClose={handleTogglePopUpCategory} />}
        </div>
    )
}
