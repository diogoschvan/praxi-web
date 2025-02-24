import style from '@/styles/utilities/PlusButton.module.css'
import PlusIcon from '@/assets/icons/PlusIcon'

export default function PlusButton({ handleClick }) {
    return (
        <div onClick={handleClick} className={style.content}>
            <div className="flexCenter">
                <PlusIcon />
            </div>
        </div>
    )
}
