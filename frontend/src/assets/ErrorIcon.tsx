export const ErrorIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({ ...props }) => {
    return (
        // < !DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd" >
        // < !--Uploaded to: SVG Repo, www.svgrepo.com, Transformed by: SVG Repo Mixer Tools-- >
        <svg
            width="20px"
            height="20px"
            viewBox="0 0 24 24"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            aria-labelledby="errorIconTitle"
            stroke="#ff0000"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            color="#000000"
            {...props}
        >
            <g id="SVGRepo_bgCarrier" strokeWidth="0" />

            <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            <g id="SVGRepo_iconCarrier">
                <title id="errorIconTitle">Error</title> <path d="M12 8L12 13" />
                <line x1="12" y1="16" x2="12" y2="16" />
                <circle cx="12" cy="12" r="10" />
            </g>
        </svg>
    );
};
