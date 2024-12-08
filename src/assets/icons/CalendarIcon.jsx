export default function CalendarIcon({ title = '', className = '' }) {
    return (
        <svg
            className={className}
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <title>{title}</title>
            <path
                d="M1.5 9C1.5 6.17157 1.5 4.75736 2.37868 3.87868C3.25736 3 4.67157 3 7.5 3H10.5C13.3284 3 14.7427 3 15.6213 3.87868C16.5 4.75736 16.5 6.17157 16.5 9V10.5C16.5 13.3284 16.5 14.7427 15.6213 15.6213C14.7427 16.5 13.3284 16.5 10.5 16.5H7.5C4.67157 16.5 3.25736 16.5 2.37868 15.6213C1.5 14.7427 1.5 13.3284 1.5 10.5V9Z"
                stroke="#80899E"
            />
            <path d="M5.25 3V1.875" stroke="#80899E" strokeLinecap="round" />
            <path d="M12.75 3V1.875" stroke="#80899E" strokeLinecap="round" />
            <path
                d="M5.125 11.25C5.74632 11.25 6.25 10.7463 6.25 10.125C6.25 9.50368 5.74632 9 5.125 9C4.50368 9 4 9.50368 4 10.125C4 10.7463 4.50368 11.25 5.125 11.25Z"
                stroke="#80899E"
            />
            <path d="M1.875 6.75H16.125" stroke="#80899E" strokeLinecap="round" />
        </svg>
    )
}
