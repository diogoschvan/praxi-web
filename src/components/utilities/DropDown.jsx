import { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import classNames from 'classnames';
import style from '@/styles/utilities/DropDown.module.css';
import PlusIcon from '@/assets/icons/PlusIcon';
import ArrowDownIcon from '@/assets/icons/ArrowDownIcon';

const DropDown = forwardRef(({
    customStyle = {},
    label,
    selected,
    options = [],
    isOpen,
    onToggle = () => {},
    onSelect,
    onRegister = false
}, ref) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handler = setTimeout(() => {
            setFilteredOptions(
                searchTerm.trim() === ''
                    ? options
                    : options.filter(option => option.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }, 300); // Debounce time of 300ms

        return () => {
            clearTimeout(handler);
        };
    }, [searchTerm, options]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
                onToggle(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onToggle]);

    useImperativeHandle(ref, () => ({
        resetSearchTerm: () => {
            setSearchTerm('');
            setFilteredOptions(options);
        },
        contains: (target) => dropdownRef.current?.contains(target)
    }));

    return (
        <div ref={dropdownRef} className={style.content} style={customStyle.customContent}>
            <div className="flexSpaceBetween">
                <label className={customStyle.text || 'textSemiBold'}>{label}</label>
                {onRegister && (
                    <div className="flexCenter" onClick={onRegister}>
                        <PlusIcon className="icon fillPink" />
                        <span className="textSemiBold colorTextPink cursorPointer">Adicionar</span>
                    </div>
                )}
            </div>
            <div>
                <div
                    onClick={() => !isOpen && typeof onToggle === 'function' && onToggle(true)}
                    className={classNames({ [style.open]: isOpen }, style.customSelect, { [style.disabled]: options.length === 0 })}
                    style={customStyle.customSelect}
                >
                    <input
                        type="text"
                        placeholder={selected || 'Selecione'}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => onToggle(true)}
                        className={style.searchInput}
                        style={{ border: 'none', outline: 'none', width: '100%' }}
                        disabled={options.length === 0}
                    />
                    <span className={style.containerIcon}>
                        <ArrowDownIcon className="icon colorIconDefault" />
                    </span>
                </div>
                {isOpen && (
                    <div className={style.customSelectOptions} style={customStyle.customSelectOptions}>
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option, index) => (
                                <div
                                    key={`${option}-${index}`}
                                    className={classNames('text', style.customSelectOption, {
                                        active: selected === option,
                                        hoverBgCursorPink: selected !== option
                                    })}
                                    onClick={() => {
                                        onSelect(option);
                                        setSearchTerm(option);
                                        onToggle(false);
                                    }}
                                >
                                    <span>{option}</span>
                                </div>
                            ))
                        ) : (
                            <div className={classNames('text', style.customSelectOption, style.disabled)}>
                                <span>Nenhuma opção encontrada</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
});

export default DropDown;