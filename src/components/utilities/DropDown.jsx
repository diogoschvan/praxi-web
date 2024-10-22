import classNames from 'classnames'

import style from '@/styles/utilities/DropDown.module.css'

import ArrowDownIcon from '@/assets/icons/ArrowDownIcon'

export default function DropDown({ label, selected, options, isOpen, onToggle, onSelect }) {
    return (
        <div className={style.content}>
            <span className="textSemiBold">{label}</span>
            <div>
                <div onClick={onToggle} className={classNames(style.customSelect, { [style.active]: isOpen })}>
                    <span className="text flexCenter">
                        {Array.isArray(selected) ? (selected.length > 0 ? selected.join(', ') : 'Selecione') : selected || 'Selecione'}
                    </span>
                    <span className={style.containerIcon}>
                        <ArrowDownIcon className="icon colorIconDefault" />
                    </span>
                </div>
                {isOpen && (
                    <div className={style.customSelectOptions}>
                        {options.map((option) => (
                            <div
                                key={option}
                                className={classNames('hoverBgCursorPink', 'text', style.customSelectOption)}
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
