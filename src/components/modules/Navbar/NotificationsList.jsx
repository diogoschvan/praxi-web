import style from '@/styles/layout/navbar/NotificationsList.module.css'
import classNames from 'classnames'
import React, { useRef, useState } from 'react'

import CloseIcon from '@/assets/icons/CloseIcon'
import ChateIcon from '@/assets/icons/ChateIcon'

export default function NotificationsList({ isNotificationsListVisible, handleNotificationClick }) {
    const containerRef = useRef(null)
    const [selectedOption, setSelectedOption] = useState('Tudo')

    const handleClickOutside = (event) => {
        if (containerRef.current && !containerRef.current.contains(event.target)) {
            handleNotificationClick()
        }
    }

    const handleOptionsClick = (option) => {
        if (selectedOption !== option) {
            setSelectedOption(option)
        }
    }

    return (
        <div
            onClick={handleClickOutside}
            className={classNames(style.overlay, {
                [style.hidden]: !isNotificationsListVisible
            })}
        >
            <div
                ref={containerRef}
                className={classNames(style.notificationsListContainer, {
                    [style.hidden]: !isNotificationsListVisible
                })}
            >
                <div className={style.containerNotificationsHeader}>
                    <span className="textBoldTitle">Notificações</span>
                    <span
                        onClick={handleNotificationClick}
                        className="containerIcon hoverBgCursorOnly"
                    >
                        <CloseIcon
                            title="Close Icon"
                            className="icon colorIconDefault iconAnimation"
                        />
                    </span>
                </div>
                <span className={style.separator}></span>
                <div className={style.containerNotificationsOptions}>
                    <span
                        onClick={() => handleOptionsClick('Tudo')}
                        className={classNames('text', style.containerOptions, {
                            [style.active]: selectedOption === 'Tudo'
                        })}
                    >
                        Tudo
                    </span>
                    <span
                        onClick={() => handleOptionsClick('Não lidas')}
                        className={classNames('text', style.containerOptions, {
                            [style.active]: selectedOption === 'Não lidas'
                        })}
                    >
                        Não lidas
                    </span>
                </div>
                <div className="flexCenter heigth100">
                    {selectedOption === 'Tudo' ? (
                        <div className="flexColumnCenter">
                            <ChateIcon className={style.ChateIcon} />
                            <span className="textBoldTitle">Não há nada por aqui!</span>
                            <span className="text">Nenhuma notificação para ser exibida</span>
                        </div>
                    ) : (
                        <div className="flexColumnCenter">
                            <ChateIcon className={style.ChateIcon} />
                            <span className="textBoldTitle">Não há nada de novo por aqui!</span>
                            <span className="text">
                                Nenhuma notificação não lida para ser exibida
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
