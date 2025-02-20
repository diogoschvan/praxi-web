import style from '@/styles/utilities/PlusButton.module.css';
import PlusIcon from '@/assets/icons/PlusIcon';

export default function PlusButton({ handleClick }) {
    return (
        <div className={style.content}>
            <div onClick={handleClick} className="flexCenter">
                <PlusIcon />
            </div>
        </div>
    );
}