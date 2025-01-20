import classNames from 'classnames'

import style from '@/styles/utilities/DropDown.module.css'

import PlusIcon from '@/assets/icons/PlusIcon'
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function DropDown({ customStyle = {}, label, selected, options, isOpen, onToggle, onSelect, onRegister = false }) {
    return (
        <div className={style.content} style={customStyle.customContent}>
            <div className="flexSpaceBetween">
                <label className={customStyle.text ? customStyle.text : 'textSemiBold'}>{label}</label>
                {onRegister && (
                    <div className="flexCenter" onClick={onRegister}>
                        <PlusIcon className="icon fillPink " />
                        <span className="textSemiBold colorTextPink cursorPointer">Adicionar</span>
                    </div>
                )}
            </div>
            <div>
                <div onClick={onToggle} className={classNames({ [style.open]: isOpen }, style.customSelect)} style={customStyle.customSelect}>
                    <span className="text flexCenter">
                        {Array.isArray(selected) ? (selected.length > 0 ? selected.join(', ') : 'Selecione') : selected || 'Selecione'}
                    </span>
                    <span className={style.containerIcon}>
                        <ArrowDownIcon className="icon colorIconDefault" />
                    </span>
                </div>
                {isOpen && (
                    <div className={style.customSelectOptions} style={customStyle.customSelectOptions}>
                        {options?.map((option) => (
                            <div
                                key={option}
                                className={classNames('text', style.customSelectOption, {
                                    active: selected === option,
                                    hoverBgCursorPink: selected !== option
                                })}
                                onClick={() => onSelect(option)}
                            >
                                <span>{option}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
