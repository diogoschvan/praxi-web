import { useState, useEffect } from "react";
import classNames from "classnames";
import style from "@/styles/utilities/AlertMessage.module.css";

export default function AlertMessage({ message, type = "error", onClose, duration = 5000 }) {
    const [isVisible, setIsVisible] = useState(true);
    const [progress, setProgress] = useState(100);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (!isVisible) return;

        let interval;
        if (!isPaused) {
            interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev <= 0) {
                        setIsVisible(false);
                        onClose();
                        return 0;
                    }
                    return prev - 1;
                });
            }, duration / 100);
        }

        return () => clearInterval(interval);
    }, [isPaused, isVisible]);

    const handleClose = () => {
        setIsVisible(false);
        onClose();
    };

    if (!isVisible) return null;

    return (
        <div
            className={classNames(style.alertContainer, {
                [style.error]: type === "error",
                [style.success]: type === "success"
            })}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <span className={style.message}>{message}</span>
            <div className={style.progressBar} style={{ width: `${progress}%` }} />
            <button className={style.closeButton} onClick={handleClose}>✖</button>
        </div>
    );
}
