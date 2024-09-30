import classNames from 'classnames'

import style from '@/styles/inventory/InventoryFilter.module.css'

export default function FilterDropDown({ label, selected, options, isOpen, onToggle, onSelect }) {
    return (
        <div className={style.content}>
            <span className="textSemiBold">{label}</span>
            <div>
                <div onClick={onToggle} className={classNames(style.customSelect, { [style.active]: isOpen })}>
                    <span className="text flexCenter">
                        {Array.isArray(selected) ? (selected.length > 0 ? selected.join(', ') : 'Selecione') : selected || 'Selecione'}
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
                                {option}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}